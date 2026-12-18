import { Fragment, type ReactNode } from 'react';

/** Renders **bold** spans inside a line of text. */
function inline(text: string): ReactNode[] {
    return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
        part.startsWith('**') && part.endsWith('**') ? <strong key={i}>{part.slice(2, -2)}</strong> : <Fragment key={i}>{part}</Fragment>
    );
}

/**
 * Tiny renderer for the plain-text format used in project descriptions:
 * blank-line separated paragraphs, "* " bullet lines and **bold**. No HTML is injected.
 */
export default function RichText({ text, className }: { text: string; className?: string }) {
    const blocks: ReactNode[] = [];
    let bullets: string[] = [];

    const flush = () => {
        if (bullets.length) {
            blocks.push(
                <ul key={`ul-${blocks.length}`}>
                    {bullets.map((b, i) => (
                        <li key={i}>{inline(b)}</li>
                    ))}
                </ul>
            );
            bullets = [];
        }
    };

    for (const raw of text.split('\n')) {
        const line = raw.trim();
        if (/^[*-]\s+/.test(line)) {
            bullets.push(line.replace(/^[*-]\s+/, ''));
            continue;
        }
        flush();
        if (line) blocks.push(<p key={`p-${blocks.length}`}>{inline(line)}</p>);
    }
    flush();

    return <div className={className}>{blocks}</div>;
}
