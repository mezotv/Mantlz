"use client";

import { useState, useEffect } from 'react';
import { useParams } from 'react-router';
import { getSinglePostClient } from '@/lib/blog-client';
import { MarblePost } from '@/types/marble-cms';
import Link from 'next/link';
import { Container } from '@/components/global/landing/container';
import { Navbar } from '@/components/global/landing/navbar';
import Footer from '@/components/global/landing/footer';
import { BlogPostSkeleton } from './BlogPostSkeleton';
import { FormattedContent } from './FormattedContent';
import { ArrowLeft } from 'lucide-react';

interface BlogPostProps {
  slug?: string;
  initialPost?: MarblePost;
}

export default function BlogPost({ slug: propSlug, initialPost }: BlogPostProps) {
  const { slug: routerSlug } = useParams<{ slug: string }>();
  const slug = propSlug || routerSlug;
  
  if (!slug) {
    return (
      <div className="min-h-screen bg-background">
        <Container>
          <Navbar />
        </Container>
        
        <Container>
          <main className="max-w-3xl mx-auto px-4 py-8">
            <Link 
              href="/blog" 
              className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors mb-8"
            >
              <span>←</span>
              Back to Blog
            </Link>
            
            <div className="text-center py-16">
               <h1 className="text-xl font-bold mb-4">Blog post not found</h1>
               <p className="text-sm text-muted-foreground mb-8">
                 The blog post you're looking for doesn't exist or has been moved.
               </p>
              <Link 
                href="/blog" 
                className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors"
              >
                <span>←</span>
                Back to Blog
              </Link>
            </div>
          </main>
        </Container>
        
        <Footer />
      </div>
    );
  }
  const [post, setPost] = useState<MarblePost | null>(initialPost || null);
  const [loading, setLoading] = useState(!initialPost);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Skip fetching if we already have initial post data
    if (initialPost) {
      return;
    }

    async function fetchPost() {
      if (!slug) return;
      
      try {
        setLoading(true);
        const response = await getSinglePostClient(slug);
        setPost(response.post);
      } catch (err) {
        if (err instanceof Error && err.message === 'POST_NOT_FOUND') {
          setError('Post not found');
        } else {
          setError('Failed to load post');
        }
      } finally {
        setLoading(false);
      }
    }

    if (slug) {
      fetchPost();
    }
  }, [slug, initialPost]);

  if (loading) {
    return <BlogPostSkeleton />;
  }

  if (error || !post) {
    return (
      <div className="min-h-screen bg-background">
        <Container>
          <Navbar />
        </Container>
        
        <Container>
          <main className="max-w-3xl mx-auto px-4 py-8">
            <Link 
              href="/blog" 
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
            >
              <span>←</span>
              Back to Blog
            </Link>
            
            <div className="text-center py-16">
               <h1 className="text-xl font-bold mb-4">Post Not Found</h1>
               <p className="text-sm text-muted-foreground mb-8">
                 We couldn't find the blog post you're looking for.
               </p>
              <Link 
                href="/blog" 
                className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors"
              >
                <span>←</span>
                Back to Blog
              </Link>
            </div>
          </main>
        </Container>
        
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Container>
        <Navbar />
      </Container>
      
      <Container>
        <main className="max-w-3xl mx-auto px-4 py-8">
          {/* Back to Blog */}
          <Link 
            href="/blog" 
            className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>

          <article>
            {/* Header Section */}
            <header className="mb-8">
              {/* Category */}
              {post.category && (
                <span className="inline-block px-3 py-1 text-xs bg-muted text-muted-foreground rounded mb-4">
                  {post.category.name}
                </span>
              )}

              {/* Title */}
               <h1 className="text-2xl md:text-3xl font-bold mb-4">
                 {post.title}
               </h1>

               {/* Description */}
               {post.description && (
                 <p className="text-base text-muted-foreground mb-6">
                   {post.description}
                 </p>
               )}

              {/* Meta information */}
               <div className="flex items-center gap-4 text-xs text-muted-foreground">
                {/* Author */}
                {post.authors && post.authors.length > 0 && post.authors[0] && (
                  <div className="flex items-center gap-2">
                    {post.authors[0].image && (
                      <img
                        src={post.authors[0].image}
                        alt={post.authors[0].name}
                        className="w-6 h-6 rounded-full"
                      />
                    )}
                    <span>{post.authors[0].name}</span>
                  </div>
                )}
                <span>•</span>
                <span>
                  {new Date(post.publishedAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </span>
              </div>
            </header>

            {/* Cover Image */}
             {post.coverImage && (
               <div className="mb-8">
                 <img
                   src={post.coverImage}
                   alt={post.title}
                   className="w-full aspect-[16/9] object-cover rounded-lg border border-border"
                 />
               </div>
             )}

            {/* Content */}
            <div className="prose max-w-none">
              <FormattedContent content={post.content || '<p>No content available.</p>'} />
            </div>

            {/* Tags */}
            {post.tags && post.tags.length > 0 && (
              <div className="mt-8 pt-8 border-t">
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag.id}
                      className="inline-block px-3 py-1 text-xs bg-muted text-muted-foreground rounded"
                    >
                      {tag.name}
                    </span>
                  ))}
                </div>
              </div>
            )}
        </article>
        </main>
      </Container>
      
      <Footer />
    </div>
  );
}