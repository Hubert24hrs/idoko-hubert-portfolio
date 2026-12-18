import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Github, Linkedin } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Certifications from '@/components/Certifications';
import Testimonials from '@/components/Testimonials';
import Reveal from '@/components/site/Reveal';
import SectionHeader from '@/components/site/SectionHeader';
import SkillsGrid from '@/components/site/SkillsGrid';
import AreaFolders from '@/components/site/AreaFolders';
import { getCertifications, getProjects, getTestimonials, groupProjectsByArea } from '@/lib/data-service';
import { site, stats, workProcess } from '@/lib/site';
import styles from './page.module.css';

export const metadata = { openGraph: { url: '/' } };

export default async function Home() {
  const [projects, certifications, testimonials] = await Promise.all([
    getProjects(true),
    getCertifications(true),
    getTestimonials(true),
  ]);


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

        {/* Work, filed by area */}
        <section className="section" aria-labelledby="work-title">
          <div className="container">
            <SectionHeader
              eyebrow="What I do"
              title={<span id="work-title">Open a folder to see the work inside</span>}
              description={
                <>
                  {site.yearsExperience.charAt(0).toUpperCase()}
                  {site.yearsExperience.slice(1)} across AI, data, web, mobile and the cloud underneath them. Apps marked
                  Faberon Group are products of{' '}
                  <a href={site.company.url} target="_blank" rel="noopener noreferrer" className={styles.inlineLink}>
                    the company I founded
                  </a>
                  .
                </>
              }
              action={
                <Link href="/projects" className="btn btn-secondary">
                  All {projects.length} projects <ArrowRight aria-hidden="true" />
                </Link>
              }
            />
            <AreaFolders groups={groupProjectsByArea(projects, { includeEmpty: true })} />
          </div>
        </section>

        {/* Skills */}
        <section className={`section ${styles.skillsSection}`} aria-labelledby="skills-title">
          <div className="container">
            <SectionHeader
              eyebrow="Skills & expertise"
              title={<span id="skills-title">A toolkit across AI, data, product and cloud</span>}
              description="Everything needed to take an idea from a model or a sketch to software people use every day."
            />
            <SkillsGrid />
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
