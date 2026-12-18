import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/lib/data-service';
import ProjectCover from './ProjectCover';
import StatusBadge from './StatusBadge';
import styles from './ProjectCard.module.css';

interface ProjectCardProps {
    project: Project;
    sizes?: string;
    priority?: boolean;
    large?: boolean;
}

export default function ProjectCard({
    project,
    sizes = '(min-width: 1200px) 380px, (min-width: 768px) 50vw, 100vw',
    priority = false,
    large = false,
}: ProjectCardProps) {
    const tech = project.technologies.slice(0, large ? 5 : 4);

    return (
        <article className={`${styles.card} ${large ? styles.large : ''}`}>
            <ProjectCover project={project} sizes={sizes} priority={priority} className={styles.cover} />
            <div className={styles.body}>
                <div className={styles.meta}>
                    <span>{project.categoryLabel}</span>
                    {project.company && <span>{project.company}</span>}
                    {project.isClientWork && <span>Client work</span>}
                    <StatusBadge status={project.status} />
                </div>
                <h3 className={styles.title}>
                    <Link href={`/projects/${project.slug}`} className={styles.link}>
                        {project.title}
                    </Link>
                </h3>
                <p className={styles.description}>{project.description}</p>
                {tech.length > 0 && (
                    <ul className={styles.tech} aria-label="Built with">
                        {tech.map((t) => (
                            <li key={t} className="tag">
                                {t}
                            </li>
                        ))}
                    </ul>
                )}
                <span className={styles.more} aria-hidden="true">
                    Read case study <ArrowUpRight />
                </span>
            </div>
        </article>
    );
}
