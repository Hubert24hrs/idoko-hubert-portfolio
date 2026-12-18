import { Brain, Cloud, Database, Layers } from 'lucide-react';
import Reveal from '@/components/site/Reveal';
import { capabilities } from '@/lib/site';
import styles from './SkillsGrid.module.css';

const icons = { ai: Brain, data: Database, fullstack: Layers, cloud: Cloud } as const;

/** The four skill groups, each with its full list of skills. */
export default function SkillsGrid({ headingLevel = 'h3' }: { headingLevel?: 'h2' | 'h3' }) {
    const Heading = headingLevel;
    return (
        <ul className={styles.grid}>
            {capabilities.map((c, i) => {
                const Icon = icons[c.key];
                return (
                    <Reveal as="li" key={c.key} delay={i * 60} className={`${styles.group} ${styles[c.key]}`}>
                        <span className={styles.icon} aria-hidden="true">
                            <Icon />
                        </span>
                        <Heading className={styles.title}>{c.title}</Heading>
                        <p className={styles.summary}>{c.summary}</p>
                        <ul className={styles.skills} aria-label={`${c.title} skills`}>
                            {c.skills.map((s) => (
                                <li key={s}>{s}</li>
                            ))}
                        </ul>
                    </Reveal>
                );
            })}
        </ul>
    );
}
