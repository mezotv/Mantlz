# Blog Routing Issues and Solutions

## Overview

This document explains the routing issues encountered with the blog functionality in the Mantlz application and the comprehensive solutions implemented to resolve them.

## Root Cause Analysis

### The Core Problem: Architecture Conflict

The main issue was a **fundamental architecture conflict** between two routing systems:

1. **Next.js App Router** - Used for the main application with server-side rendering
2. **React Router** - Used for the frontend SPA (Single Page Application) portion

The blog pages were originally built using Next.js App Router patterns but were being accessed through the React Router frontend, causing 404 errors and environment variable access issues.

### Specific Issues Identified

#### 1. Routing Mismatch
- **Problem**: Blog routes (`/blog` and `/blog/[slug]`) were defined in Next.js App Router structure but not in React Router
- **Symptom**: 404 errors when navigating to blog pages through the frontend app
- **Root Cause**: Missing route definitions in the React Router configuration

#### 2. Environment Variables Not Accessible
- **Problem**: `MARBLE_API_URL` and `MARBLE_WORKSPACE_KEY` were not available on the client side
- **Symptom**: "Environment variables not set" errors when trying to fetch blog data
- **Root Cause**: Next.js environment variables without `NEXT_PUBLIC_` prefix are only available server-side

#### 3. Server-Side Components in Client Context
- **Problem**: Next.js server components were being used in React Router (client-side) context
- **Symptom**: Hydration errors and component incompatibility
- **Root Cause**: Mixing server-side and client-side rendering patterns

## Solutions Implemented

### 1. Created Server-Side API Routes

**Files Created:**
- `/src/app/api/blog/route.ts` - Handles blog posts listing
- `/src/app/api/blog/[slug]/route.ts` - Handles individual blog post requests

**Purpose:**
- Provide server-side endpoints that can access environment variables
- Act as a bridge between client-side requests and MarbleCMS API
- Handle authentication and error responses properly

```typescript
// Example: /api/blog/route.ts
export async function GET() {
  try {
    const posts = await getPosts();
    return NextResponse.json({ posts });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch posts' },
      { status: 500 }
    );
  }
}
```

### 2. Created Client-Side API Functions

**File Created:**
- `/src/lib/blog-client.ts`

**Purpose:**
- Provide client-side functions to fetch data from our API routes
- Handle network errors and 404 responses
- Abstract API calls for reusability

```typescript
// Example functions
export async function getPostsClient(): Promise<{ posts: MarblePost[] }>
export async function getSinglePostClient(slug: string): Promise<MarblePost>
```

### 3. Created Client-Side React Components

**Files Created:**
- `/src/frontend/components/BlogClient.tsx` - Blog listing page
- `/src/frontend/components/BlogPostClient.tsx` - Individual blog post page
- `/src/frontend/components/BlogPostWrapper.tsx` - Router wrapper component

**Purpose:**
- Replace server-side Next.js components with client-side React components
- Handle loading states, error states, and data fetching
- Provide responsive UI with proper styling

### 4. Updated React Router Configuration

**File Modified:**
- `/src/frontend/app.tsx`

**Changes:**
- Added route definitions for `/blog` and `/blog/:slug`
- Updated imports to use new client-side components
- Implemented lazy loading for better performance

```typescript
// Added routes
<Route path="/blog" element={<BlogClient />} />
<Route path="/blog/:slug" element={<BlogPostWrapper />} />
```

### 5. Environment Variables Verification

**Issue Resolved:**
- Confirmed that `MARBLE_API_URL` and `MARBLE_WORKSPACE_KEY` were properly configured in `.env`
- Tested API endpoints directly to ensure connectivity
- Verified correct API endpoint structure: `${MARBLE_API_URL}/${MARBLE_WORKSPACE_KEY}/posts`

## Technical Architecture

### Before (Problematic)
```
React Router Frontend → Next.js Server Components → MarbleCMS API
                     ❌ (Architecture mismatch)
```

### After (Fixed)
```
React Router Frontend → Client Components → Next.js API Routes → MarbleCMS API
                     ✅ (Proper separation)    ✅ (Server-side)
```

## Key Learnings

### 1. Architecture Consistency
- **Lesson**: Maintain consistent architecture patterns throughout the application
- **Solution**: Separate client-side and server-side concerns properly

### 2. Environment Variable Access
- **Lesson**: Next.js environment variables have different accessibility rules
- **Solution**: Use server-side API routes to access sensitive environment variables

### 3. Component Compatibility
- **Lesson**: Server components and client components have different capabilities
- **Solution**: Create appropriate components for each context

### 4. Error Handling
- **Lesson**: Proper error handling improves user experience
- **Solution**: Implement comprehensive error states and loading indicators

## Testing Results

### ✅ Successful Tests
1. **Blog listing page** (`/blog`) - Loads and displays all posts
2. **Individual blog posts** (`/blog/[slug]`) - Loads specific post content
3. **API endpoints** - Return proper JSON responses
4. **Error handling** - Shows appropriate error messages
5. **Loading states** - Displays loading indicators during data fetching

### 🔧 Components Working
- MarbleCMS API integration
- React Router navigation
- Responsive UI design
- SEO-friendly metadata
- Author and category display
- Publication date formatting

## Files Modified/Created

### Created Files
- `/src/app/api/blog/route.ts`
- `/src/app/api/blog/[slug]/route.ts`
- `/src/lib/blog-client.ts`
- `/src/frontend/components/BlogClient.tsx`
- `/src/frontend/components/BlogPostClient.tsx`
- `/src/frontend/components/BlogPostWrapper.tsx`

### Modified Files
- `/src/frontend/app.tsx` - Updated routing configuration

## Conclusion

The blog routing issues were successfully resolved by:
1. **Identifying the architecture conflict** between Next.js App Router and React Router
2. **Creating a proper separation** between server-side and client-side concerns
3. **Implementing API routes** to handle server-side operations
4. **Building client-side components** compatible with React Router
5. **Testing thoroughly** to ensure all functionality works as expected

The solution maintains the benefits of both routing systems while ensuring they work together harmoniously.