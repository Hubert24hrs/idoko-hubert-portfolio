'use client';

import { useEffect, useId, useRef, useState, type CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import ProjectCard from '@/components/site/ProjectCard';
import type { Area, Project } from '@/lib/projects';
import styles from './AreaFolders.module.css';

export interface AreaGroup {
    area: Area;
    projects: Project[];
}

interface AreaFoldersProps {
    groups: AreaGroup[];
    /** Where each folder's "Explore" link points; defaults to the matching section on /projects */
    exploreHref?: (area: Area) => string;
    headingLevel?: 'h2' | 'h3';
    /** Show the area's skills in the open panel; areas without projects always show them */
    showSkills?: boolean;
}

/* Folder outlines in 0..1 units, so they scale with the folder. Drawn from a 260 x 210 sketch. */
const W = 260;
const H = 210;
const pt = (x: number, y: number) => `${+(x / W).toFixed(4)},${+(y / H).toFixed(4)}`;
const BACK_PATH = `M${pt(0, 40)} Q${pt(0, 28)} ${pt(12, 28)} L${pt(108, 28)} C${pt(122, 28)} ${pt(126, 25)} ${pt(134, 14)} C${pt(142, 3)} ${pt(146, 0)} ${pt(160, 0)} L${pt(246, 0)} Q${pt(260, 0)} ${pt(260, 14)} L${pt(260, 196)} Q${pt(260, 210)} ${pt(246, 210)} L${pt(14, 210)} Q${pt(0, 210)} ${pt(0, 196)} Z`;
const FRONT_PATH = `M${pt(0, 70)} Q${pt(0, 56)} ${pt(14, 56)} L${pt(116, 56)} C${pt(130, 56)} ${pt(134, 58)} ${pt(142, 67)} C${pt(150, 76)} ${pt(154, 79)} ${pt(168, 79)} L${pt(246, 79)} Q${pt(260, 79)} ${pt(260, 93)} L${pt(260, 196)} Q${pt(260, 210)} ${pt(246, 210)} L${pt(14, 210)} Q${pt(0, 210)} ${pt(0, 196)} Z`;

/** Lower-case a name for use mid-sentence, but leave acronyms such as "AI" alone. */
function inSentence(text: string) {
    return /^[A-Z][a-z]/.test(text) ? text.charAt(0).toLowerCase() + text.slice(1) : text;
}

function coverOf(p: Project) {
    return p.imageUrl || p.gallery?.[0]?.src;
}

export default function AreaFolders({
    groups,
    exploreHref = (area) => `/projects#${area.id}`,
    headingLevel = 'h3',
    showSkills = true,
}: AreaFoldersProps) {
    const [openId, setOpenId] = useState<string | null>(null);
    const panelRef = useRef<HTMLDivElement>(null);
    const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
    const uid = useId().replace(/:/g, '');
    const Heading = headingLevel;
    const open = groups.find((g) => g.area.id === openId);

    useEffect(() => {
        if (!openId) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                buttonRefs.current[openId]?.focus();
                setOpenId(null);
            }
        };
        document.addEventListener('keydown', onKey);
        // Bring the panel into view, which matters when the folders stack on a phone
        const t = window.setTimeout(() => {
            const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            panelRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' });
        }, 220);
        return () => {
            document.removeEventListener('keydown', onKey);
            window.clearTimeout(t);
        };
    }, [openId]);

    function close() {
        if (openId) buttonRefs.current[openId]?.focus();
        setOpenId(null);
    }

    return (
        <MotionConfig reducedMotion="user">
            {/* Shared outlines for every folder on the page */}
            <svg width="0" height="0" aria-hidden="true" focusable="false" className={styles.defs}>
                <clipPath id={`${uid}-back`} clipPathUnits="objectBoundingBox">
                    <path d={BACK_PATH} />
                </clipPath>
                <clipPath id={`${uid}-front`} clipPathUnits="objectBoundingBox">
                    <path d={FRONT_PATH} />
                </clipPath>
            </svg>

            <ul className={styles.row}>
                {groups.map(({ area, projects }) => {
                    const isOpen = openId === area.id;
                    const count = projects.length;
                    const caption = count
                        ? `${count} ${count === 1 ? 'project' : 'projects'}`
                        : `${area.skills.length} capabilities`;
                    const sheets = projects.slice(0, 3);
                    const [a, b, c] = area.art;

                    return (
                        <li key={area.id} className={styles.item}>
                            <button
                                ref={(el) => {
                                    buttonRefs.current[area.id] = el;
                                }}
                                type="button"
                                className={`${styles.folder} ${isOpen ? styles.isOpen : ''}`}
                                aria-expanded={isOpen}
                                aria-controls={`${uid}-panel`}
                                onClick={() => setOpenId(isOpen ? null : area.id)}
                                style={{ '--art-a': a, '--art-b': b, '--art-c': c } as CSSProperties}
                            >
                                <span className="sr-only">
                                    {isOpen ? 'Close' : 'Open'} {area.label}, {caption}
                                </span>

                                <span className={styles.back} style={{ clipPath: `url(#${uid}-back)` }} aria-hidden="true" />

                                {/* Project covers tucked inside the folder */}
                                <span className={styles.sheets} aria-hidden="true">
                                    {sheets.length > 0 ? (
                                        sheets.map((p, i) => {
                                            const src = coverOf(p);
                                            return (
                                                <span key={p.id} className={styles.sheet} style={{ '--i': i } as CSSProperties}>
                                                    {src ? (
                                                        <Image src={src} alt="" fill sizes="240px" className={styles.sheetImage} />
                                                    ) : p.iconUrl ? (
                                                        <Image src={p.iconUrl} alt="" width={48} height={48} className={styles.sheetIcon} />
                                                    ) : null}
                                                </span>
                                            );
                                        })
                                    ) : (
                                        <span className={styles.sheet} style={{ '--i': 0 } as CSSProperties} />
                                    )}
                                </span>

                                <span className={styles.front} style={{ clipPath: `url(#${uid}-front)` }} aria-hidden="true">
                                    <span className={styles.frontLabel}>{area.short}</span>
                                    <span className={styles.frontCaption}>{caption}</span>
                                </span>
                                <svg className={styles.frontEdge} viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true">
                                    <path d={FRONT_PATH} vectorEffect="non-scaling-stroke" />
                                </svg>
                            </button>

                            <Heading className={styles.title}>{area.label}</Heading>
                            <p className={styles.description}>{area.description}</p>
                            {count > 0 ? (
                                <Link href={exploreHref(area)} className={styles.explore}>
                                    Explore {inSentence(area.label)} <ArrowRight aria-hidden="true" />
                                </Link>
                            ) : (
                                <Link href="/contact" className={styles.explore}>
                                    Talk to me about {inSentence(area.short)} <ArrowRight aria-hidden="true" />
                                </Link>
                            )}
                        </li>
                    );
                })}
            </ul>

            <div id={`${uid}-panel`} ref={panelRef} className={styles.panelSlot} aria-live="polite">
                <AnimatePresence initial={false} mode="wait">
                    {open && (
                        <motion.section
                            key={open.area.id}
                            className={styles.panel}
                            aria-label={`${open.area.label} projects`}
                            initial={{ opacity: 0, y: -12, height: 0 }}
                            animate={{ opacity: 1, y: 0, height: 'auto' }}
                            exit={{ opacity: 0, y: -8, height: 0 }}
                            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <div className={styles.panelInner}>
                                <div className={styles.panelHead}>
                                    <div>
                                        <p className={styles.panelEyebrow}>
                                            {open.projects.length
                                                ? `${open.projects.length} ${open.projects.length === 1 ? 'project' : 'projects'}`
                                                : 'Capabilities'}
                                        </p>
                                        <p className={styles.panelTitle}>{open.area.label}</p>
                                    </div>
                                    <button type="button" onClick={close} className={styles.close} aria-label={`Close ${open.area.label}`}>
                                        <X aria-hidden="true" />
                                    </button>
                                </div>

                                {(showSkills || open.projects.length === 0) && (
                                    <ul className={styles.skills} aria-label="Skills">
                                        {open.area.skills.map((s) => (
                                            <li key={s} className="tag">
                                                {s}
                                            </li>
                                        ))}
                                    </ul>
                                )}

                                {open.projects.length > 0 ? (
                                    <ul className={styles.grid}>
                                        {open.projects.map((p) => (
                                            <li key={p.id}>
                                                <ProjectCard project={p} sizes="(min-width: 1100px) 360px, (min-width: 640px) 50vw, 100vw" />
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className={styles.empty}>
                                        No public case studies in this area yet.{' '}
                                        <Link href="/contact">Ask me about this work</Link>.
                                    </p>
                                )}
                            </div>
                        </motion.section>
                    )}
                </AnimatePresence>
            </div>
        </MotionConfig>
    );
}
