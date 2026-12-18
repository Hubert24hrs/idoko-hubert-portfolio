import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Reveal from '@/components/site/Reveal';
import RichText from '@/components/site/RichText';
import SectionHeader from '@/components/site/SectionHeader';
import { getProjects, getSettings } from '@/lib/data-service';
import { capabilities, pageMetadata, site, workProcess } from '@/lib/site';
import styles from './about.module.css';

export const metadata: Metadata = pageMetadata({
    title: 'About',
    description: `${site.name} is an AI & ML engineer, full-stack developer and founder of Faberon Group Technologies, with ${site.yearsExperience} of experience.`,
    path: '/about',
});

export default async function AboutPage() {
    const [settings, projects] = await Promise.all([getSettings(), getProjects(true)]);
    const faberonApps = projects.filter((p) => p.company).map((p) => p.title);
    const clientWork = projects.filter((p) => !p.company && p.slug !== 'idoko-hubert-portfolio').map((p) => p.title);

    const experience = [
        {
            role: site.company.role,
            org: site.company.name,
            href: site.company.url,
            body: `I founded Faberon Group, a software company in ${site.location} that builds custom SaaS, AI agents and mobile apps. I lead product and engineering across our own apps: ${faberonApps.join(', ')}.`,
        },
        {
            role: 'Independent engineer',
            org: 'AI, data, web and mobile',
            body: `Alongside Faberon, I design and deliver production systems for businesses and organisations${
                clientWork.length ? `, including ${clientWork.join(' and ')}` : ''
            }: machine learning, data pipelines, web platforms and the cloud they run on.`,
        },
    ];

    return (
        <>
            <Header />
            <main id="main-content">
                <section className={`container ${styles.intro}`}>
                    <div className={styles.introText}>
                        <p className="eyebrow">About</p>
                        <h1 className={styles.title}>Engineer, founder and builder of things that ship.</h1>
                        <p className={styles.location}>
                            <MapPin aria-hidden="true" /> {site.location} · working with teams worldwide
                        </p>
                        <RichText text={settings.aboutContent || site.summary} className={styles.bio} />
                        <div className={styles.actions}>
                            <Link href="/contact" className="btn btn-primary">
                                Work with me <ArrowRight aria-hidden="true" />
                            </Link>
                            <Link href="/projects" className="btn btn-secondary">
                                See my work
                            </Link>
                        </div>
                    </div>
                    <div className={styles.photo}>
                        <Image
                            src="/images/profile.jpg"
                            alt={`Portrait of ${site.name}`}
                            fill
                            priority
                            sizes="(min-width: 900px) 360px, 80vw"
                        />
                    </div>
                </section>

                <section className="section" aria-labelledby="experience-title">
                    <div className="container">
                        <SectionHeader
                            eyebrow="Experience"
                            title={
                                <span id="experience-title">
                                    {site.yearsExperience.charAt(0).toUpperCase() + site.yearsExperience.slice(1)} of building
                                </span>
                            }
                            description="Machine learning, data engineering, web platforms and mobile apps, from the first idea to production."
                        />
                        <ol className={styles.timeline}>
                            {experience.map((item, i) => (
                                <Reveal as="li" key={item.role} delay={i * 80} className={styles.entry}>
                                    <div className={styles.entryHead}>
                                        <h3>{item.role}</h3>
                                        {item.href ? (
                                            <a href={item.href} target="_blank" rel="noopener noreferrer" className={styles.org}>
                                                {item.org} <ArrowUpRight aria-hidden="true" />
                                            </a>
                                        ) : (
                                            <p className={styles.org}>{item.org}</p>
                                        )}
                                    </div>
                                    <p>{item.body}</p>
                                </Reveal>
                            ))}
                        </ol>
                    </div>
                </section>

                <section className={`section ${styles.skillsSection}`} aria-labelledby="skills-title">
                    <div className="container">
                        <SectionHeader eyebrow="Skills" title={<span id="skills-title">What I work with</span>} />
                        <div className={styles.skills}>
                            {capabilities.map((c) => (
                                <div key={c.key} className={styles.skillGroup}>
                                    <h3>{c.title}</h3>
                                    <ul>
                                        {c.skills.map((s) => (
                                            <li key={s} className="tag">
                                                {s}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="section" aria-labelledby="approach-title">
                    <div className="container">
                        <SectionHeader eyebrow="Approach" title={<span id="approach-title">How a project runs</span>} />
                        <ol className={styles.steps}>
                            {workProcess.map((step, i) => (
                                <li key={step.title} className={styles.step}>
                                    <span>{String(i + 1).padStart(2, '0')}</span>
                                    <h3>{step.title}</h3>
                                    <p>{step.body}</p>
                                </li>
                            ))}
                        </ol>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
