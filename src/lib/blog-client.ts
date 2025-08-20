import { MarblePostsResponse, MarblePostResponse } from '@/types/marble-cms';

export async function getPostsClient(): Promise<MarblePostsResponse> {
  const response = await fetch('/api/blog', {
    cache: 'no-store'
  });
  
  if (!response.ok) {
    throw new Error(`Failed to fetch posts: ${response.status}`);
  }
  
  return response.json();
}

export async function getSinglePostClient(slug: string): Promise<MarblePostResponse> {
  const response = await fetch(`/api/blog/${slug}`, {
    cache: 'no-store'
  });
  
  if (response.status === 404) {
    throw new Error('POST_NOT_FOUND');
  }
  
  if (!response.ok) {
    throw new Error(`Failed to fetch post: ${response.status}`);
  }
  
  return response.json();
}