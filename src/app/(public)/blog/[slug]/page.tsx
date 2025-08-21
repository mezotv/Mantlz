import { getSinglePost } from '@/lib/query';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import BlogPost from '@/components/blog/BlogPost';

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Generate metadata for SEO
export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  try {
    const { slug } = await params;
    const { post } = await getSinglePost(slug);
    
    return {
      title: post.title,
      description: post.description || 'Read this blog post',
      openGraph: {
        title: post.title,
        description: post.description || '',
        images: post.coverImage ? [post.coverImage] : [],
        type: 'article',
        publishedTime: post.publishedAt,
        authors: post.authors && post.authors.length > 0 && post.authors[0] ? [post.authors[0].name] : [],
      },
      twitter: {
        card: 'summary_large_image',
        title: post.title,
        description: post.description || '',
        images: post.coverImage ? [post.coverImage] : [],
      },
    };
  } catch (error) {
    if (error instanceof Error && error.message === 'POST_NOT_FOUND') {
      notFound();
    }
    return {
      title: 'Post Not Found | Mantlz Blog',
      description: 'The requested blog post could not be found.',
    };
  }
}

// Revalidate this page every hour
export const revalidate = 3600;

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  try {
    const { slug } = await params;
    // Pre-fetch post data for SEO and to pass to client component
    const { post } = await getSinglePost(slug);
    
    if (!post) {
      notFound();
    }

    // Use the BlogPost component for rendering with pre-fetched data
    return <BlogPost slug={slug} initialPost={post} />;
  } catch (error) {
    console.error('Error loading blog post:', error);
    if (error instanceof Error && error.message === 'POST_NOT_FOUND') {
      notFound();
    }
    throw error;
  }
}