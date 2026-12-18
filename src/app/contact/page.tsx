import type { Metadata } from 'next';
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactForm from '@/components/site/ContactForm';
import { pageMetadata, site } from '@/lib/site';
import styles from './contact.module.css';

export const metadata: Metadata = pageMetadata({
    title: 'Contact',
    description: `Get in touch with ${site.name} about AI, data, web or mobile projects.`,
    path: '/contact',
});

const channels = [
    { label: 'Email', value: site.email, href: `mailto:${site.email}`, icon: Mail },
    { label: 'Phone', value: site.phone, href: `tel:${site.phone}`, icon: Phone },
    { label: 'LinkedIn', value: 'Idoko Hubert', href: site.links.linkedin, icon: Linkedin },
    { label: 'GitHub', value: 'Hubert24hrs', href: site.links.github, icon: Github },
];

// Messages are stored in the database; without one, point people straight to email
const formEnabled = Boolean(process.env.DATABASE_URL);

export default function ContactPage() {
    return (
        <>
            <Header />
            <main id="main-content" className={`container ${styles.main}`}>
                <div className={styles.intro}>
                    <p className="eyebrow">Contact</p>
                    <h1 className={styles.title}>Let&apos;s talk about your project.</h1>
                    <p className={styles.lead}>
                        Tell me what you&apos;re building. Whether it&apos;s an AI feature, a data platform, a web product or a
                        mobile app, I&apos;ll tell you honestly how I can help.
                    </p>
                    {site.availableForWork && (
                        <p className={styles.available}>
                            <span aria-hidden="true" /> Available for new projects
                        </p>
                    )}
                    <ul className={styles.channels}>
                        {channels.map(({ label, value, href, icon: Icon }) => (
                            <li key={label}>
                                <a
                                    href={href}
                                    className={styles.channel}
                                    {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                >
                                    <span className={styles.channelIcon} aria-hidden="true">
                                        <Icon />
                                    </span>
                                    <span>
                                        <span className={styles.channelLabel}>{label}</span>
                                        <span className={styles.channelValue}>{value}</span>
                                    </span>
                                </a>
                            </li>
                        ))}
                        <li className={styles.channel}>
                            <span className={styles.channelIcon} aria-hidden="true">
                                <MapPin />
                            </span>
                            <span>
                                <span className={styles.channelLabel}>Based in</span>
                                <span className={styles.channelValue}>{site.location}</span>
                            </span>
                        </li>
                    </ul>
                </div>
                {formEnabled ? (
                    <ContactForm email={site.email} />
                ) : (
                    <div className={styles.emailPanel}>
                        <Mail aria-hidden="true" className={styles.emailIcon} />
                        <h2>The quickest way to reach me is email.</h2>
                        <p>
                            Send a few lines about the project, the timeline and anything I should know, and I&apos;ll get back
                            to you.
                        </p>
                        <a href={`mailto:${site.email}?subject=${encodeURIComponent('Project enquiry')}`} className="btn btn-primary">
                            Email {site.email} <ArrowUpRight aria-hidden="true" />
                        </a>
                    </div>
                )}
            </main>
            <Footer showCta={false} />
        </>
    );
}
