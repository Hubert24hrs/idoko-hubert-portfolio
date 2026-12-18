import type { Metadata } from 'next';
import { Suspense } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProjectsExplorer from '@/components/site/ProjectsExplorer';
import ProjectCard from '@/components/site/ProjectCard';
import SectionHeader from '@/components/site/SectionHeader';
import { getProjects } from '@/lib/data-service';
import { pageMetadata } from '@/lib/site';
import styles from './projects.module.css';

export const metadata: Metadata = pageMetadata({
    title: 'Work',
    description:
        'Case studies of AI, mobile, web and data projects by Idoko Hubert, including the apps he built as founder of Faberon Group Technologies.',
    path: '/projects',
});

export default async function ProjectsPage() {
    const projects = await getProjects(true);

    return (
        <>
            <Header />
            <main id="main-content" className={`container ${styles.main}`}>
                <SectionHeader
                    as="h1"
                    eyebrow="Work"
                    title="Things I've designed, built and shipped"
                    description="Apps I built at Faberon Group, client platforms and open-source work. Filter by area or search by technology."
                />
                {/* Without JS (or before hydration) the full list still renders */}
                <Suspense
                    fallback={
                        <ul className={styles.fallback}>
                            {projects.map((p) => (
                                <li key={p.id}>
                                    <ProjectCard project={p} />
                                </li>
                            ))}
                        </ul>
                    }
                >
                    <ProjectsExplorer projects={projects} />
                </Suspense>
            </main>
            <Footer />
        </>
    );
}
