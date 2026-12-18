import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AreaFolders from '@/components/site/AreaFolders';
import ProjectCard from '@/components/site/ProjectCard';
import SectionHeader from '@/components/site/SectionHeader';
import { getProjects, groupProjectsByArea } from '@/lib/data-service';
import { pageMetadata } from '@/lib/site';
import styles from './projects.module.css';

export const metadata: Metadata = pageMetadata({
    title: 'Work',
    description:
        'Projects by Idoko Hubert in AI and machine learning and full-stack development: websites and mobile apps, including the apps he built as founder of Faberon Groups Technologies Limited.',
    path: '/projects',
});

export default async function ProjectsPage() {
    const projects = await getProjects(true);
    const groups = groupProjectsByArea(projects);

    return (
        <>
            <Header />
            <main id="main-content" className={`container ${styles.main}`}>
                <SectionHeader
                    as="h1"
                    eyebrow="Work"
                    title="Everything I've built, filed by area"
                    description="Open a folder to see every project inside it. Websites and mobile apps both live in Full-stack; each card opens a case study."
                />

                <AreaFolders groups={groups} headingLevel="h2" />

                <div className={styles.list}>
                    {groups.map(({ area, projects: items }) => (
                        <section key={area.id} id={area.id} className={styles.group} aria-labelledby={`${area.id}-title`}>
                            <div className={styles.groupHead}>
                                <h2 id={`${area.id}-title`}>{area.label}</h2>
                                <span className={styles.count}>
                                    {items.length} {items.length === 1 ? 'project' : 'projects'}
                                </span>
                            </div>
                            <p className={styles.groupDescription}>{area.description}</p>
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
