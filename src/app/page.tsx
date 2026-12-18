import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Brain, Cloud, Database, Github, Layers, Linkedin, Smartphone } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Certifications from '@/components/Certifications';
import Testimonials from '@/components/Testimonials';
import ProjectCard from '@/components/site/ProjectCard';
import Reveal from '@/components/site/Reveal';
import SectionHeader from '@/components/site/SectionHeader';
import StatusBadge from '@/components/site/StatusBadge';
import { getCertifications, getProjects, getTestimonials } from '@/lib/data-service';
import { capabilities, site, stats, workProcess } from '@/lib/site';
import styles from './page.module.css';

export const metadata = { openGraph: { url: '/' } };

const capabilityIcons = { ai: Brain, data: Database, fullstack: Layers, mobile: Smartphone, cloud: Cloud } as const;

export default async function Home() {
  const [projects, certifications, testimonials] = await Promise.all([
    getProjects(true),
    getCertifications(true),
    getTestimonials(true),
  ]);

  const featured = projects.filter((p) => p.featured).slice(0, 5);
  const lead = featured.slice(0, 2);
  const rest = featured.slice(2);
  const products = projects.filter((p) => p.company);

  return (
    <>
      <Header />
      <main id="main-content">
        {/* Hero */}
        <section className={styles.hero}>
          <div className={styles.heroGlow} aria-hidden="true" />
          <div className={`container ${styles.heroInner}`}>
            <div className={`${styles.heroText} animate-fadeInUp`}>
              {site.availableForWork && (
                <p className={styles.available}>
                  <span className={styles.pulse} aria-hidden="true" /> Available for new projects
                </p>
              )}
              <h1 className={styles.heroTitle}>
                I build <span className="gradient-text">AI systems</span> and software that ship.
              </h1>
              <p className={styles.heroLead}>{site.summary}</p>
              <div className={styles.heroActions}>
                <Link href="/projects" className="btn btn-primary">
                  See my work <ArrowRight aria-hidden="true" />
                </Link>
                <Link href="/contact" className="btn btn-secondary">
                  Let&apos;s talk
                </Link>
              </div>
              <ul className={styles.heroSocial} aria-label="Profiles">
                <li>
                  <a href={site.links.github} target="_blank" rel="noopener noreferrer">
                    <Github aria-hidden="true" /> GitHub
                  </a>
                </li>
                <li>
                  <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer">
                    <Linkedin aria-hidden="true" /> LinkedIn
                  </a>
                </li>
              </ul>
            </div>

            <div className={`${styles.portrait} animate-fadeInUp`} style={{ animationDelay: '120ms' }}>
              <div className={styles.portraitFrame}>
                <Image
                  src="/images/profile.jpg"
                  alt={`Portrait of ${site.name}`}
                  fill
                  priority
                  sizes="(min-width: 900px) 380px, 70vw"
                  className={styles.portraitImage}
                />
              </div>
              <div className={styles.portraitCard}>
                <p className={styles.portraitName}>{site.name}</p>
                <p className={styles.portraitRole}>
                  {site.company.role}, {site.company.shortName}
                </p>
              </div>
            </div>
          </div>

          <div className="container">
            <dl className={styles.stats}>
              {stats.map((s) => (
                <div key={s.label} className={styles.stat}>
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Selected work */}
        <section className="section" aria-labelledby="work-title">
          <div className="container">
            <SectionHeader
              eyebrow="Selected work"
              title={<span id="work-title">Products and platforms I&apos;ve shipped</span>}
              description="From AI-assisted marketplaces to community platforms, each one built end to end and running in production."
              action={
                <Link href="/projects" className="btn btn-secondary">
                  All {projects.length} projects <ArrowRight aria-hidden="true" />
                </Link>
              }
            />
            <ul className={styles.workLead}>
              {lead.map((p, i) => (
                <Reveal as="li" key={p.id} delay={i * 80}>
                  <ProjectCard project={p} large priority={i === 0} sizes="(min-width: 1200px) 580px, (min-width: 768px) 50vw, 100vw" />
                </Reveal>
              ))}
            </ul>
            {rest.length > 0 && (
              <ul className={styles.workRest}>
                {rest.map((p, i) => (
                  <Reveal as="li" key={p.id} delay={i * 80}>
                    <ProjectCard project={p} />
                  </Reveal>
                ))}
              </ul>
            )}
          </div>
        </section>

        {/* Faberon products */}
        {products.length > 0 && (
          <section className={`section ${styles.products}`} aria-labelledby="products-title">
            <div className="container">
              <SectionHeader
                eyebrow={site.company.name}
                title={<span id="products-title">Apps I&apos;ve built as founder of Faberon Group</span>}
                description="Faberon Group is the software company I founded in Lagos. These are our own products, designed, built and published by the team."
                action={
                  <a href={site.company.url} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                    faberongroups.com <ArrowUpRight aria-hidden="true" />
                  </a>
                }
              />
              <ul className={styles.productList}>
                {products.map((p, i) => (
                  <Reveal as="li" key={p.id} delay={i * 60} className={styles.product}>
                    {p.iconUrl && (
                      <Image src={p.iconUrl} alt="" width={56} height={56} className={styles.productIcon} />
                    )}
                    <div className={styles.productText}>
                      <h3>
                        <Link href={`/projects/${p.slug}`} className={styles.productLink}>
                          {p.title}
                        </Link>
                      </h3>
                      <p>{p.tagline}</p>
                    </div>
                    <StatusBadge status={p.status} />
                  </Reveal>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* Capabilities */}
        <section className="section" aria-labelledby="capabilities-title">
          <div className="container">
            <SectionHeader
              eyebrow="What I do"
              title={<span id="capabilities-title">One engineer across the whole stack</span>}
              description={`${site.yearsExperience.charAt(0).toUpperCase()}${site.yearsExperience.slice(1)} of work across AI, data, web, mobile and the cloud underneath them.`}
            />
            <ul className={styles.bento}>
              {capabilities.map((c, i) => {
                const Icon = capabilityIcons[c.key];
                return (
                  <Reveal as="li" key={c.key} delay={i * 60} className={styles.capability}>
                    <span className={styles.capabilityIcon} aria-hidden="true">
                      <Icon />
                    </span>
                    <h3>{c.title}</h3>
                    <p>{c.summary}</p>
                    <ul className={styles.skillList} aria-label={`${c.title} skills`}>
                      {c.skills.map((s) => (
                        <li key={s} className="tag">
                          {s}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </section>

        {/* Process */}
        <section className={`section ${styles.processSection}`} aria-labelledby="process-title">
          <div className="container">
            <SectionHeader
              eyebrow="How I work"
              title={<span id="process-title">From first call to production</span>}
              action={
                <Link href="/about" className="btn btn-secondary">
                  More about me <ArrowRight aria-hidden="true" />
                </Link>
              }
            />
            <ol className={styles.process}>
              {workProcess.map((step, i) => (
                <Reveal as="li" key={step.title} delay={i * 80} className={styles.step}>
                  <span className={styles.stepNumber}>{String(i + 1).padStart(2, '0')}</span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {certifications.length > 0 && <Certifications data={certifications} />}
        {/* Contact details are private, so keep them out of the page payload */}
        {testimonials.length > 0 && <Testimonials data={testimonials.map((t) => ({ ...t, contact: undefined }))} />}
      </main>
      <Footer />
    </>
  );
}
