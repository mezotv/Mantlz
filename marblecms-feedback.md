# MarbleCMS Next.js Integration Feedback

## Current Pain Points

### 1. No Content Formatting Component
**Problem**: Developers must build custom 240+ line components to properly format blog content with:
- Syntax highlighting
- Responsive typography
- Theme support (dark/light)
- Enhanced styling for code blocks, lists, tables

**Current Solution**: Manual `dangerouslySetInnerHTML` with no styling

### 2. Repetitive API Setup
**Problem**: Every developer writes the same boilerplate:
```javascript
export async function getPosts() {
  const raw = await fetch(`${url}/${key}/posts`);
  return await raw.json();
}
```

## Proposed Solutions

### 1. Official `@marblecms/nextjs` Package

**Core Components:**
```typescript
import { FormattedContent, getBlogPosts } from '@marblecms/nextjs';

// Server Component
export default async function BlogPage() {
  const { posts } = await getBlogPosts();
  return (
    <div>
      {posts.map(post => (
        <Link key={post.id} href={`/blog/${post.slug}`}>
          {post.title}
        </Link>
      ))}
    </div>
  );
}

// Post Page
export default async function PostPage({ params }) {
  const { post } = await getBlogPost(params.slug);
  return (
    <div>
      <h1>{post.title}</h1>
      <FormattedContent content={post.content} />
    </div>
  );
}
```

**Package Features:**
- Pre-styled `FormattedContent` component
- Built-in syntax highlighting
- Theme-aware styling
- TypeScript support
- App Router optimized utilities
- ISR integration helpers

### 2. Enhanced Developer Experience

**What's Missing from Current Docs:**
- Interactive examples
- Content formatting guidance
- Performance optimization tips
- Error handling patterns

## Implementation Priority

1. **FormattedContent Component** (High Impact)
   - Eliminates 200+ lines of custom code per project
   - Consistent styling across MarbleCMS implementations

2. **Next.js Utilities** (Medium Impact)
   - Pre-built API functions with error handling
   - TypeScript definitions
   - Caching strategies

3. **Documentation Updates** (Low Effort, High Value)
   - Add FormattedContent usage examples
   - Performance best practices
   - Troubleshooting guide

## Business Impact

**For Developers:**
- Reduce integration time from days to hours
- Eliminate custom formatting component development
- Better performance with optimized components

**For MarbleCMS:**
- Faster developer adoption
- Reduced support tickets
- Competitive advantage over other headless CMS

## Technical Specs

**Package Structure:**
```
@marblecms/nextjs/
├── components/     # FormattedContent, etc.
├── utils/          # getBlogPosts, getBlogPost
├── types/          # TypeScript definitions
└── hooks/          # React hooks for client components
```

**Compatibility:**
- Next.js 12+ (App Router support for 13+)
- React 16.8+
- TypeScript 4.5+

---

**Contact**: Based on Mantlz integration experience (August 2025)
**Reference**: Custom FormattedContent component with 240+ lines of processing logic