"use client";

import { useState, useEffect } from 'react';
import { getSinglePostClient } from '@/lib/blog-client';
import { MarblePost } from '@/types/marble-cms';
import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';
import { Container } from '@/components/global/landing/container';
import { Navbar } from '@/components/global/landing/navbar';
import Footer from '@/components/global/landing/footer';

interface BlogPostClientProps {
  slug: string;
}

export default function BlogPostClient({ slug }: BlogPostClientProps) {
  const [post, setPost] = useState<MarblePost | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchPost() {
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
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded w-3/4 mb-4"></div>
            <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/2 mb-8"></div>
            <div className="h-64 bg-slate-200 dark:bg-slate-700 rounded mb-8"></div>
            <div className="space-y-4">
              <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded"></div>
              <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-5/6"></div>
              <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-4/6"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="min-h-screen bg-background py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-amber-500 mb-4">Post Not Found</h1>
          <p className="text-muted-foreground mb-8">{error || 'The requested blog post could not be found.'}</p>
          <Link 
            href="/blog" 
            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-amber-500 hover:bg-amber-600 transition-colors"
          >
            ← Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Container>
        <Navbar />
      </Container>
      
      <Container>
        <div className="max-w-4xl mx-auto py-16">
          {/* Back to blog link */}
          <div className="mb-12">
            <Link 
              href="/blog" 
              className="inline-flex items-center text-muted-foreground hover:text-amber-500 transition-colors duration-300 group"
            >
              <span className="mr-2 group-hover:-translate-x-1 transition-transform duration-300">←</span>
              <span className="font-medium">Back to Blog</span>
            </Link>
          </div>

          <article className="bg-background">
          {/* Cover Image */}
          {post.coverImage && (
            <div className="aspect-[16/9] w-full overflow-hidden rounded-3xl border border-border/50 mb-12 bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-950/20 dark:to-amber-900/20">
              <img
                src={post.coverImage}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="p-8 lg:p-12">
            {/* Category */}
            {post.category && (
              <div className="mb-6">
                <span className="inline-flex items-center px-4 py-2 text-sm font-semibold text-amber-600 dark:text-amber-400 bg-amber-100 dark:bg-amber-900/30 rounded-full border border-amber-200 dark:border-amber-800">
                  {post.category.name}
                </span>
              </div>
            )}

            {/* Title */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-8 leading-tight tracking-tight">
              {post.title}
            </h1>

            {/* Description */}
            {post.description && (
              <p className="text-xl md:text-2xl text-muted-foreground mb-12 leading-relaxed font-light">
                {post.description}
              </p>
            )}

            {/* Meta information */}
            <div className="flex flex-wrap items-center gap-6 mb-8 pb-8 border-b border-border">
              {/* Authors */}
              {post.authors && post.authors.length > 0 && post.authors[0] && (
                <div className="flex items-center gap-3">
                  {post.authors[0].image && (
                    <img
                      src={post.authors[0].image}
                      alt={post.authors[0].name}
                      className="w-10 h-10 rounded-full"
                    />
                  )}
                  <div>
                    <p className="font-medium text-foreground">{post.authors[0].name}</p>
                    <p className="text-sm text-muted-foreground">Author</p>
                  </div>
                </div>
              )}

              {/* Published date */}
              <div className="text-sm text-muted-foreground">
                <p>Published {formatDistanceToNow(new Date(post.publishedAt), { addSuffix: true })}</p>
                {post.updatedAt !== post.publishedAt && (
                  <p>Updated {formatDistanceToNow(new Date(post.updatedAt), { addSuffix: true })}</p>
                )}
              </div>
            </div>

            {/* Content */}
            <div 
              className="prose prose-lg prose-amber dark:prose-invert max-w-none prose-headings:text-amber-500 prose-p:text-foreground prose-strong:text-amber-500 prose-a:text-amber-500 hover:prose-a:text-amber-600"
              dangerouslySetInnerHTML={{ __html: post.content || '<p>No content available.</p>' }}
            />

            {/* Tags */}
            {post.tags && post.tags.length > 0 && (
              <div className="mt-12 pt-8 border-t border-border">
                <h3 className="text-lg font-semibold text-amber-500 mb-4">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag.id}
                      className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-amber-100 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300 hover:bg-amber-200 dark:hover:bg-amber-900/30 transition-colors"
                    >
                      #{tag.name}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </article>
        </div>
      </Container>
      
      <Footer />
    </div>
  );
}