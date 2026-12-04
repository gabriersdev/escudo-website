import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import moment from 'moment';
import 'moment/locale/pt-br';
import {appConfigs} from '@/resources/resources';
import {dictionary} from '@/resources/dictionary';

export type PostMetadata = {
  title: string;
  description: string;
  date: string;
  author?: string;
  authors?: string[];
  readTime: string;
  image?: string;
  featured?: boolean;
  topic?: string;
};

export type PostData = {
  metadata: PostMetadata;
  slug: string;
  content: string;
};

const POSTS_DIR = path.join(process.cwd(), 'app', 'posts');

function getMDXFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((file) => path.extname(file) === '.mdx');
}

type TableAlignment = 'left' | 'center' | 'right';

function splitTableRow(line: string): string[] {
  let trimmed = line.trim();
  if (trimmed.startsWith('|')) {
    trimmed = trimmed.slice(1);
  }
  if (trimmed.endsWith('|') && !trimmed.endsWith('\\|')) {
    trimmed = trimmed.slice(0, -1);
  }

  const cells: string[] = [];
  let current = '';
  let inCode = false;
  let escaped = false;

  for (let i = 0; i < trimmed.length; i++) {
    const char = trimmed[i];

    if (escaped) {
      current += char === '|' ? '|' : `\\${char}`;
      escaped = false;
      continue;
    }

    if (char === '\\') {
      escaped = true;
      continue;
    }

    if (char === '`') {
      inCode = !inCode;
      current += char;
      continue;
    }

    if (char === '|' && !inCode) {
      cells.push(current.trim());
      current = '';
      continue;
    }

    current += char;
  }

  if (escaped) {
    current += '\\';
  }

  cells.push(current.trim());
  return cells;
}

function isTableSeparatorRow(line: string): boolean {
  if (!line.includes('|') || !line.includes('-')) return false;
  const cells = splitTableRow(line);
  return cells.length > 0 && cells.every((cell) => /^:?-+:?$/.test(cell));
}

function getColumnAlignments(separatorLine: string): TableAlignment[] {
  return splitTableRow(separatorLine).map((cell) => {
    const startsWithColon = cell.startsWith(':');
    const endsWithColon = cell.endsWith(':');
    if (startsWithColon && endsWithColon) return 'center';
    if (endsWithColon) return 'right';
    return 'left';
  });
}

function getAlignmentAttribute(alignment: TableAlignment): string {
  if (alignment === 'center') return ' className="text-center"';
  if (alignment === 'right') return ' className="text-right"';
  return '';
}

function isCodeFence(line: string): boolean {
  const trimmed = line.trim();
  return trimmed.startsWith('```') || trimmed.startsWith('~~~');
}

function transformMarkdownTables(content: string): string {
  const lines = content.split(/\r?\n/);
  const result: string[] = [];
  let inCodeBlock = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (isCodeFence(line)) {
      inCodeBlock = !inCodeBlock;
      result.push(line);
      continue;
    }

    if (
      !inCodeBlock &&
      i + 1 < lines.length &&
      line.includes('|') &&
      isTableSeparatorRow(lines[i + 1])
    ) {
      const headerCells = splitTableRow(line);
      const alignments = getColumnAlignments(lines[i + 1]);

      if (headerCells.length > 0 && headerCells.length === alignments.length) {
        const bodyRows: string[][] = [];
        let nextIndex = i + 2;

        while (
          nextIndex < lines.length &&
          lines[nextIndex].trim() !== '' &&
          lines[nextIndex].includes('|') &&
          !isCodeFence(lines[nextIndex])
        ) {
          const rowCells = splitTableRow(lines[nextIndex]);
          const normalizedRow = headerCells.map((_, colIndex) => rowCells[colIndex] ?? '');
          bodyRows.push(normalizedRow);
          nextIndex++;
        }

        const headerHtml = headerCells
          .map((cell, colIndex) => `<th${getAlignmentAttribute(alignments[colIndex])}>${cell}</th>`)
          .join('\n');

        const bodyHtml = bodyRows
          .map((row) => {
            const cellsHtml = row
              .map((cell, colIndex) => `<td${getAlignmentAttribute(alignments[colIndex])}>${cell}</td>`)
              .join('\n');
            return `<tr>\n${cellsHtml}\n</tr>`;
          })
          .join('\n');

        const tableParts = [
          '<div className="markdown-table-wrapper">',
          '<table>',
          '<thead>',
          '<tr>',
          headerHtml,
          '</tr>',
          '</thead>',
        ];

        if (bodyRows.length > 0) {
          tableParts.push('<tbody>', bodyHtml, '</tbody>');
        }

        tableParts.push('</table>', '</div>');

        result.push(tableParts.join('\n'));
        i = nextIndex - 1;
        continue;
      }
    }

    result.push(line);
  }

  return result.join('\n');
}

function isUnorderedListItem(line: string): boolean {
  return /^\s*[-*]\s+/.test(line);
}

function transformMarkdownSources(content: string): string {
  const lines = content.split(/\r?\n/);
  const result: string[] = [];
  let inCodeBlock = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (isCodeFence(line)) {
      inCodeBlock = !inCodeBlock;
      result.push(line);
      continue;
    }

    if (!inCodeBlock && line.trim() === '**Fontes:**') {
      let nextIndex = i + 1;
      while (nextIndex < lines.length && lines[nextIndex].trim() === '') {
        nextIndex++;
      }

      if (nextIndex < lines.length && isUnorderedListItem(lines[nextIndex])) {
        const listLines: string[] = [];
        while (nextIndex < lines.length && isUnorderedListItem(lines[nextIndex])) {
          listLines.push(lines[nextIndex]);
          nextIndex++;
        }

        result.push(
          '<div className="markdown-sources">',
          '',
          line.trim(),
          '',
          ...listLines,
          '',
          '</div>'
        );
        i = nextIndex - 1;
        continue;
      }
    }

    result.push(line);
  }

  return result.join('\n');
}

export function transformMdxContent(content: string): string {
  const contentWithTables = transformMarkdownTables(content);
  const contentWithSources = transformMarkdownSources(contentWithTables);

  // Substitui as barras (/) pelo span com fonte Arial, ignorando:
  // 1. Tags HTML/Componentes JSX (<...>)
  // 2. Links Markdown ([...](...))
  // 3. URLs completas (http://... ou https://...)
  return contentWithSources.replace(
    /(<[^>]+>)|(\[[^\]]+\]\([^)]+\))|(https?:\/\/[^\s]+)|(\/)/g,
    (match, htmlTag, mdLink, url, slash) => {
      if (slash) {
        return `<span style={{ fontSize: "inherit", fontFamily: "Arial, sans-serif" }}>/</span>`;
      }
      return match;
    }
  );
}

export function readMDXFile(filePath: string): PostData | null {
  if (!fs.existsSync(filePath)) return null;
  const rawContent = fs.readFileSync(filePath, 'utf-8');
  const {data, content} = matter(rawContent);
  
  const slug = path.basename(filePath, path.extname(filePath));
  
  const wordCount = content.trim().split(/\s+/).length;
  const time = Math.max(1, Math.ceil(wordCount / 200));
  const autoReadTime = dictionary.post.readingTime.replace('{{time}}', time.toString());
  
  const authorRaw = data.author || 'The Journal';
  const authors = authorRaw.split(',').map((a: string) => a.trim());
  
  const metadata: PostMetadata = {
    title: data.title || '',
    description: data.description || '',
    date: data.date || moment().toISOString(),
    author: authorRaw,
    authors: authors,
    readTime: data.readTime || autoReadTime,
    image: data.image || '',
    featured: data.featured || false,
    topic: data.topic || 'General',
  };
  
  const transformedContent = transformMdxContent(content);
  
  return {metadata, content: transformedContent, slug};
}

export function getPosts(): PostData[] {
  const mdxFiles = getMDXFiles(POSTS_DIR);
  const posts = mdxFiles
    .map((file) => readMDXFile(path.join(POSTS_DIR, file)))
    .filter((post): post is PostData => post !== null);
  
  // Sort posts by date descending and don't return posts with future dates
  moment.locale(appConfigs.locale.toLowerCase());
  return posts
    .sort((a, b) => {
      const dateA = moment(a.metadata.date, ['DD MMM YYYY', moment.ISO_8601], 'pt-br');
      const dateB = moment(b.metadata.date, ['DD MMM YYYY', moment.ISO_8601], 'pt-br');
      return dateB.valueOf() - dateA.valueOf();
    })
    .filter((post: PostData) => {
      const postDate = moment(post.metadata.date, ['DD MMM YYYY', moment.ISO_8601], 'pt-br');
      return postDate.isValid() && postDate.isSameOrBefore(moment());
    });
}

export function getPostBySlug(slug: string): PostData | null {
  const filePath = path.join(POSTS_DIR, `${slug}.mdx`);
  return readMDXFile(filePath);
}

export function getTopics() {
  const posts = getPosts();
  const topicsMap: Record<string, number> = {};
  
  posts.forEach((post) => {
    const firstCapitalize = (str: string) => str.at(0)?.toUpperCase() + str.slice(1);
    const topic = firstCapitalize(`${post.metadata.topic || 'General'}`);
    if (!topicsMap[topic]) topicsMap[topic] = 0;
    topicsMap[topic]++;
  });
  
  return Object.entries(topicsMap).map(([name, count]) => ({
    name,
    count,
  }));
}
