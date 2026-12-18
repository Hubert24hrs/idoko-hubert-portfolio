import type { Metadata } from 'next';
import { Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactForm from '@/components/site/ContactForm';
import { site } from '@/lib/site';
import styles from './contact.module.css';

export const metadata: Metadata = {
    title: 'Contact',
    description: `Get in touch with ${site.name} about AI, data, web or mobile projects.`,
    alternates: { canonical: '/contact' },
};

const channels = [
    { label: 'Email', value: site.email, href: `mailto:${site.email}`, icon: Mail },
    { label: 'Phone', value: site.phone, href: `tel:${site.phone}`, icon: Phone },
    { label: 'LinkedIn', value: 'Idoko Hubert', href: site.links.linkedin, icon: Linkedin },
    { label: 'GitHub', value: 'Hubert24hrs', href: site.links.github, icon: Github },
];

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
                <ContactForm email={site.email} />
            </main>
            <Footer showCta={false} />
        </>
    );
}
