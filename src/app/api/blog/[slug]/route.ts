import { NextRequest, NextResponse } from 'next/server';
import { getSinglePost } from '@/lib/marble-cms';

export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const { slug } = params;
    const post = await getSinglePost(slug);
    return NextResponse.json(post);
  } catch (error) {
    console.error('Error fetching post:', error);
    
    if (error instanceof Error && error.message === 'POST_NOT_FOUND') {
      return NextResponse.json(
        { error: 'Post not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(
      { error: 'Failed to fetch post' },
      { status: 500 }
    );
  }
}