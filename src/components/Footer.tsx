import Link from 'next/link';
import { ArrowUpRight, Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { navItems, site } from '@/lib/site';
import styles from './Footer.module.css';

const socialLinks = [
    { name: 'GitHub', href: site.links.github, icon: Github },
    { name: 'LinkedIn', href: site.links.linkedin, icon: Linkedin },
    { name: 'Email', href: `mailto:${site.email}`, icon: Mail },
    { name: 'WhatsApp', href: site.whatsapp.url, icon: MessageCircle },
];

export default function Footer({ showCta = true }: { showCta?: boolean }) {
    const year = new Date().getFullYear();

    return (
        <footer className={styles.footer}>
            <div className="container">
                {showCta && (
                    <div className={styles.cta}>
                        <div className={styles.ctaGlow} aria-hidden="true" />
                        <div>
                            <p className="eyebrow">Have a project in mind?</p>
                            <h2 className={styles.ctaTitle}>Let&apos;s build something people love to use.</h2>
                            <p className={styles.ctaLead}>
                                Tell me where you are and where you want to be. I&apos;ll reply with how I&apos;d approach it.
                            </p>
                        </div>
                        <div className={styles.ctaActions}>
                            <Link href="/contact" className="btn btn-primary btn-lg">
                                Start a project <ArrowUpRight aria-hidden="true" />
                            </Link>
                            <a
                                href={site.whatsapp.url}
                                className={`btn btn-lg ${styles.whatsappBtn}`}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <MessageCircle aria-hidden="true" /> Chat on WhatsApp
                            </a>
                            <a href={`mailto:${site.email}`} className="btn btn-secondary btn-lg" title={site.email}>
                                <Mail aria-hidden="true" /> Email me
                            </a>
                        </div>
                    </div>
                )}

                <div className={styles.grid}>
                    <div className={styles.brand}>
                        <p className={styles.name}>{site.name}</p>
                        <p className={styles.tagline}>
                            {site.role}. Founder of{' '}
                            <a href={site.company.url} target="_blank" rel="noopener noreferrer">
                                {site.company.shortName}
                            </a>
                            , based in {site.location}.
                        </p>
                    </div>

                    <nav aria-label="Footer" className={styles.column}>
                        <p className={styles.heading}>Site</p>
                        <ul>
                            {[{ label: 'Home', href: '/' }, ...navItems].map((item) => (
                                <li key={item.href}>
                                    <Link href={item.href} className={styles.link}>
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div className={styles.column}>
                        <p className={styles.heading}>Elsewhere</p>
                        <ul>
                            {socialLinks.map(({ name, href, icon: Icon }) => (
                                <li key={name}>
                                    <a
                                        href={href}
                                        className={styles.link}
                                        {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                    >
                                        <Icon aria-hidden="true" /> {name}
                                    </a>
                                </li>
                            ))}
                            <li>
                                <a href={site.company.url} className={styles.link} target="_blank" rel="noopener noreferrer">
                                    <ArrowUpRight aria-hidden="true" /> Faberon Groups Technologies Limited
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className={styles.bottom}>
                    <p>
                        © {year} {site.name}. All rights reserved.
                    </p>
                    <Link href="/privacy" className={styles.link}>
                        Privacy
                    </Link>
                </div>
            </div>
            <a
                href={site.whatsapp.url}
                className={styles.whatsappFloat}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Chat with ${site.name} on WhatsApp`}
            >
                <MessageCircle aria-hidden="true" />
                <span className={styles.whatsappLabel}>WhatsApp</span>
            </a>
        </footer>
    );
}
