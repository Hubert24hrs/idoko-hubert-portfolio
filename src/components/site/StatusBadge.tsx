import type { ProjectStatus } from '@/lib/data-service';
import styles from './StatusBadge.module.css';

const labels: Record<ProjectStatus, string> = {
    live: 'Live',
    'coming-soon': 'Coming soon',
    'in-development': 'In development',
};

export default function StatusBadge({ status }: { status?: ProjectStatus }) {
    if (!status) return null;
    return (
        <span className={`${styles.badge} ${styles[status.replace('-', '_')] ?? ''}`}>
            <span className={styles.dot} aria-hidden="true" />
            {labels[status]}
        </span>
    );
}
