"use client";

import { useState, useEffect } from 'react';
import { useParams } from 'react-router';
import { getSinglePostClient } from '@/lib/blog-client';
import { MarblePost } from '@/types/marble-cms';
import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';
import { Container } from '@/components/global/landing/container';
import { Navbar } from '@/components/global/landing/navbar';
import Footer from '@/components/global/landing/footer';
import { Skeleton } from '@/components/ui/skeleton';
import { FormattedContent } from './FormattedContent';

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
        <Navbar />
        <Container>
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <h1 className="text-2xl font-bold text-foreground mb-4">Blog post not found</h1>
              <p className="text-muted-foreground mb-6">The blog post you're looking for doesn't exist.</p>
              <Link 
                href="/blog" 
                className="inline-flex items-center px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
              >
                ← Back to Blog
              </Link>
            </div>
          </div>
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
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Container>
          <Navbar />
        </Container>
        
        <Container>
          <div className="max-w-4xl mx-auto py-16">
            {/* Back to blog link skeleton */}
            <div className="mb-12">
              <Skeleton className="h-6 w-32" />
            </div>

            <article className="bg-background">
              {/* Cover Image skeleton */}
              <div className="aspect-[16/9] w-full overflow-hidden rounded-3xl border border-border/50 mb-12">
                <Skeleton className="w-full h-full" />
              </div>

              <div className="p-8 lg:p-12">
                {/* Category skeleton */}
                <div className="mb-6">
                  <Skeleton className="h-8 w-24 rounded-full" />
                </div>

                {/* Title skeleton */}
                <Skeleton className="h-16 w-full mb-8" />

                {/* Description skeleton */}
                <div className="mb-12 space-y-3">
                  <Skeleton className="h-6 w-full" />
                  <Skeleton className="h-6 w-3/4" />
                </div>

                {/* Meta information skeleton */}
                <div className="flex flex-wrap items-center gap-8 mb-12 pb-8 border-b border-border/50">
                  <div className="flex items-center gap-4">
                    <Skeleton className="w-12 h-12 rounded-full" />
                    <div>
                      <Skeleton className="h-3 w-16 mb-2" />
                      <Skeleton className="h-5 w-24" />
                    </div>
                  </div>
                  <div>
                    <Skeleton className="h-3 w-16 mb-2" />
                    <Skeleton className="h-5 w-20" />
                  </div>
                </div>

                {/* Content skeleton */}
                <div className="space-y-6 mb-16">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-32 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                </div>

                {/* Tags skeleton */}
                <div className="mt-16 pt-12 border-t border-border/50">
                  <Skeleton className="h-8 w-40 mb-6" />
                  <div className="flex flex-wrap gap-3">
                    <Skeleton className="h-8 w-16 rounded-full" />
                    <Skeleton className="h-8 w-20 rounded-full" />
                    <Skeleton className="h-8 w-24 rounded-full" />
                  </div>
                </div>
              </div>
            </article>
          </div>
        </Container>
        
        <Footer />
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
            <div className="flex flex-wrap items-center gap-8 mb-12 pb-8 border-b border-border/50">
              {/* Authors */}
              {post.authors && post.authors.length > 0 && post.authors[0] && (
                <div className="flex items-center gap-4">
                  {post.authors[0].image && (
                    <img
                      src={post.authors[0].image}
                      alt={post.authors[0].name}
                      className="w-12 h-12 rounded-full border-2 border-amber-200 dark:border-amber-800"
                    />
                  )}
                  <div>
                    <div className="text-xs text-muted-foreground/70 uppercase tracking-wide font-medium mb-1">Written by</div>
                    <p className="font-semibold text-foreground text-lg">{post.authors[0].name}</p>
                  </div>
                </div>
              )}

              {/* Published date */}
              <div className="text-sm">
                <div className="text-xs text-muted-foreground/70 uppercase tracking-wide font-medium mb-1">Published</div>
                <p className="font-semibold text-foreground">{formatDistanceToNow(new Date(post.publishedAt), { addSuffix: true })}</p>
                {post.updatedAt !== post.publishedAt && (
                  <div className="mt-2">
                    <div className="text-xs text-muted-foreground/70 uppercase tracking-wide font-medium mb-1">Updated</div>
                    <p className="font-semibold text-foreground">{formatDistanceToNow(new Date(post.updatedAt), { addSuffix: true })}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Content */}
            <div className="prose prose-xl max-w-none text-foreground mb-16 leading-relaxed">
              <FormattedContent content={post.content || '<p>No content available.</p>'} />
            </div>

            {/* Tags */}
            {post.tags && post.tags.length > 0 && (
              <div className="mt-16 pt-12 border-t border-border/50">
                <h3 className="text-2xl font-bold text-foreground mb-6">Related Topics</h3>
                <div className="flex flex-wrap gap-3">
                  {post.tags.map((tag) => (
                    <span
                      key={tag.id}
                      className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800 hover:bg-amber-200 dark:hover:bg-amber-900/50 transition-colors cursor-pointer"
                    >
                      {tag.name}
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