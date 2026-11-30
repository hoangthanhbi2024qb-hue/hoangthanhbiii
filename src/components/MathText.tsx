import React, { useEffect, useRef } from 'react';
import katex from 'katex';

interface KaTeXFormulaProps {
  tex: string;
  displayMode?: boolean;
}

const KaTeXFormula: React.FC<KaTeXFormulaProps> = ({ tex, displayMode = false }) => {
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    try {
      katex.render(tex, containerRef.current, {
        displayMode,
        throwOnError: false,
        strict: false,
      });
    } catch {
      containerRef.current.textContent = tex;
    }
  }, [tex, displayMode]);

  return (
    <span
      ref={containerRef}
      className={displayMode ? 'my-2 block overflow-x-auto text-center' : 'inline-block align-baseline'}
    />
  );
};

interface MathTextProps {
  text: string;
  className?: string;
}

type Segment =
  | { type: 'text'; content: string }
  | { type: 'inline-math'; content: string }
  | { type: 'display-math'; content: string };

function parseMathSegments(input: string): Segment[] {
  const segments: Segment[] = [];
  const regex = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(input)) !== null) {
    if (match.index > lastIndex) {
      segments.push({
        type: 'text',
        content: input.slice(lastIndex, match.index),
      });
    }

    const raw = match[0];
    if (raw.startsWith('$$') && raw.endsWith('$$')) {
      segments.push({
        type: 'display-math',
        content: raw.slice(2, -2).trim(),
      });
    } else {
      segments.push({
        type: 'inline-math',
        content: raw.slice(1, -1).trim(),
      });
    }

    lastIndex = regex.lastIndex;
  }

  if (lastIndex < input.length) {
    segments.push({
      type: 'text',
      content: input.slice(lastIndex),
    });
  }

  return segments;
}

export const MathText: React.FC<MathTextProps> = ({ text, className = '' }) => {
  const lines = text.split('\n');

  return (
    <span className={className}>
      {lines.map((line, lineIdx) => {
        const segments = parseMathSegments(line);
        return (
          <React.Fragment key={lineIdx}>
            {lineIdx > 0 && <br />}
            {segments.map((seg, idx) => {
              if (seg.type === 'text') {
                return <React.Fragment key={idx}>{seg.content}</React.Fragment>;
              }
              return (
                <KaTeXFormula
                  key={idx}
                  tex={seg.content}
                  displayMode={seg.type === 'display-math'}
                />
              );
            })}
          </React.Fragment>
        );
      })}
    </span>
  );
};
