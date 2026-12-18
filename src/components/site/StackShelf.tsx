import type { CSSProperties } from 'react';
import { InteractiveFolderGallery, type GalleryPhoto } from '@/components/ui/interactive-folder-gallery';
import { groupProjectsByStack, type Project } from '@/lib/projects';
import styles from './StackShelf.module.css';

/** Portrait-friendly cover: a phone screenshot beats a wide hero in a tall card. */
function coverFor(p: Project) {
    return p.gallery?.[0]?.src || p.imageUrl;
}

/**
 * One folder per tech stack. Opening a folder fans out its projects; each card links to the case study.
 */
export default function StackShelf({ projects, headingLevel = 'h3' }: { projects: Project[]; headingLevel?: 'h2' | 'h3' }) {
    const groups = groupProjectsByStack(projects);
    const Heading = headingLevel;

    return (
        <ul className={styles.shelf}>
            {groups.map(({ stack, projects: items }) => {
                const photos: GalleryPhoto[] = items.map((p) => ({
                    id: p.id,
                    image: coverFor(p),
                    icon: p.iconUrl,
                    alt: `${p.title} preview`,
                    title: p.title,
                    subtitle: p.company ? 'Faberon Group' : p.isClientWork ? 'Client work' : p.tagline,
                    href: `/projects/${p.slug}`,
                }));
                return (
                    <li key={stack.id} className={styles.cell} style={{ '--stack-accent': stack.accent } as CSSProperties}>
                        <div className={styles.head}>
                            <Heading className={styles.title}>
                                <a href={`/projects#${stack.id}`}>{stack.label}</a>
                            </Heading>
                            <p className={styles.description}>{stack.description}</p>
                        </div>
                        <InteractiveFolderGallery
                            photos={photos}
                            folderName={stack.folderName}
                            caption={`${items.length} ${items.length === 1 ? 'project' : 'projects'} · click to open`}
                            accent={stack.accent}
                        />
                    </li>
                );
            })}
        </ul>
    );
}
