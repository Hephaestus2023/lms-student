import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import remarkGfm from 'remark-gfm';
import rehypeKatex from 'rehype-katex';
import rehypeRaw from 'rehype-raw';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';

interface MarkdownContentProps {
  content: string;
  enableMarkdownStyles?: boolean;
  className?: string;
}

const MarkdownContent: React.FC<MarkdownContentProps> = ({ content, enableMarkdownStyles = true, className }) => {
  return (
    <div
      className={[
        'text-theme-primary font-normal text-sm leading-6',
        enableMarkdownStyles ? 'markdown-content' : '',
        className ?? '',
      ].join(' ')}
    >
      <ReactMarkdown
        remarkPlugins={[remarkMath, remarkGfm]}
        rehypePlugins={[rehypeRaw, [rehypeKatex, { output: 'mathml' }]]}
        components={{
          /* ---------------- HEADINGS ---------------- */
          h1: ({ children }) => <h1 className="text-xl font-semibold mb-3">{children}</h1>,
          h2: ({ children }) => <h2 className="text-lg font-semibold mb-2">{children}</h2>,
          h3: ({ children }) => <h3 className="text-base font-medium mb-2">{children}</h3>,

          /* ---------------- PARAGRAPH ---------------- */
          /**
           * QUAN TRỌNG:
           * - Không dùng <p>
           * - Tránh mọi block-level conflict (img, code, table...)
           */
          p: ({ children }) => <div className="my-2">{children}</div>,

          /* ---------------- IMAGE ---------------- */

          img: ({ src, alt }) => {
            if (!src) return null;

            return (
              <img
                src={src}
                alt={alt || ''}
                loading="lazy"
                className="my-4 max-w-full rounded-lg border border-primary-neutral-700 shadow-sm"
              />
            );
          },

          /* ---------------- LIST ---------------- */
          ul: ({ children }) => <ul className="list-disc pl-5 my-2">{children}</ul>,
          ol: ({ children }) => <ol className="list-decimal pl-5 my-2">{children}</ol>,
          li: ({ children }) => <li className="my-1">{children}</li>,

          /* ---------------- TABLE ---------------- */
          table: ({ children }) => (
            <div className="overflow-x-auto my-3">
              <table className="w-full border border-gray-600 text-sm">{children}</table>
            </div>
          ),
          thead: ({ children }) => <thead className="bg-gray-800">{children}</thead>,
          tr: ({ children }) => <tr className="border border-gray-600">{children}</tr>,
          th: ({ children }) => <th className="px-3 py-2 border border-gray-600 text-xs uppercase">{children}</th>,
          td: ({ children }) => <td className="px-3 py-2 border border-gray-600 text-xs">{children}</td>,

          /* ---------------- CODE ---------------- */
          code({ className, children, ...rest }) {
            const match = /language-(\w+)/.exec(className || '');

            return match ? (
              // @ts-ignore
              <SyntaxHighlighter
                language={match[1]}
                style={oneDark}
                PreTag="div"
                showLineNumbers
                wrapLongLines
                customStyle={{
                  borderRadius: 8,
                  padding: '0.75rem',
                  fontSize: 13,
                }}
                {...rest}
              >
                {String(children).trim()}
              </SyntaxHighlighter>
            ) : (
              <code className="bg-gray-800 text-pink-400 px-1 py-0.5 rounded text-xs" {...rest}>
                {children}
              </code>
            );
          },

          pre: ({ children }) => <pre className="bg-[#1e1e1e] p-2 rounded-md overflow-auto my-3">{children}</pre>,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};

export default MarkdownContent;
