export type GalleryCollection = {
  postSlug: string;
  folder: string;
  fileName: string;
  range: [number, number];
  padLength?: number;
  altContext: string;
  baseUrl?: string;
};

export const galleryCollections: GalleryCollection[] = [
  {
    postSlug: "como-funciona-um-antivirus-e-por-que-e-preciso-usar-um",
    folder: "i.antivirus",
    fileName: "antivirus-[].png",
    range: [1, 11],
    altContext: "Informações sobre o funcionamento de antivírus e a necessidade de utilizar um.",
    baseUrl: "https://raw.githubusercontent.com/gabriersdev/escudo-archive/refs/heads/main/publications/i.antivirus",
  },
  {
    postSlug: "conheca-o-escudo",
    folder: "i.apresentacao",
    fileName: "apresentacao-[].png",
    range: [1, 5],
    altContext: "Apresentação do Projeto Escudo.",
    baseUrl: "https://raw.githubusercontent.com/gabriersdev/escudo-archive/refs/heads/main/publications/i.apresentacao",
  },
  {
    postSlug: "como-bloquear-emprestimo-consignado-no-inss-e-contas-no-banco-central",
    folder: "i.bacen-inss",
    fileName: "bacen-inss-[].png",
    range: [1, 13],
    padLength: 2,
    altContext: "Como bloquear empréstimo consignado no Meu INSS e impedir abertura de contas no Banco Central.",
  },
  {
    postSlug: "eu-acho-chique-escudo-entra-na-trend-do-instagram",
    folder: "i.eu-acho-chique",
    fileName: "eu-acho-chique-[].png",
    range: [1, 12],
    altContext: "Postagens da trend Eu acho chique sobre segurança digital.",
    baseUrl: "https://media.githubusercontent.com/media/gabriersdev/escudo-archive/main/publications/i.eu-acho-chique",
  },
  {
    postSlug: "nao-seja-a-proxima-vitima-entenda-a-primeira-campanha-do-escudo",
    folder: "i.explicando-campanha",
    fileName: "explicando-campanha-[].png",
    range: [1, 7],
    padLength: 2,
    altContext: "Bastidores da campanha Não seja a próxima vítima do Projeto Escudo.",
  },
  {
    postSlug: "limites-do-pix-como-configurar-e-se-proteger-de-golpes",
    folder: "i.limites-pix",
    fileName: "limites-pix-[].png",
    range: [1, 11],
    padLength: 2,
    altContext: "Limites do Pix: como configurar e se proteger de golpes.",
  },
  {
    postSlug: "seus-dados-eles-ja-tem-agora-eles-querem-acesso-as-suas-contas",
    folder: "i.phishing",
    fileName: "phishing-[].png",
    range: [1, 11],
    altContext: "Cuidados contra golpes de phishing e acesso indevido a contas.",
    baseUrl: "https://raw.githubusercontent.com/gabriersdev/escudo-archive/refs/heads/main/publications/i.phishing",
  },
  {
    postSlug: "quem-mais-sabe-a-sua-senha",
    folder: "i.quem-mais-sabe-sua-senha",
    fileName: "compartilhamento-senhas-[].png",
    range: [1, 13],
    altContext: "Riscos do compartilhamento de senhas.",
    baseUrl: "https://raw.githubusercontent.com/gabriersdev/escudo-archive/refs/heads/main/publications/i.quem-mais-sabe-sua-senha",
  },
  {
    postSlug: "ransomware-como-os-ataques-funcionam-e-como-se-proteger",
    folder: "i.ransomware",
    fileName: "ransomware-[].png",
    range: [1, 15],
    altContext: "Como funcionam os ataques de ransomware e como se proteger.",
    baseUrl: "https://raw.githubusercontent.com/gabriersdev/escudo-archive/refs/heads/main/publications/i.ransomware",
  },
  {
    postSlug: "download-gratuito-o-filme-e-de-graca-o-prejuizo-pode-nao-ser",
    folder: "i.risco-de-malware-em-downloads",
    fileName: "downloads-perigosos-[].png",
    range: [1, 15],
    altContext: "Riscos de malware em downloads gratuitos de filmes e softwares.",
    baseUrl: "https://raw.githubusercontent.com/gabriersdev/escudo-archive/refs/heads/main/publications/i.risco-de-malware-em-downloads",
  },
  {
    postSlug: "como-ter-senhas-seguras-e-usar-gerenciadores-de-senhas",
    folder: "i.senhas-e-gerenciadores",
    fileName: "senhas-[].png",
    range: [1, 8],
    altContext: "Como criar senhas seguras e utilizar gerenciadores de senhas.",
    baseUrl: "https://raw.githubusercontent.com/gabriersdev/escudo-archive/refs/heads/main/publications/i.senhas-e-gerenciadores",
  },
  {
    postSlug: "valores-a-receber-como-consultar-e-evitar-golpes",
    folder: "i.valores-a-receber",
    fileName: "valores-[].png",
    range: [1, 10],
    padLength: 2,
    altContext: "Valores a Receber: como consultar dinheiro esquecido no Banco Central e evitar golpes.",
  },
];

export function buildGallerySlideUrls(collection: GalleryCollection): string[] {
  const [start, end] = collection.range;
  const padLength = collection.padLength ?? 0;
  const urls: string[] = [];

  for (let i = start; i <= end; i++) {
    const formattedIndex = padLength > 0 ? i.toString().padStart(padLength, "0") : i.toString();
    const resolvedFileName = collection.fileName.replace("[]", formattedIndex);
    urls.push(`/image-grid/${collection.folder}/${resolvedFileName}`);
  }

  return urls;
}
