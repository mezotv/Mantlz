'use client';

import { useEffect, useState } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark, oneLight } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { useTheme } from 'next-themes';

interface FormattedContentProps {
  content: string;
}

// Component to format blog content with enhanced styling
export function FormattedContent({ content }: FormattedContentProps) {
  const [processedContent, setProcessedContent] = useState<string>('');
  const [codeBlocks, setCodeBlocks] = useState<Array<{ id: string; language: string; code: string }>>([]);
  const { theme } = useTheme();

  useEffect(() => {
    // Enhanced content processing with better code block handling
    const processContent = (htmlContent: string) => {
      let processed = htmlContent;
      
      // First, decode HTML entities globally
      processed = processed
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&amp;/g, '&')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&nbsp;/g, ' ')
        .replace(/\\&quot;/g, '"')
        .replace(/\\&lt;/g, '<')
        .replace(/\\&gt;/g, '>')
        .replace(/\\\\/g, '/')
        .replace(/\\"/g, '"');
      
      // Fix malformed links and clean up escaped characters
      processed = processed.replace(/href="\s*`\s*([^`]+)\s*`\s*"/g, 'href="$1"');
      processed = processed.replace(/href="\s*([^"\s]+)\\\s*"/g, 'href="$1"');
      
      // Extract and replace code blocks with placeholders for syntax highlighting
      const extractedCodeBlocks: Array<{ id: string; language: string; code: string }> = [];
      processed = processed.replace(
        /<pre><code([^>]*)>([\s\S]*?)<\/code><\/pre>/g,
        (match, attributes, codeContent) => {
          // Extract language from class attribute if present
          const languageMatch = attributes.match(/class="[^"]*language-([^\s"]+)/);
          const language = languageMatch ? languageMatch[1] : 'text';
          
          // Clean up the code content further
          const cleanCode = codeContent
            .replace(/&lt;/g, '<')
            .replace(/&gt;/g, '>')
            .replace(/&quot;/g, '"')
            .replace(/&#39;/g, "'")
            .replace(/&amp;/g, '&')
            .replace(/\\&quot;/g, '"')
            .replace(/\\&lt;/g, '<')
            .replace(/\\&gt;/g, '>')
            .replace(/\\\\/g, '/')
            .replace(/\\"/g, '"')
            .replace(/\\n/g, '\n')
            .replace(/\\t/g, '\t')
            .trim();
          
          const id = `code-block-${extractedCodeBlocks.length}`;
          extractedCodeBlocks.push({ id, language, code: cleanCode });
          
          return `<div data-code-block="${id}"></div>`;
        }
      );
      
      setCodeBlocks(extractedCodeBlocks);
      
      // Enhance inline code
      processed = processed.replace(
        /<code(?![^>]*class="language-)([^>]*)>([^<]+)<\/code>/g,
        '<code class="bg-amber-100 dark:bg-amber-800 text-amber-800 dark:text-amber-200 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded text-xs sm:text-sm font-mono font-medium border border-amber-200 dark:border-amber-700">$2</code>'
      );
      
      // Format href code patterns like href={/blog/${post.slug}}
      processed = processed.replace(
        /href=\{\/blog\/\$\{post\.slug\}\}/g,
        '<code class="bg-amber-100 dark:bg-amber-800 text-amber-800 dark:text-amber-200 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded text-xs sm:text-sm font-mono font-medium border border-amber-200 dark:border-amber-700">href={/blog/${post.slug}}</code>'
      );
      
      // Enhance blockquotes
      processed = processed.replace(
        /<blockquote([^>]*)>([\s\S]*?)<\/blockquote>/g,
        '<blockquote class="border-l-2 sm:border-l-4 border-amber-500 dark:border-amber-400 pl-3 sm:pl-6 italic text-gray-700 dark:text-gray-300 bg-amber-50 dark:bg-amber-950/20 py-3 sm:py-4 my-4 sm:my-6 lg:my-8 rounded-r-lg sm:rounded-r-xl  text-sm sm:text-base">$2</blockquote>'
      );
      
      // Enhance lists
      processed = processed.replace(
        /<ul([^>]*)>/g,
        '<ul class="list-disc pl-4 sm:pl-6 lg:pl-8 mb-4 sm:mb-6 lg:mb-8 space-y-2 sm:space-y-3 text-gray-800 dark:text-gray-200 text-sm sm:text-base">'
      );
      
      processed = processed.replace(
        /<ol([^>]*)>/g,
        '<ol class="list-decimal pl-4 sm:pl-6 lg:pl-8 mb-4 sm:mb-6 lg:mb-8 space-y-2 sm:space-y-3 text-gray-800 dark:text-gray-200 text-sm sm:text-base">'
      );
      
      processed = processed.replace(
        /<li([^>]*)>/g,
        '<li class="leading-relaxed marker:text-amber-500 dark:marker:text-amber-400">'
      );
      
      // Enhance headings
      processed = processed.replace(
        /<h1([^>]*)>([\s\S]*?)<\/h1>/g,
        '<h1 class="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4 sm:mb-6 lg:mb-8 mt-6 sm:mt-8 lg:mt-12 tracking-tight leading-tight">$2</h1>'
      );
      
      processed = processed.replace(
        /<h2([^>]*)>([\s\S]*?)<\/h2>/g,
        '<h2 class="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-gray-100 mb-3 sm:mb-4 lg:mb-6 mt-6 sm:mt-8 lg:mt-12 tracking-tight leading-tight">$2</h2>'
      );
      
      processed = processed.replace(
        /<h3([^>]*)>([\s\S]*?)<\/h3>/g,
        '<h3 class="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-3 sm:mb-4 mt-4 sm:mt-6 lg:mt-10 tracking-tight leading-tight">$2</h3>'
      );
      
      processed = processed.replace(
        /<h4([^>]*)>([\s\S]*?)<\/h4>/g,
        '<h4 class="text-base sm:text-lg lg:text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2 sm:mb-3 mt-4 sm:mt-6 lg:mt-8 tracking-tight leading-tight">$2</h4>'
      );
      
      // Enhance paragraphs
      processed = processed.replace(
        /<p([^>]*)>/g,
        '<p class="text-gray-700 dark:text-gray-300 mb-3 sm:mb-4 lg:mb-6 leading-relaxed text-sm sm:text-base">'
      );
      
      // Enhance links
      processed = processed.replace(
        /<a([^>]*href[^>]*)>/g,
        '<a class="text-amber-600 dark:text-amber-400 hover:text-amber-800 dark:hover:text-amber-300 underline decoration-2 underline-offset-2 font-medium transition-colors" $1>'
      );
      
      // Enhance strong/bold text
      processed = processed.replace(
        /<strong([^>]*)>/g,
        '<strong class="text-gray-900 dark:text-gray-100 font-bold">'
      );
      
      // Enhance emphasis/italic text
      processed = processed.replace(
        /<em([^>]*)>/g,
        '<em class="text-gray-800 dark:text-gray-200 italic">'
      );
      
      // Enhance images
      processed = processed.replace(
        /<img([^>]*)>/g,
        '<img class="rounded-lg sm:rounded-2xl border border-gray-200 dark:border-gray-700  my-4 sm:my-6 lg:my-10 max-w-full h-auto mx-auto" $1>'
      );
      
      // Enhance tables
      processed = processed.replace(
        /<table([^>]*)>/g,
        '<div class="overflow-x-auto my-4 sm:my-6 lg:my-8"><table class="border-collapse border border-gray-200 dark:border-gray-700 w-full min-w-full rounded-lg overflow-hidden  text-sm sm:text-base">'
      );
      
      processed = processed.replace(
        /<th([^>]*)>/g,
        '<th class="border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 p-2 sm:p-3 lg:p-4 text-left font-semibold text-gray-900 dark:text-gray-100 text-xs sm:text-sm lg:text-base">'
      );
      
      processed = processed.replace(
        /<td([^>]*)>/g,
        '<td class="border border-gray-200 dark:border-gray-700 p-2 sm:p-3 lg:p-4 text-gray-700 dark:text-gray-300 text-xs sm:text-sm lg:text-base">'
      );
      
      // Close table wrapper div
      processed = processed.replace(
        /<\/table>/g,
        '</table></div>'
      );
      
      return processed;
    };

    setProcessedContent(processContent(content));
  }, [content]);

  // Function to render content with syntax-highlighted code blocks
  const renderContentWithCodeBlocks = () => {
    if (!processedContent) return null;
    
    const parts = processedContent.split(/(<div data-code-block="[^"]+"><\/div>)/);
    
    return parts.map((part, index) => {
      const codeBlockMatch = part.match(/<div data-code-block="([^"]+)"><\/div>/);
      
      if (codeBlockMatch) {
        const blockId = codeBlockMatch[1];
        const codeBlock = codeBlocks.find(block => block.id === blockId);
        
        if (codeBlock) {
          return (
            <div key={index} className="my-6 sm:my-8 lg:my-12 mx-auto max-w-4xl rounded-lg sm:rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700">
              <div className="bg-gray-100 dark:bg-gray-800 px-4 py-2 text-xs text-gray-600 dark:text-gray-400 font-mono border-b border-gray-200 dark:border-gray-700">
                {codeBlock.language}
              </div>
              <SyntaxHighlighter
                language={codeBlock.language}
                style={theme === 'dark' ? oneDark : oneLight}
                customStyle={{
                  margin: 0,
                  borderRadius: 0,
                  fontSize: '14px',
                  lineHeight: '1.5',
                }}
                codeTagProps={{
                  style: {
                    fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Consolas, "Liberation Mono", Menlo, monospace',
                  }
                }}
              >
                {codeBlock.code}
              </SyntaxHighlighter>
            </div>
          );
        }
      }
      
      return (
        <div 
          key={index}
          dangerouslySetInnerHTML={{ __html: part }}
        />
      );
    });
  };

  return (
    <div className="formatted-content max-w-none leading-relaxed text-sm sm:text-base space-y-3 sm:space-y-4 lg:space-y-6 px-2 sm:px-0">
      {renderContentWithCodeBlocks()}
    </div>
  );
}