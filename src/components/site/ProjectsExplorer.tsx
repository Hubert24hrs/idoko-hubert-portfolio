'use client';

import { useMemo, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Search, X } from 'lucide-react';
import { PROJECT_CATEGORIES, isInCategory, type Project, type ProjectCategory } from '@/lib/projects';
import ProjectCard from './ProjectCard';
import styles from './ProjectsExplorer.module.css';

const isCategory = (value: string | null): value is ProjectCategory =>
    PROJECT_CATEGORIES.some((c) => c.id === value);

export default function ProjectsExplorer({ projects }: { projects: Project[] }) {
    const router = useRouter();
    const pathname = usePathname();
    const params = useSearchParams();

    const rawCategory = params.get('category');
    const category = isCategory(rawCategory) ? rawCategory : null;
    const query = params.get('q') ?? '';
    // Local copy keeps typing smooth while the URL catches up
    const [text, setText] = useState(query);

    // Only offer filters that have projects behind them
    const filters = useMemo(
        () =>
            PROJECT_CATEGORIES.map((c) => ({ ...c, count: projects.filter((p) => isInCategory(p, c.id)).length })).filter(
                (c) => c.count > 0
            ),
        [projects]
    );

    const visible = useMemo(() => {
        const q = text.trim().toLowerCase();
        return projects.filter((p) => {
            if (category && !isInCategory(p, category)) return false;
            if (!q) return true;
            return [p.title, p.description, p.tagline, ...(p.technologies || [])]
                .filter(Boolean)
                .some((field) => field!.toLowerCase().includes(q));
        });
    }, [projects, category, text]);

    const update = (next: { category?: ProjectCategory | null; q?: string }) => {
        const sp = new URLSearchParams(params.toString());
        if ('category' in next) {
            if (next.category) sp.set('category', next.category);
            else sp.delete('category');
        }
        if ('q' in next) {
            if (next.q) sp.set('q', next.q);
            else sp.delete('q');
        }
        const qs = sp.toString();
        router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    };

    return (
        <div>
            <div className={styles.toolbar}>
                <div className={styles.filters} role="group" aria-label="Filter projects by category">
                    <button
                        type="button"
                        className={styles.chip}
                        aria-pressed={!category}
                        onClick={() => update({ category: null })}
                    >
                        All <span className={styles.count}>{projects.length}</span>
                    </button>
                    {filters.map((f) => (
                        <button
                            key={f.id}
                            type="button"
                            className={styles.chip}
                            aria-pressed={category === f.id}
                            onClick={() => update({ category: f.id })}
                        >
                            {f.label} <span className={styles.count}>{f.count}</span>
                        </button>
                    ))}
                </div>

                <label className={styles.search}>
                    <Search aria-hidden="true" />
                    <span className="sr-only">Search projects</span>
                    <input
                        type="search"
                        placeholder="Search by name or tech"
                        value={text}
                        onChange={(e) => {
                            setText(e.target.value);
                            update({ q: e.target.value });
                        }}
                    />
                </label>
            </div>

            <p className={styles.status} aria-live="polite">
                {visible.length === projects.length
                    ? `Showing all ${projects.length} projects`
                    : `Showing ${visible.length} of ${projects.length} projects`}
            </p>

            {visible.length > 0 ? (
                <ul className={styles.grid}>
                    {visible.map((p, i) => (
                        <li key={p.id}>
                            <ProjectCard project={p} priority={i < 3} />
                        </li>
                    ))}
                </ul>
            ) : (
                <div className={styles.empty}>
                    <p>No projects match that filter.</p>
                    <button type="button" className="btn btn-secondary" onClick={() => {
                            setText('');
                            update({ category: null, q: '' });
                        }}>
                        <X aria-hidden="true" /> Clear filters
                    </button>
                </div>
            )}
        </div>
    );
}
