import type { ReactNode } from 'react';

// Lightweight markdown-subset renderer (same contract as DecretoCreacion):
// headings, lists, quotes and fenced code at block level; bold/italic/
// code/links/strikethrough inline. CMS content never uses dangerouslySetInnerHTML.
const PARAGRAPH_CLASSES =
  'text-slate-600 dark:text-slate-300 text-sm font-medium leading-relaxed';

// Only render links with safe targets: absolute http(s) or site-relative paths.
const isSafeLinkUrl = (url: string): boolean =>
  /^https?:\/\/[^\s)]+$/i.test(url) || /^\/(?!\/)[^\s)]*$/.test(url);

// Find the closing run of a repeated-char delimiter (e.g. "**") past `from`.
const findClosingRun = (text: string, marker: string, from: number): number => {
  const found = text.indexOf(marker, from);
  if (found === -1) return -1;
  // A single "*" closer must not be half of a "**" run.
  if (marker === '*' || marker === '_') {
    let candidate = found;
    for (;;) {
      const doubled = marker + marker;
      const beforeIsSame = candidate > 0 && text[candidate - 1] === marker;
      const pairStartsHere = text.startsWith(doubled, candidate);
      const pairEndsHere =
        candidate + 1 < text.length && text[candidate + 1] === marker;
      if (!beforeIsSame && !pairStartsHere && !pairEndsHere) return candidate;
      candidate = text.indexOf(marker, candidate + 1);
      if (candidate === -1) return -1;
    }
  }
  return found;
};

// Guards "_" emphasis so snake_case identifiers keep rendering literally.
const isIntrawordUnderscore = (
  text: string,
  openIndex: number,
  closeIndex: number
): boolean => {
  const before =
    openIndex > 0 ? /[\p{L}\p{N}_]/u.test(text[openIndex - 1]) : false;
  const after =
    closeIndex + 1 < text.length
      ? /[\p{L}\p{N}_]/u.test(text[closeIndex + 1])
      : false;
  return before && after;
};

// Recursive inline parser; nested bold/italic resolve through recursion while
// code spans and unknown markup stay literal. Never throws on empty input.
const renderInline = (text: string, keyBase: string): ReactNode[] => {
  const nodes: ReactNode[] = [];
  if (!text) return nodes;
  let cursor = 0;
  let key = 0;
  const pushText = (value: string) => {
    if (value) nodes.push(`${value}`);
  };

  while (cursor < text.length) {
    const rest = text.slice(cursor);
    if (rest.startsWith('**')) {
      const close = findClosingRun(text, '**', cursor + 2);
      if (close !== -1 && close > cursor + 2) {
        nodes.push(
          <strong
            key={`${keyBase}-${key++}`}
            className="font-extrabold text-slate-900 dark:text-white"
          >
            {renderInline(text.slice(cursor + 2, close), `${keyBase}-b${key}`)}
          </strong>
        );
        cursor = close + 2;
        continue;
      }
      pushText('**');
      cursor += 2;
      continue;
    }
    if (rest.startsWith('__')) {
      const close = findClosingRun(text, '__', cursor + 2);
      if (close !== -1 && close > cursor + 2) {
        nodes.push(
          <strong
            key={`${keyBase}-${key++}`}
            className="font-extrabold text-slate-900 dark:text-white"
          >
            {renderInline(text.slice(cursor + 2, close), `${keyBase}-b${key}`)}
          </strong>
        );
        cursor = close + 2;
        continue;
      }
      pushText('__');
      cursor += 2;
      continue;
    }
    if (rest.startsWith('~~')) {
      const close = findClosingRun(text, '~~', cursor + 2);
      if (close !== -1 && close > cursor + 2) {
        nodes.push(
          <s key={`${keyBase}-${key++}`}>
            {renderInline(text.slice(cursor + 2, close), `${keyBase}-s${key}`)}
          </s>
        );
        cursor = close + 2;
        continue;
      }
      pushText('~~');
      cursor += 2;
      continue;
    }
    if (rest.startsWith('`')) {
      const close = text.indexOf('`', cursor + 1);
      if (close !== -1 && close > cursor + 1) {
        nodes.push(
          <code
            key={`${keyBase}-${key++}`}
            className="bg-slate-100 dark:bg-slate-800 text-primary dark:text-slate-100 px-1 py-0.5 text-[13px] font-mono"
          >
            {text.slice(cursor + 1, close)}
          </code>
        );
        cursor = close + 1;
        continue;
      }
      pushText('`');
      cursor += 1;
      continue;
    }
    if (rest.startsWith('[')) {
      const labelClose = text.indexOf(']', cursor + 1);
      const parenOpen =
        labelClose !== -1 && text[labelClose + 1] === '('
          ? labelClose + 1
          : -1;
      const parenClose =
        parenOpen !== -1 ? text.indexOf(')', parenOpen + 1) : -1;
      if (
        labelClose > cursor + 1 &&
        parenOpen !== -1 &&
        parenClose > parenOpen + 1
      ) {
        const label = text.slice(cursor + 1, labelClose);
        const url = text.slice(parenOpen + 1, parenClose);
        if (isSafeLinkUrl(url)) {
          const external = /^https?:\/\//i.test(url);
          nodes.push(
            <a
              key={`${keyBase}-${key++}`}
              href={url}
              {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
              className="text-primary underline underline-offset-2 hover:text-primary/80 font-semibold"
            >
              {renderInline(label, `${keyBase}-a${key}`)}
            </a>
          );
          cursor = parenClose + 1;
          continue;
        }
      }
      pushText('[');
      cursor += 1;
      continue;
    }
    if (rest.startsWith('*')) {
      const close = findClosingRun(text, '*', cursor + 1);
      if (
        close !== -1 &&
        close > cursor + 1 &&
        !text.slice(cursor + 1, close).includes('\n')
      ) {
        nodes.push(
          <em key={`${keyBase}-${key++}`}>
            {renderInline(text.slice(cursor + 1, close), `${keyBase}-i${key}`)}
          </em>
        );
        cursor = close + 1;
        continue;
      }
      pushText('*');
      cursor += 1;
      continue;
    }
    if (rest.startsWith('_')) {
      const close = findClosingRun(text, '_', cursor + 1);
      if (
        close !== -1 &&
        close > cursor + 1 &&
        !text.slice(cursor + 1, close).includes('\n') &&
        !isIntrawordUnderscore(text, cursor, close)
      ) {
        nodes.push(
          <em key={`${keyBase}-${key++}`}>
            {renderInline(text.slice(cursor + 1, close), `${keyBase}-i${key}`)}
          </em>
        );
        cursor = close + 1;
        continue;
      }
      pushText('_');
      cursor += 1;
      continue;
    }
    // Accumulate literal text up to the next markup opener.
    let next = text.length;
    for (const marker of ['**', '__', '~~', '`', '[', '*', '_']) {
      const found = text.indexOf(marker, cursor);
      if (found !== -1 && found < next) next = found;
    }
    pushText(text.slice(cursor, next));
    cursor = next === cursor ? cursor + 1 : next;
  }
  return nodes;
};

// Render one logical line with inline markup; multiline blocks join lines
// with <br /> to preserve single line breaks from the CMS.
const renderInlineLines = (lines: string[], keyBase: string): ReactNode =>
  lines.map((line, lineIndex) => (
    <span key={`${keyBase}-l${lineIndex}`}>
      {renderInline(line, `${keyBase}-l${lineIndex}`)}
      {lineIndex < lines.length - 1 && <br />}
    </span>
  ));

// Split plain text on blank lines; single line breaks render as <br />.
export const renderResenaContenido = (
  text: string,
  keyPrefix: string
): ReactNode[] => {
  if (!text || !text.trim()) return [];
  return text
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block, index) => {
      const keyBase = `${keyPrefix}-blk-${index}`;
      const lines = block.split(/\n/);

      const headingMatch = block.match(/^(#{1,6})\s+(\S[\s\S]*)$/);
      if (headingMatch && lines.length === 1) {
        const level = headingMatch[1].length;
        const content = headingMatch[2].trim();
        if (level <= 2) {
          return (
            <h3
              key={keyBase}
              className="text-lg font-black uppercase tracking-tight text-slate-900 dark:text-white"
            >
              {renderInline(content, keyBase)}
            </h3>
          );
        }
        return (
          <h4
            key={keyBase}
            className="text-sm font-black uppercase tracking-[0.2em] text-primary"
          >
            {renderInline(content, keyBase)}
          </h4>
        );
      }

      if (
        lines.length >= 1 &&
        lines.every((line) => /^\s*[-*]\s+\S/.test(line))
      ) {
        return (
          <ul
            key={keyBase}
            className="list-disc marker:text-primary pl-6 space-y-2 text-slate-600 dark:text-slate-300 text-sm font-medium leading-relaxed"
          >
            {lines.map((line, lineIndex) => (
              <li key={`${keyBase}-li${lineIndex}`}>
                {renderInline(
                  line.replace(/^\s*[-*]\s+/, ''),
                  `${keyBase}-li${lineIndex}`
                )}
              </li>
            ))}
          </ul>
        );
      }

      if (
        lines.length >= 1 &&
        lines.every((line) => /^\s*\d+[.)]\s+\S/.test(line))
      ) {
        return (
          <ol
            key={keyBase}
            className="list-decimal marker:text-primary pl-6 space-y-2 text-slate-600 dark:text-slate-300 text-sm font-medium leading-relaxed"
          >
            {lines.map((line, lineIndex) => (
              <li key={`${keyBase}-li${lineIndex}`}>
                {renderInline(
                  line.replace(/^\s*\d+[.)]\s+/, ''),
                  `${keyBase}-li${lineIndex}`
                )}
              </li>
            ))}
          </ol>
        );
      }

      if (
        lines.length >= 1 &&
        lines.every((line) => /^\s*>\s?/.test(line))
      ) {
        return (
          <blockquote
            key={keyBase}
            className="border-l-4 border-primary/40 bg-primary/5 pl-4 pr-3 py-2 text-slate-600 dark:text-slate-300 text-sm font-medium italic leading-relaxed"
          >
            {renderInlineLines(
              lines.map((line) => line.replace(/^\s*>\s?/, '')),
              keyBase
            )}
          </blockquote>
        );
      }

      if (
        lines.length >= 3 &&
        lines[0].trim().startsWith('```') &&
        lines[lines.length - 1].trim().startsWith('```')
      ) {
        return (
          <pre
            key={keyBase}
            className="bg-slate-900 dark:bg-slate-800 text-slate-100 p-4 overflow-x-auto text-[13px] font-mono leading-relaxed"
          >
            <code>{lines.slice(1, -1).join('\n')}</code>
          </pre>
        );
      }

      return (
        <p key={keyBase} className={PARAGRAPH_CLASSES}>
          {renderInlineLines(lines, keyBase)}
        </p>
      );
    });
};
