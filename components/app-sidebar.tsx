import {Sidebar} from '@/components/sidebar';
import {getPosts, getTopics} from '@/libs/mdx';
import {getRandomGalleryCovers} from '@/libs/gallery';

type AppSidebarProps = {
  hideAbout?: boolean;
  hideGallery?: boolean;
  excludeSlug?: string;
};

export function AppSidebar({hideAbout, hideGallery, excludeSlug}: AppSidebarProps) {
  const posts = getPosts();
  const topics = getTopics();
  const gallery = hideGallery ? [] : getRandomGalleryCovers(6);
  
  let featurePosts = posts;
  if (excludeSlug) {
    featurePosts = posts.filter(p => p.slug !== excludeSlug);
  }
  
  const features = featurePosts.slice(0, 4).map(p => ({
    title: p.metadata.title,
    description: p.metadata.description,
    date: p.metadata.date,
    readTime: p.metadata.readTime,
    slug: p.slug
  }));
  
  return (
    <Sidebar
      hideAbout={hideAbout}
      hideGallery={hideGallery}
      features={features}
      topics={topics}
      gallery={gallery}
    />
  );
}
