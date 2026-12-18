'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { navItems, site } from '@/lib/site';
import styles from './Header.module.css';

type Theme = 'light' | 'dark';

function ThemeToggle() {
    const toggle = () => {
        // The inline script in layout.tsx applied the saved theme before paint, so the DOM is the source of truth
        const root = document.documentElement;
        const next: Theme = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        root.setAttribute('data-theme', next);
        try {
            localStorage.setItem('theme', next);
        } catch {
            // Storage can be unavailable (private mode); the toggle still works for this visit
        }
    };

    return (
        <button type="button" className={styles.iconButton} onClick={toggle} aria-label="Toggle light and dark theme" title="Toggle theme">
            {/* CSS shows the icon for the theme you would switch to, so it is right before hydration */}
            <Sun className={styles.sun} aria-hidden="true" />
            <Moon className={styles.moon} aria-hidden="true" />
        </button>
    );
}

export default function Header() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
        document.addEventListener('keydown', onKey);
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = '';
        };
    }, [open]);

    const isActive = (href: string) => pathname === href || pathname?.startsWith(`${href}/`);

    return (
        <header className={`${styles.header} ${scrolled || open ? styles.scrolled : ''}`}>
            <div className={`container ${styles.inner}`}>
                <Link href="/" onClick={() => setOpen(false)} className={styles.brand} aria-label={`${site.name}, home`}>
                    <span className={styles.mark} aria-hidden="true">
                        {site.shortName}
                    </span>
                    <span className={styles.brandName}>{site.name}</span>
                </Link>

                <nav className={styles.nav} aria-label="Main">
                    <ul className={styles.navList}>
                        {navItems.map((item) => (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    className={styles.navLink}
                                    aria-current={isActive(item.href) ? 'page' : undefined}
                                >
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className={styles.actions}>
                    <ThemeToggle />
                    <Link href="/contact" className={`btn btn-primary ${styles.cta}`}>
                        Hire me <ArrowUpRight aria-hidden="true" />
                    </Link>
                    <button
                        type="button"
                        className={`${styles.iconButton} ${styles.menuButton}`}
                        onClick={() => setOpen((v) => !v)}
                        aria-expanded={open}
                        aria-controls="mobile-menu"
                        aria-label={open ? 'Close menu' : 'Open menu'}
                    >
                        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
                    </button>
                </div>
            </div>

            <div id="mobile-menu" className={`${styles.mobileMenu} ${open ? styles.mobileOpen : ''}`} hidden={!open}>
                <nav aria-label="Mobile" className="container">
                    <ul className={styles.mobileList}>
                        {[{ label: 'Home', href: '/' }, ...navItems].map((item) => (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    onClick={() => setOpen(false)}
                                    className={styles.mobileLink}
                                    aria-current={pathname === item.href ? 'page' : undefined}
                                >
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <Link href="/contact" onClick={() => setOpen(false)} className={`btn btn-primary ${styles.mobileCta}`}>
                        Start a project <ArrowUpRight aria-hidden="true" />
                    </Link>
                </nav>
            </div>
        </header>
    );
}
