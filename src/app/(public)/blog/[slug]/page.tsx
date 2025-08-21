import { getSinglePost } from '@/lib/query';
import BlogPost from '@/components/blog/BlogPost';
interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}
export default async function BlogPostPage({ params }: BlogPostPageProps) {
    const { slug } = await params;
    const { post } = await getSinglePost(slug);
    return <BlogPost slug={slug} initialPost={post} />;
}