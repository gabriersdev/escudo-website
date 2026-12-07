import {getPosts} from "@/libs/mdx";
import {PostCard} from "@/components/post-card";

export default function RenderVariousPosts() {
  const posts = getPosts();
  
  return (
    <>
      {posts.map((post) => (
        <PostCard key={post.slug} slug={post.slug} metadata={post.metadata}/>
      ))}
    </>
  )
}
