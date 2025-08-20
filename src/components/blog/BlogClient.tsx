"use client";

import { useState, useEffect } from 'react';
import { getPostsClient } from '@/lib/blog-client';
import { MarblePost } from '@/types/marble-cms';
import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';
import { Container } from '@/components/global/landing/container';
import { Navbar } from '@/components/global/landing/navbar';
import Footer from '@/components/global/landing/footer';

export default function BlogClient() {
  const [posts, setPosts] = useState<MarblePost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchPosts() {
      try {
        setLoading(true);
        const response = await getPostsClient();
        setPosts(response.posts);
      } catch (err) {
        setError('Failed to load blog posts');
        console.error('Error fetching posts:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchPosts();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-background py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="h-12 bg-slate-200 dark:bg-slate-700 rounded w-1/3 mx-auto mb-4 animate-pulse"></div>
            <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-1/2 mx-auto animate-pulse"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-[4/3] bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-950/20 dark:to-amber-900/20 rounded-2xl mb-6 border border-border/50"></div>
                <div className="space-y-4">
                  <div className="h-6 bg-amber-100 dark:bg-amber-900/30 rounded-full w-24"></div>
                  <div className="h-8 bg-muted rounded-lg w-4/5"></div>
                  <div className="space-y-2">
                    <div className="h-4 bg-muted rounded w-full"></div>
                    <div className="h-4 bg-muted rounded w-3/4"></div>
                    <div className="h-4 bg-muted rounded w-5/6"></div>
                  </div>
                  <div className="flex justify-between items-center pt-2">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-muted rounded-full"></div>
                      <div className="h-4 bg-muted rounded w-20"></div>
                    </div>
                    <div className="h-3 bg-muted rounded w-16"></div>
                  </div>
                  <div className="flex gap-2 pt-2">
                    <div className="h-6 bg-amber-50 dark:bg-amber-950/30 rounded-lg w-16 border border-amber-200/50 dark:border-amber-800/50"></div>
                    <div className="h-6 bg-amber-50 dark:bg-amber-950/30 rounded-lg w-20 border border-amber-200/50 dark:border-amber-800/50"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-amber-500 mb-4">Error Loading Blog</h1>
          <p className="text-muted-foreground mb-8">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-amber-500 hover:bg-amber-600 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Container>
        <Navbar />
      </Container>
      
      <main className="py-16">
        <Container>
          {/* Header */}
          <div className="text-center mb-20">
            <h1 className="text-5xl md:text-6xl font-bold text-amber-500 mb-6 tracking-tight">
              Mantlz Blog
            </h1>
            <p className="text-xl text-amber-500/70 max-w-3xl mx-auto leading-relaxed">
              Discover insights, tutorials, and updates from the Mantlz team. 
              Learn how to build better forms and streamline your development workflow.
            </p>
          </div>

          {posts.length === 0 ? (
            <div className="text-center py-16">
               <h2 className="text-2xl font-semibold text-amber-500 mb-4">No posts yet</h2>
               <p className="text-amber-500/80">Check back soon for new content!</p>
             </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
               {posts.map((post) => (
                 <article key={post.id} className="group cursor-pointer">
                  <Link href={`/blog/${post.slug}`} className="block">
                    {/* Cover Image */}
                    {post.coverImage && (
                      <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border/50 mb-6 bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-950/20 dark:to-amber-900/20">
                         <img
                           src={post.coverImage}
                           alt={post.title}
                           className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500 ease-out"
                         />
                      </div>
                    )}

                    <div className="space-y-4">
                      {/* Category */}
                      {post.category && (
                        <span className="inline-flex items-center px-3 py-1.5 text-xs font-medium text-amber-600 dark:text-amber-400 bg-amber-100 dark:bg-amber-900/30 rounded-full border border-amber-200 dark:border-amber-800">
                          {post.category.name}
                        </span>
                      )}

                      {/* Title */}
                      <h2 className="text-2xl font-bold text-foreground group-hover:text-amber-500 transition-colors duration-300 leading-tight">
                        {post.title}
                      </h2>

                      {/* Description */}
                      {post.description && (
                        <p className="text-muted-foreground leading-relaxed line-clamp-3">
                          {post.description}
                        </p>
                      )}

                      {/* Meta */}
                      <div className="flex items-center justify-between text-sm text-muted-foreground pt-2">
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
                            <span className="font-medium">{post.authors[0].name}</span>
                          </div>
                        )}

                        {/* Date */}
                        <time dateTime={post.publishedAt} className="text-xs">
                          {formatDistanceToNow(new Date(post.publishedAt), { addSuffix: true })}
                        </time>
                      </div>

                      {/* Tags */}
                      {post.tags && post.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 pt-2">
                          {post.tags.slice(0, 3).map((tag) => (
                            <span
                              key={tag.id}
                              className="px-2.5 py-1 text-xs font-medium text-amber-600/80 dark:text-amber-400/80 bg-amber-50 dark:bg-amber-950/30 rounded-lg border border-amber-200/50 dark:border-amber-800/50"
                            >
                              {tag.name}
                            </span>
                          ))}
                          {post.tags.length > 3 && (
                            <span className="px-2.5 py-1 text-xs font-medium text-muted-foreground bg-muted rounded-lg">
                              +{post.tags.length - 3}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          )}
        </Container>
      </main>
      
      <Footer />
    </div>
  );
}