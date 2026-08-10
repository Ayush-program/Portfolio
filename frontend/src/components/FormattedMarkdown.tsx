import React from 'react';

interface FormattedMarkdownProps {
  content: string;
}

export const FormattedMarkdown: React.FC<FormattedMarkdownProps> = ({ content }) => {
  if (!content) return null;

  // Split lines
  const lines = content.split('\n');

  return (
    <div className="space-y-1 text-xs text-slate-200 leading-relaxed font-sans">
      {lines.map((line, lIdx) => {
        const trimmed = line.trim();
        if (!trimmed) {
          return <div key={lIdx} className="h-1.5" />;
        }

        // Render bullet list lines
        const isBullet = trimmed.startsWith('•') || trimmed.startsWith('*') || trimmed.startsWith('-');
        const cleanLine = isBullet ? trimmed.replace(/^[•*-]\s*/, '') : line;

        return (
          <div
            key={lIdx}
            className={isBullet ? 'flex items-start gap-1.5 ml-1 my-0.5' : 'my-0.5'}
          >
            {isBullet && (
              <span className="text-cyan-400 font-bold shrink-0 mt-0.5">•</span>
            )}
            <span className="flex-1">{parseInlineMarkdown(cleanLine)}</span>
          </div>
        );
      })}
    </div>
  );
};

function parseInlineMarkdown(text: string): React.ReactNode[] {
  // Regex to match links [text](url) and bold **text**
  const regex = /(\[.*?\]\(.*?\)|\*\*.*?\*\*)/g;
  const parts = text.split(regex);

  return parts.map((part, index) => {
    // Check link match: [text](url)
    const linkMatch = part.match(/^\[(.*?)\]\((.*?)\)$/);
    if (linkMatch) {
      const linkText = linkMatch[1];
      const linkUrl = linkMatch[2];
      return (
        <a
          key={index}
          href={linkUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-cyan-400 font-semibold underline hover:text-cyan-300 transition-colors mx-0.5"
        >
          {linkText}
        </a>
      );
    }

    // Check bold match: **text**
    const boldMatch = part.match(/^\*\*(.*?)\*\*$/);
    if (boldMatch) {
      return (
        <strong key={index} className="font-bold text-white">
          {boldMatch[1]}
        </strong>
      );
    }

    return part;
  });
}
