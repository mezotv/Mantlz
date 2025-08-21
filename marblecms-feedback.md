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
import { FormattedContent, getPosts, getSinglePost } from '@marblecms/nextjs';

// Server Component
export default async function BlogPage() {
  const { posts } = await getPosts();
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
  const { post } = await getSinglePost(params.slug);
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

## FormattedContent Component Logic Flow

### Processing Pipeline Overview

```
Raw HTML Content (from MarbleCMS)
        ↓
┌─────────────────────────────────────┐
│     1. Content Sanitization        │
│   • Decode HTML entities            │
│   • Fix malformed links             │
│   • Clean escaped characters        │
└─────────────────────────────────────┘
        ↓
┌─────────────────────────────────────┐
│     2. Code Block Extraction        │
│   • Find <pre><code> blocks         │
│   • Extract programming language    │
│   • Store code separately           │
│   • Replace with placeholders       │
└─────────────────────────────────────┘
        ↓
┌─────────────────────────────────────┐
│     3. Style Enhancement            │
│   • Add Tailwind classes to:       │
│     - Headings (h1-h4)              │
│     - Paragraphs & links            │
│     - Lists & blockquotes           │
│     - Tables & images               │
│     - Inline code elements          │
└─────────────────────────────────────┘
        ↓
┌─────────────────────────────────────┐
│     4. Theme-Aware Rendering        │
│   • Detect light/dark mode          │
│   • Apply appropriate syntax theme  │
│   • Render code with highlighting   │
│   • Assemble final content          │
└─────────────────────────────────────┘
        ↓
    Formatted Blog Content
```

### Key Processing Logic

**Content Sanitization Engine:**
- Converts HTML entities (like `&lt;` → `<`) back to readable format
- Fixes broken link formatting from CMS export
- Removes unwanted escape characters and backslashes
- Ensures clean, parseable HTML structure

**Smart Code Block Handler:**
- Identifies code blocks by scanning for `<pre><code>` patterns
- Extracts language information from CSS classes (e.g., `language-javascript`)
- Stores code content separately to prevent HTML interference
- Creates unique placeholder divs for later replacement
- Maintains code integrity through multiple processing steps

**Responsive Style Injector:**
- Systematically processes each HTML element type
- Applies mobile-first responsive classes (sm:, lg: breakpoints)
- Maintains consistent amber color scheme across all elements
- Ensures proper spacing and typography hierarchy
- Handles both light and dark theme variations

**Intelligent Rendering System:**
- Splits processed content at code block placeholder locations
- Matches placeholders with stored code blocks using unique IDs
- Renders code using react-syntax-highlighter with language detection
- Applies theme-appropriate syntax highlighting (oneDark/oneLight)
- Reassembles content maintaining original structure and flow

### Performance Optimizations

**Processing Efficiency:**
- Single-pass HTML parsing and transformation
- Code blocks processed once and cached
- Minimal re-renders through React useEffect dependency management
- Lazy loading of syntax highlighter themes

**Memory Management:**
- Extracted code blocks stored in lightweight array structure
- Processed content cached until source content changes
- Efficient string replacement using regex patterns
- Minimal DOM manipulation during rendering

### Theme Integration Logic

**Dynamic Theme Detection:**
- Integrates with next-themes for system preference detection
- Automatically switches syntax highlighting themes
- Maintains consistent styling across light/dark modes
- Preserves user theme preferences across page navigation

**Styling Architecture:**
- Uses Tailwind CSS utility classes for consistent design
- Implements responsive breakpoints for mobile optimization
- Applies semantic color schemes (amber for accents, gray for text)
- Ensures accessibility compliance with proper contrast ratios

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
├── utils/          # getPosts, getSinglePost (enhanced versions)
├── types/          # TypeScript definitions
└── hooks/          # React hooks for client components
```

**Compatibility:**

- Next.js 14+
- React 19+
- TypeScript 5+

---

**Contact**: Based on Mantlz integration experience (August 2025)
**Reference**: Custom FormattedContent component with 240+ lines of processing logic