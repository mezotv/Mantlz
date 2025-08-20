import {
  MarblePostsResponse,
  MarblePostResponse,
  MarbleAuthorsResponse,
  MarbleCategoriesResponse,
  MarbleTagsResponse
} from '@/types/marble-cms';

const url = process.env.MARBLE_API_URL;
const key = process.env.MARBLE_WORKSPACE_KEY;

if (!url || !key) {
  throw new Error('MARBLE_API_URL and MARBLE_WORKSPACE_KEY must be set in environment variables');
}

export async function getPosts(): Promise<MarblePostsResponse> {
  try {
    const raw = await fetch(`${url}/${key}/posts`, {
    cache: 'no-store' // Always fetch fresh data
  });
    
    if (!raw.ok) {
      throw new Error(`Failed to fetch posts: ${raw.status} ${raw.statusText}`);
    }
    
    const data: MarblePostsResponse = await raw.json();
    return data;
  } catch (error) {
    console.error('Error fetching posts:', error);
    throw error;
  }
}

export async function getSinglePost(slug: string): Promise<MarblePostResponse> {
  try {
    const requestUrl = `${url}/${key}/posts/${slug}`;
    console.log('🔍 Fetching single post:', { slug, requestUrl });
    
    const raw = await fetch(requestUrl, {
      cache: 'no-store' // Always fetch fresh data
    });
    
    console.log('📡 API Response:', { status: raw.status, statusText: raw.statusText });
    
    if (raw.status === 404) {
      console.log('❌ Post not found (404)');
      throw new Error('POST_NOT_FOUND');
    }
    
    if (!raw.ok) {
      console.log('❌ API Error:', raw.status, raw.statusText);
      const errorText = await raw.text();
      console.log('❌ Error response body:', errorText);
      throw new Error(`Failed to fetch post: ${raw.status} ${raw.statusText}`);
    }
    
    const data: MarblePostResponse = await raw.json();
    console.log('✅ Post data received:', { 
      hasPost: !!data.post, 
      postTitle: data.post?.title,
      postSlug: data.post?.slug,
      fullResponse: JSON.stringify(data, null, 2)
    });
    
    // Additional check: if API returns 200 but post is null/undefined
    if (!data.post) {
      console.log('⚠️ API returned 200 but post data is null/undefined');
      throw new Error('POST_NOT_FOUND');
    }
    
    return data;
  } catch (error) {
    console.error(`❌ Error fetching post with slug ${slug}:`, error);
    throw error;
  }
}

export async function getTags(): Promise<MarbleTagsResponse> {
  try {
    const raw = await fetch(`${url}/${key}/tags`, {
    cache: 'no-store' // Always fetch fresh data
  });
    
    if (!raw.ok) {
      throw new Error(`Failed to fetch tags: ${raw.status} ${raw.statusText}`);
    }
    
    const data: MarbleTagsResponse = await raw.json();
    return data;
  } catch (error) {
    console.error('Error fetching tags:', error);
    throw error;
  }
}

export async function getCategories(): Promise<MarbleCategoriesResponse> {
  try {
    const raw = await fetch(`${url}/${key}/categories`, {
    cache: 'no-store' // Always fetch fresh data
  });
    
    if (!raw.ok) {
      throw new Error(`Failed to fetch categories: ${raw.status} ${raw.statusText}`);
    }
    
    const data: MarbleCategoriesResponse = await raw.json();
    return data;
  } catch (error) {
    console.error('Error fetching categories:', error);
    throw error;
  }
}

export async function getAuthors(): Promise<MarbleAuthorsResponse> {
  try {
    const raw = await fetch(`${url}/${key}/authors`, {
    cache: 'no-store' // Always fetch fresh data
  });
    
    if (!raw.ok) {
      throw new Error(`Failed to fetch authors: ${raw.status} ${raw.statusText}`);
    }
    
    const data: MarbleAuthorsResponse = await raw.json();
    return data;
  } catch (error) {
    console.error('Error fetching authors:', error);
    throw error;
  }
}