import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Building2, Check, Database, Github, Linkedin, MapPin, Rocket, Smartphone, Sparkles } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Certifications from '@/components/Certifications';
import Testimonials from '@/components/Testimonials';
import AreaFolders from '@/components/site/AreaFolders';
import Reveal from '@/components/site/Reveal';
import SectionHeader from '@/components/site/SectionHeader';
import SkillsGrid from '@/components/site/SkillsGrid';
import { getCertifications, getProjects, getTestimonials, groupProjectsByArea } from '@/lib/data-service';
import { reasons, services, site, stats, workProcess } from '@/lib/site';
import styles from './page.module.css';

export const metadata = { openGraph: { url: '/' } };

const serviceIcons = { mvp: Rocket, ai: Sparkles, mobile: Smartphone, data: Database } as const;

export default async function Home() {
  const [projects, certifications, testimonials] = await Promise.all([
    getProjects(true),
    getCertifications(true),
    getTestimonials(true),
  ]);

  // Real proof for the hero: the apps that are live on Google Play
  const onPlay = (url?: string | null) => Boolean(url && url.includes('play.google.com'));
  const playApps = projects.filter((p) => p.iconUrl && p.status === 'live' && (onPlay(p.playStoreUrl) || onPlay(p.liveUrl)));

  return (
    <>
      <Header />
      <main id="main-content">
        {/* Hero */}
        <section className={styles.hero}>
          <div className={styles.heroBackdrop} aria-hidden="true" />
          <div className={`container ${styles.heroInner}`}>
            <div className={`${styles.heroText} animate-fadeInUp`}>
              {site.availableForWork && (
                <p className={styles.available}>
                  <span className={styles.pulse} aria-hidden="true" /> Available for new projects
                </p>
              )}
              <h1 className={styles.heroTitle}>
                I turn ideas into{' '}
                <span className="gradient-text">
                  <span className={styles.nowrap}>AI-powered</span> products
                </span>{' '}
                people use.
              </h1>
              <p className={styles.heroLead}>
                I&apos;m {site.name}, founder of {site.company.shortName} and an engineer for {site.yearsExperience}. I design,
                build and launch web platforms and mobile apps, with machine learning where it earns its place.
              </p>
              <div className={styles.heroActions}>
                <Link href="/contact" className="btn btn-primary btn-lg">
                  Start a project <ArrowRight aria-hidden="true" />
                </Link>
                <Link href="#work" className="btn btn-secondary btn-lg">
                  See my work
                </Link>
              </div>
              <ul className={styles.proof} aria-label="At a glance">
                <li>
                  <Check aria-hidden="true" /> {playApps.length} apps live on Google Play
                </li>
                <li>
                  <Check aria-hidden="true" /> {site.yearsExperienceShort} years shipping software
                </li>
                <li>
                  <Check aria-hidden="true" /> Founder, {site.company.shortName}
                </li>
              </ul>
            </div>

            <div className={`${styles.visual} animate-fadeInUp`} style={{ animationDelay: '120ms' }}>
              <div className={styles.portraitFrame}>
                <Image
                  src="/images/profile.jpg"
                  alt={`Portrait of ${site.name}`}
                  fill
                  priority
                  sizes="(min-width: 900px) 400px, 80vw"
                  className={styles.portraitImage}
                />
                <div className={styles.portraitCaption}>
                  <p className={styles.portraitName}>{site.name}</p>
                  <p className={styles.portraitRole}>
                    <MapPin aria-hidden="true" /> {site.location}
                  </p>
                </div>
              </div>

              {playApps.length > 0 && (
                <div className={styles.appsCard}>
                  <p className={styles.appsLabel}>Live on Google Play</p>
                  <ul className={styles.appsList}>
                    {playApps.map((p) => (
                      <li key={p.id}>
                        <Link href={`/projects/${p.slug}`} title={p.title}>
                          <Image src={p.iconUrl!} alt={p.title} width={44} height={44} />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <a href={site.company.url} target="_blank" rel="noopener noreferrer" className={styles.companyCard}>
                <Building2 aria-hidden="true" />
                <span>
                  <small>Founder of</small>
                  {site.company.shortName}
                </span>
                <ArrowUpRight aria-hidden="true" />
              </a>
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
        <section id="work" className={`section ${styles.anchor}`} aria-labelledby="work-title">
          <div className="container">
            <SectionHeader
              eyebrow="Selected work"
              title={<span id="work-title">Open a folder to see the work inside</span>}
              description={
                <>
                  Websites and mobile apps live in Full-stack. Apps marked Faberon Groups Technologies Limited are products of{' '}
                  <a href={site.company.url} target="_blank" rel="noopener noreferrer" className={styles.inlineLink}>
                    the company I founded
                  </a>
                  ; every card opens a full case study.
                </>
              }
              action={
                <Link href="/projects" className="btn btn-secondary">
                  All case studies <ArrowRight aria-hidden="true" />
                </Link>
              }
            />
            <AreaFolders groups={groupProjectsByArea(projects, { includeEmpty: true })} showSkills={false} />
          </div>
        </section>

        {/* Services */}
        <section className={`section ${styles.tinted}`} aria-labelledby="services-title">
          <div className="container">
            <SectionHeader
              eyebrow="How I can help"
              title={<span id="services-title">Bring me the idea. I&apos;ll ship the product.</span>}
              description="Whether you're starting from a sketch or adding AI to something that already works, here is what I can take off your plate."
            />
            <ul className={styles.services}>
              {services.map((s, i) => {
                const Icon = serviceIcons[s.key];
                return (
                  <Reveal as="li" key={s.key} delay={i * 60} className={styles.service}>
                    <span className={styles.serviceIcon} aria-hidden="true">
                      <Icon />
                    </span>
                    <h3>{s.title}</h3>
                    <p>{s.body}</p>
                    <ul className={styles.servicePoints}>
                      {s.points.map((pt) => (
                        <li key={pt}>
                          <Check aria-hidden="true" /> {pt}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                );
              })}
            </ul>
            <div className={styles.servicesCta}>
              <p>Not sure which one fits? Describe the problem and I&apos;ll suggest the simplest way to solve it.</p>
              <Link href="/contact" className="btn btn-primary">
                Tell me about your project <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* Why me */}
        <section className="section" aria-labelledby="why-title">
          <div className={`container ${styles.why}`}>
            <div className={styles.whyIntro}>
              <p className="eyebrow">Why work with me</p>
              <h2 id="why-title" className={styles.whyTitle}>
                The builder you hire when it has to work in the real world.
              </h2>
              <p className={styles.whyLead}>
                One accountable engineer who understands the model, the code and the business, and who stays until it&apos;s
                live.
              </p>
              <div className={styles.whyLinks}>
                <a href={site.links.github} target="_blank" rel="noopener noreferrer">
                  <Github aria-hidden="true" /> GitHub <ArrowUpRight aria-hidden="true" />
                </a>
                <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer">
                  <Linkedin aria-hidden="true" /> LinkedIn <ArrowUpRight aria-hidden="true" />
                </a>
              </div>
            </div>
            <ol className={styles.reasons}>
              {reasons.map((r, i) => (
                <Reveal as="li" key={r.title} delay={i * 60} className={styles.reason}>
                  <span className={styles.reasonNumber}>{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{r.title}</h3>
                    <p>{r.body}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* Skills */}
        <section className={`section ${styles.tinted}`} aria-labelledby="skills-title">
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
        <section className="section" aria-labelledby="process-title">
          <div className="container">
            <SectionHeader
              eyebrow="How a project runs"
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
