import type { ReactNode } from 'react';
import styles from './SectionHeader.module.css';

interface SectionHeaderProps {
    eyebrow: string;
    title: ReactNode;
    description?: ReactNode;
    action?: ReactNode;
    as?: 'h1' | 'h2';
}

export default function SectionHeader({ eyebrow, title, description, action, as: Heading = 'h2' }: SectionHeaderProps) {
    return (
        <div className={styles.header}>
            <div className={styles.text}>
                <p className="eyebrow">{eyebrow}</p>
                <Heading className={Heading === 'h1' ? styles.pageTitle : styles.title}>{title}</Heading>
                {description && <p className={styles.description}>{description}</p>}
            </div>
            {action && <div className={styles.action}>{action}</div>}
        </div>
    );
}
