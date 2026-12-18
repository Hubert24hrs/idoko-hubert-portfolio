'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MotionConfig, motion } from 'framer-motion';
import { X } from 'lucide-react';

/**
 * A folder that fans its cards out when opened.
 * Adapted from the 21st.dev "interactive folder gallery": any number of cards, sized to its
 * container, theme-aware colours, cards that link somewhere, keyboard support and reduced motion.
 */

export interface GalleryPhoto {
    id: string | number;
    /** Cover image; when missing, the card shows `icon` on a tinted background */
    image?: string;
    icon?: string;
    alt?: string;
    title?: string;
    subtitle?: string;
    /** Opening the folder turns each card into a link to this address */
    href?: string;
}

export interface InteractiveFolderGalleryProps {
    photos?: GalleryPhoto[];
    folderName?: string;
    /** Small line under the folder name, e.g. "3 projects" */
    caption?: string;
    dragHintText?: string;
    /** Tint for the folder tab and glow */
    accent?: string;
    className?: string;
}

const defaultPhotos: GalleryPhoto[] = [
    { id: 1, image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&q=80', title: 'Code' },
    { id: 2, image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&q=80', title: 'Screens' },
    { id: 3, image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&q=80', title: 'Editor' },
];

/** Card and folder sizes for a container width, so the open fan always fits. */
function layoutFor(width: number, count: number) {
    const w = width || 360;
    const cardW = w < 340 ? 98 : w < 480 ? 128 : 168;
    const cardH = Math.round(cardW * 1.3);
    const spread = count > 1 ? Math.min(cardW + 18, (w - cardW - 24) / (count - 1)) : 0;
    const folderW = Math.min(340, w * 0.86);
    const frontH = w < 480 ? 128 : 150;
    const lift = Math.round(cardH * 0.42);
    const height = cardH + lift + 64;
    // How far the closed stack sticks out above the folder front
    const rise = Math.round(cardH * 0.18);
    return { cardW, cardH, spread, folderW, frontH, lift, height, rise };
}

export function InteractiveFolderGallery({
    photos = defaultPhotos,
    folderName = 'Projects.folder',
    caption,
    dragHintText = 'Drag a card down to close',
    accent = 'var(--primary)',
    className = '',
}: InteractiveFolderGalleryProps) {
    const [isFolderOpen, setIsFolderOpen] = useState(false);
    const [hoverFolder, setHoverFolder] = useState(false);
    const [width, setWidth] = useState(0);
    const rootRef = useRef<HTMLDivElement>(null);
    const folderButtonRef = useRef<HTMLButtonElement>(null);
    const draggedRef = useRef(false);
    const panelId = useId();

    // Size everything from the space the folder actually has
    useEffect(() => {
        const el = rootRef.current;
        if (!el) return;
        const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!isFolderOpen) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setIsFolderOpen(false);
                setHoverFolder(false);
                folderButtonRef.current?.focus();
            }
        };
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, [isFolderOpen]);

    function close() {
        setIsFolderOpen(false);
        setHoverFolder(false);
        folderButtonRef.current?.focus();
    }

    const n = photos.length;
    const { cardW, cardH, spread, folderW, frontH, lift, height, rise } = layoutFor(width, n);
    const peek = hoverFolder && !isFolderOpen;

    return (
        <MotionConfig reducedMotion="user">
            <div ref={rootRef} className={`relative w-full select-none ${className}`} style={{ height }}>
                {/* Back of the folder */}
                <motion.div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-6 left-1/2"
                    style={{ width: folderW * 0.94, height: frontH + 70, x: '-50%' }}
                    animate={{ opacity: isFolderOpen ? 0 : 1, scale: isFolderOpen ? 0.9 : 1 }}
                >
                    <div
                        className="absolute left-0 top-0 h-10 w-32 rounded-t-xl border border-b-0"
                        style={{
                            borderColor: 'var(--border)',
                            background: `linear-gradient(to top, var(--surface), color-mix(in srgb, ${accent} 22%, var(--surface-elevated)))`,
                        }}
                    />
                    <div
                        className="absolute inset-x-0 bottom-0 top-8 rounded-b-xl rounded-tr-xl border"
                        style={{
                            borderColor: 'var(--border)',
                            background: 'linear-gradient(to bottom, var(--surface-elevated), var(--background-secondary))',
                            boxShadow: 'inset 0 0 40px rgba(0,0,0,0.35)',
                        }}
                    />
                </motion.div>

                {/* Cards */}
                <div
                    id={panelId}
                    className="absolute bottom-10 left-1/2 z-10"
                    style={{ width: 0 }}
                    aria-hidden={!isFolderOpen}
                >
                    {photos.map((photo, i) => {
                        const offset = i - (n - 1) / 2;
                        const stackY = peek ? Math.abs(offset) * 6 - rise - 36 : Math.abs(offset) * 4 - rise;
                        const stackX = peek ? offset * 30 : offset * 4;
                        const stackRotate = peek ? offset * 8 : offset * 3;
                        const stackScale = 1 - Math.abs(offset) * 0.03;

                        const card = (
                            <>
                                {photo.image ? (
                                    <Image
                                        src={photo.image}
                                        alt={photo.alt || photo.title || ''}
                                        fill
                                        sizes={`${cardW}px`}
                                        draggable={false}
                                        className="pointer-events-none object-cover object-top"
                                    />
                                ) : (
                                    <div
                                        className="absolute inset-0 grid place-items-center"
                                        style={{
                                            background: `radial-gradient(70% 60% at 50% 40%, color-mix(in srgb, ${accent} 30%, transparent), transparent 70%), var(--surface-elevated)`,
                                        }}
                                    >
                                        {photo.icon && (
                                            <Image
                                                src={photo.icon}
                                                alt=""
                                                width={64}
                                                height={64}
                                                draggable={false}
                                                className="pointer-events-none -mt-8 rounded-[22%] shadow-lg"
                                                style={{ width: cardW * 0.42, height: 'auto' }}
                                            />
                                        )}
                                    </div>
                                )}
                                {(photo.title || photo.subtitle) && (
                                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/55 to-transparent px-3 pb-3 pt-10 text-left">
                                        {photo.title && (
                                            <span className="block text-[0.72rem] font-semibold leading-tight text-white sm:text-[0.8rem]">
                                                {photo.title}
                                            </span>
                                        )}
                                        {photo.subtitle && (
                                            <span className="mt-0.5 block text-[0.68rem] leading-tight text-white/70">
                                                {photo.subtitle}
                                            </span>
                                        )}
                                    </div>
                                )}
                            </>
                        );

                        return (
                            <motion.div
                                key={photo.id}
                                drag={isFolderOpen}
                                dragSnapToOrigin
                                onDragStart={() => {
                                    draggedRef.current = true;
                                }}
                                onDragEnd={(_, info) => {
                                    if (info.offset.y > 100 && isFolderOpen) close();
                                    // Let the click that ends a drag pass without navigating
                                    setTimeout(() => {
                                        draggedRef.current = false;
                                    }, 0);
                                }}
                                className={`absolute bottom-0 origin-bottom overflow-hidden rounded-xl border ${
                                    isFolderOpen ? 'pointer-events-auto cursor-grab active:cursor-grabbing' : 'pointer-events-none'
                                }`}
                                style={{
                                    width: cardW,
                                    height: cardH,
                                    left: -cardW / 2,
                                    borderColor: 'color-mix(in srgb, var(--border-strong) 80%, transparent)',
                                    background: 'var(--surface)',
                                    boxShadow: '0 20px 40px rgba(0,0,0,0.35)',
                                }}
                                animate={
                                    !isFolderOpen
                                        ? { y: stackY, x: stackX, rotate: stackRotate, scale: stackScale, zIndex: i + 10 }
                                        : { y: -lift, x: offset * spread, rotate: 0, scale: 1.04, zIndex: 50 }
                                }
                                whileHover={isFolderOpen ? { scale: 1.09, zIndex: 100 } : {}}
                                whileDrag={isFolderOpen ? { scale: 1.12, rotate: 5, zIndex: 150 } : {}}
                                transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                            >
                                {photo.href ? (
                                    <Link
                                        href={photo.href}
                                        tabIndex={isFolderOpen ? 0 : -1}
                                        draggable={false}
                                        className="absolute inset-0 block rounded-xl focus-visible:outline-offset-[-3px]"
                                        onClick={(e) => {
                                            if (draggedRef.current) e.preventDefault();
                                        }}
                                    >
                                        {card}
                                    </Link>
                                ) : (
                                    card
                                )}
                            </motion.div>
                        );
                    })}
                </div>

                {/* Front of the folder: the control that opens it */}
                <motion.button
                    ref={folderButtonRef}
                    type="button"
                    aria-expanded={isFolderOpen}
                    aria-controls={panelId}
                    aria-label={`Open ${folderName}${caption ? `, ${caption}` : ''}`}
                    className="absolute bottom-0 left-1/2 z-20 cursor-pointer rounded-2xl"
                    style={{ width: folderW, height: frontH, x: '-50%', transformOrigin: 'bottom', transformPerspective: 800 }}
                    animate={{
                        opacity: isFolderOpen ? 0 : 1,
                        rotateX: peek ? -25 : 0,
                        y: peek ? 10 : 0,
                        pointerEvents: isFolderOpen ? 'none' : 'auto',
                    }}
                    tabIndex={isFolderOpen ? -1 : 0}
                    onMouseEnter={() => setHoverFolder(true)}
                    onMouseLeave={() => setHoverFolder(false)}
                    onFocus={() => setHoverFolder(true)}
                    onBlur={() => setHoverFolder(false)}
                    onClick={() => setIsFolderOpen(true)}
                >
                    <span
                        className="relative flex h-full w-full flex-col items-center justify-end gap-1.5 overflow-hidden rounded-2xl border pb-6"
                        style={{
                            borderColor: 'var(--border-strong)',
                            background: `linear-gradient(to bottom, color-mix(in srgb, ${accent} 10%, var(--surface-elevated)), var(--surface))`,
                            boxShadow: 'inset 0 2px 10px rgba(255,255,255,0.06), 0 -16px 36px rgba(0,0,0,0.3)',
                        }}
                    >
                        <span
                            className="absolute inset-x-0 top-0 h-px"
                            style={{ background: `linear-gradient(to right, transparent, ${accent}, transparent)` }}
                        />
                        <span
                            className="rounded-lg border px-4 py-2 text-sm font-medium tracking-wide"
                            style={{
                                borderColor: 'var(--border)',
                                background: 'var(--background)',
                                color: 'var(--text-primary)',
                                fontFamily: 'var(--font-mono)',
                            }}
                        >
                            {folderName}
                        </span>
                        {caption && (
                            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                                {caption}
                            </span>
                        )}
                    </span>
                </motion.button>

                {/* Close control and hint, shown while open */}
                <motion.button
                    type="button"
                    onClick={close}
                    aria-label={`Close ${folderName}`}
                    tabIndex={isFolderOpen ? 0 : -1}
                    className="absolute right-2 top-2 z-[200] grid h-9 w-9 place-items-center rounded-full border"
                    style={{ borderColor: 'var(--border)', background: 'var(--surface)', color: 'var(--text-secondary)' }}
                    animate={{ opacity: isFolderOpen ? 1 : 0, pointerEvents: isFolderOpen ? 'auto' : 'none' }}
                >
                    <X className="h-4 w-4" aria-hidden="true" />
                </motion.button>
                <motion.p
                    aria-hidden="true"
                    animate={{ opacity: isFolderOpen ? 1 : 0, y: isFolderOpen ? 0 : 20 }}
                    className="pointer-events-none absolute bottom-0 left-1/2 w-max max-w-full rounded-full border px-4 py-1.5 text-center text-[0.65rem] font-medium uppercase tracking-widest backdrop-blur-md"
                    style={{ borderColor: 'var(--border)', color: 'var(--text-muted)', x: '-50%' }}
                >
                    {dragHintText}
                </motion.p>
            </div>
        </MotionConfig>
    );
}

export { InteractiveFolderGallery as Component };
