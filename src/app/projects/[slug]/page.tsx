import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, Play } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProjectCover from '@/components/site/ProjectCover';
import Reveal from '@/components/site/Reveal';
import RichText from '@/components/site/RichText';
import StatusBadge from '@/components/site/StatusBadge';
import { AREAS, getProjectAreas, getProjectBySlug, getProjects } from '@/lib/data-service';
import { SITE_URL, pageMetadata, site } from '@/lib/site';
import styles from './case-study.module.css';

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
    const projects = await getProjects(true);
    return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const project = await getProjectBySlug(slug);
    if (!project || !project.published) return { title: 'Project not found' };

    return pageMetadata({ title: project.title, description: project.description, path: `/projects/${project.slug}` });
}

const isPlayStore = (url?: string | null) => !!url && url.includes('play.google.com');

export default async function CaseStudyPage({ params }: Props) {
    const { slug } = await params;
    const [project, all] = await Promise.all([getProjectBySlug(slug), getProjects(true)]);
    if (!project || !project.published) notFound();

    const index = all.findIndex((p) => p.slug === project.slug);
    const next = all.length > 1 ? all[(index + 1) % all.length] : null;

    const areas = AREAS.filter((a) => getProjectAreas(project).includes(a.id));

    const playUrl = project.playStoreUrl || (isPlayStore(project.liveUrl) ? project.liveUrl : null);
    const webUrl = project.liveUrl && !isPlayStore(project.liveUrl) ? project.liveUrl : null;

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': playUrl ? 'SoftwareApplication' : 'CreativeWork',
        name: project.title,
        description: project.description,
        url: `${SITE_URL}/projects/${project.slug}`,
        ...(playUrl ? { operatingSystem: 'Android', applicationCategory: 'MobileApplication', installUrl: playUrl } : {}),
        ...(project.imageUrl ? { image: new URL(project.imageUrl, SITE_URL).toString() } : {}),
        author: { '@id': `${SITE_URL}/#person` },
        ...(project.company ? { publisher: { '@type': 'Organization', name: project.company, url: site.company.url } } : {}),
        keywords: project.technologies.join(', '),
    };

    return (
        <>
            <Header />
            <main id="main-content">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

                <header className={`container ${styles.intro}`}>
                    <Link href="/projects" className={styles.back}>
                        <ArrowLeft aria-hidden="true" /> All work
                    </Link>
                    <div className={styles.meta}>
                        <span>{project.categoryLabel}</span>
                        {project.isClientWork && <span>Client work</span>}
                        <StatusBadge status={project.status} />
                    </div>
                    <div className={styles.titleRow}>
                        {project.iconUrl && (
                            <Image src={project.iconUrl} alt="" width={72} height={72} className={styles.icon} priority />
                        )}
                        <h1 className={styles.title}>{project.title}</h1>
                    </div>
                    {project.tagline && <p className={styles.tagline}>{project.tagline}.</p>}
                    <p className={styles.lead}>{project.description}</p>

                    <div className={styles.actions}>
                        {webUrl && (
                            <a href={webUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                                {project.liveLabel && !isPlayStore(project.liveUrl) ? project.liveLabel : 'Visit the site'}{' '}
                                <ArrowUpRight aria-hidden="true" />
                            </a>
                        )}
                        {playUrl && (
                            <a
                                href={playUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`btn ${webUrl ? 'btn-secondary' : 'btn-primary'}`}
                            >
                                <Play aria-hidden="true" /> Get it on Google Play
                            </a>
                        )}
                        {project.githubUrl && (
                            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                                <Github aria-hidden="true" /> View code
                            </a>
                        )}
                        {project.status === 'coming-soon' && !playUrl && !webUrl && (
                            <span className={styles.soon}>Launching soon on Google Play</span>
                        )}
                    </div>
                </header>

                <div className="container">
                    <ProjectCover
                        project={project}
                        priority
                        sizes="(min-width: 1200px) 1136px, 100vw"
                        className={styles.cover}
                    />
                </div>

                {project.highlights && project.highlights.length > 0 && (
                    <div className="container">
                        <dl className={styles.highlights}>
                            {project.highlights.map((h) => (
                                <div key={h.label} className={styles.highlight}>
                                    <dt>{h.label}</dt>
                                    <dd>{h.value}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                )}

                <div className={`container ${styles.layout}`}>
                    <article className={styles.content}>
                        {project.challenge && (
                            <Reveal as="section" className={styles.block}>
                                <h2>The challenge</h2>
                                <p>{project.challenge}</p>
                            </Reveal>
                        )}
                        {project.solution && (
                            <Reveal as="section" className={styles.block}>
                                <h2>{project.challenge ? 'What I built' : 'Overview'}</h2>
                                <p>{project.solution}</p>
                            </Reveal>
                        )}
                        {project.longDescription && (
                            <Reveal as="section" className={styles.block}>
                                <h2>Overview</h2>
                                <RichText text={project.longDescription} className={styles.prose} />
                            </Reveal>
                        )}
                        {project.features && project.features.length > 0 && (
                            <Reveal as="section" className={styles.block}>
                                <h2>Key features</h2>
                                <ul className={styles.features}>
                                    {project.features.map((f) => (
                                        <li key={f.title} className={styles.feature}>
                                            <h3>{f.title}</h3>
                                            <p>{f.description}</p>
                                        </li>
                                    ))}
                                </ul>
                            </Reveal>
                        )}
                    </article>

                    <aside className={styles.sidebar} aria-label="Project details">
                        <dl className={styles.facts}>
                            {project.role && (
                                <div>
                                    <dt>Role</dt>
                                    <dd>{project.role}</dd>
                                </div>
                            )}
                            {project.company && (
                                <div>
                                    <dt>Company</dt>
                                    <dd>
                                        <a href={site.company.url} target="_blank" rel="noopener noreferrer">
                                            {project.company}
                                        </a>
                                    </dd>
                                </div>
                            )}
                            {areas.length > 0 && (
                                <div>
                                    <dt>Area</dt>
                                    <dd>
                                        {areas.map((a, i) => (
                                            <span key={a.id}>
                                                {i > 0 && ', '}
                                                <Link href={`/projects#${a.id}`}>{a.label}</Link>
                                            </span>
                                        ))}
                                    </dd>
                                </div>
                            )}
                            {project.technologies.length > 0 && (
                                <div>
                                    <dt>Built with</dt>
                                    <dd>
                                        <ul className={styles.stack}>
                                            {project.technologies.map((t) => (
                                                <li key={t} className="tag">
                                                    {t}
                                                </li>
                                            ))}
                                        </ul>
                                    </dd>
                                </div>
                            )}
                            {project.caseStudyUrl && (
                                <div>
                                    <dt>More</dt>
                                    <dd>
                                        <a href={project.caseStudyUrl} target="_blank" rel="noopener noreferrer">
                                            Full case study on faberongroups.com <ArrowUpRight aria-hidden="true" />
                                        </a>
                                    </dd>
                                </div>
                            )}
                        </dl>
                    </aside>
                </div>

                {project.gallery && project.gallery.length > 0 && (
                    <section className={styles.gallerySection} aria-labelledby="gallery-title">
                        <div className="container">
                            <h2 id="gallery-title" className={styles.galleryTitle}>
                                Screens
                            </h2>
                        </div>
                        <ul className={styles.gallery}>
                            {project.gallery.map((img) => (
                                <li key={img.src} className={styles.shot}>
                                    <Image src={img.src} alt={img.alt} width={300} height={650} sizes="260px" />
                                </li>
                            ))}
                        </ul>
                    </section>
                )}

                <section className="container" aria-labelledby="case-cta-title">
                    <div className={styles.cta}>
                        <div>
                            <p className="eyebrow">Want something like this?</p>
                            <h2 id="case-cta-title" className={styles.ctaTitle}>
                                Let&apos;s talk about what you&apos;re building.
                            </h2>
                        </div>
                        <Link href="/contact" className="btn btn-primary btn-lg">
                            Start a project <ArrowRight aria-hidden="true" />
                        </Link>
                    </div>
                </section>

                {next && next.slug !== project.slug && (
                    <nav className="container" aria-label="Next project">
                        <Link href={`/projects/${next.slug}`} className={styles.next}>
                            <span className="eyebrow">Next project</span>
                            <span className={styles.nextTitle}>
                                {next.title} <ArrowRight aria-hidden="true" />
                            </span>
                        </Link>
                    </nav>
                )}
            </main>
            <Footer />
        </>
    );
}
