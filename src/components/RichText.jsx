import { Fragment } from 'react';

/**
 * Inline styling for text typed in the CMS: **gold**, *pink*, and the rupee sign,
 * which the stylesheet sets in the body font (.rupee).
 */
export default function RichText({ text = '' }) {
  return text
    .split(/(\*\*[^*]+\*\*|\*[^*]+\*|₹)/)
    .filter(Boolean)
    .map((part, i) => {
      if (part === '₹') {
        return (
          <span key={i} className="rupee">
            ₹
          </span>
        );
      }
      if (part.startsWith('**') && part.length > 4) {
        return (
          <span key={i} className="gold">
            {part.slice(2, -2)}
          </span>
        );
      }
      if (part.startsWith('*') && part.length > 2) return <em key={i}>{part.slice(1, -1)}</em>;
      return part;
    });
}

/** Text with line breaks: each line the editor typed starts on a new line. */
export function Lines({ text = '' }) {
  return text.split('\n').map((line, i) => (
    <Fragment key={i}>
      {i > 0 && <br />}
      {line}
    </Fragment>
  ));
}
