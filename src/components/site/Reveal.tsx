'use client';

import { useEffect, useRef, type ElementType, type ReactNode, type CSSProperties } from 'react';

interface RevealProps {
    children: ReactNode;
    as?: ElementType;
    className?: string;
    delay?: number;
}

/**
 * Fades content in as it scrolls into view. Hidden state only applies once JS has run
 * (html.js), and reduced-motion users see everything immediately (see globals.css).
 */
export default function Reveal({ children, as: Tag = 'div', className = '', delay = 0 }: RevealProps) {
    const ref = useRef<HTMLElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        if (!('IntersectionObserver' in window)) {
            el.classList.add('is-visible');
            return;
        }
        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                }
            },
            { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    const style = delay ? ({ '--reveal-delay': `${delay}ms` } as CSSProperties) : undefined;

    return (
        <Tag ref={ref} className={`reveal ${className}`.trim()} style={style}>
            {children}
        </Tag>
    );
}
