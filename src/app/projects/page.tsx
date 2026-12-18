import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProjectCard from '@/components/site/ProjectCard';
import SectionHeader from '@/components/site/SectionHeader';
import StackShelf from '@/components/site/StackShelf';
import { getProjects, groupProjectsByStack } from '@/lib/data-service';
import { pageMetadata } from '@/lib/site';
import styles from './projects.module.css';

export const metadata: Metadata = pageMetadata({
    title: 'Work',
    description:
        'Projects by Idoko Hubert sorted by tech stack: Flutter, React Native, Next.js and classic web, including the apps he built as founder of Faberon Group Technologies.',
    path: '/projects',
});

export default async function ProjectsPage() {
    const projects = await getProjects(true);
    const groups = groupProjectsByStack(projects);

    return (
        <>
            <Header />
            <main id="main-content" className={`container ${styles.main}`}>
                <SectionHeader
                    as="h1"
                    eyebrow="Work"
                    title="Everything I've built, sorted by tech stack"
                    description="Open a folder to fan out its projects, or scroll down for the full list. Every card opens a case study."
                />

                <nav aria-label="Jump to a stack" className={styles.jump}>
                    {groups.map(({ stack, projects: items }) => (
                        <a key={stack.id} href={`#${stack.id}`} className={styles.chip}>
                            <span className={styles.swatch} style={{ background: stack.accent }} aria-hidden="true" />
                            {stack.label}
                            <span className={styles.count}>{items.length}</span>
                        </a>
                    ))}
                </nav>

                <StackShelf projects={projects} headingLevel="h2" />

                <div className={styles.list}>
                    {groups.map(({ stack, projects: items }) => (
                        <section key={stack.id} id={stack.id} className={styles.group} aria-labelledby={`${stack.id}-title`}>
                            <div className={styles.groupHead}>
                                <span className={styles.swatch} style={{ background: stack.accent }} aria-hidden="true" />
                                <h2 id={`${stack.id}-title`}>{stack.label}</h2>
                                <span className={styles.count}>
                                    {items.length} {items.length === 1 ? 'project' : 'projects'}
                                </span>
                            </div>
                            <p className={styles.groupDescription}>{stack.description}</p>
                            <ul className={styles.grid}>
                                {items.map((p) => (
                                    <li key={p.id}>
                                        <ProjectCard project={p} />
                                    </li>
                                ))}
                            </ul>
                        </section>
                    ))}
                </div>
            </main>
            <Footer />
        </>
    );
}
