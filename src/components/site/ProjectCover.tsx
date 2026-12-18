import Image from 'next/image';
import type { Project } from '@/lib/data-service';
import styles from './ProjectCover.module.css';

interface ProjectCoverProps {
    project: Pick<Project, 'title' | 'imageUrl' | 'imageAlt' | 'iconUrl'>;
    sizes: string;
    priority?: boolean;
    className?: string;
}

/**
 * Shows the project's screenshot when there is one; otherwise a designed cover built from
 * the app icon, so projects without screenshots still look intentional.
 */
export default function ProjectCover({ project, sizes, priority = false, className = '' }: ProjectCoverProps) {
    if (project.imageUrl) {
        return (
            <div className={`${styles.cover} ${className}`}>
                <Image
                    src={project.imageUrl}
                    alt={project.imageAlt || `${project.title} screenshot`}
                    fill
                    sizes={sizes}
                    priority={priority}
                    className={styles.image}
                />
            </div>
        );
    }

    return (
        <div className={`${styles.cover} ${styles.generated} ${className}`}>
            <div className={styles.grid} aria-hidden="true" />
            {project.iconUrl ? (
                <Image
                    src={project.iconUrl}
                    alt={`${project.title} app icon`}
                    width={112}
                    height={112}
                    priority={priority}
                    className={styles.icon}
                />
            ) : (
                <span className={styles.initials} aria-hidden="true">
                    {project.title.slice(0, 2)}
                </span>
            )}
        </div>
    );
}
