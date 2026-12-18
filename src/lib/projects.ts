/**
 * Project types and category helpers. No server imports, so client components can use them.
 */

export type ProjectCategory = 'ai' | 'data' | 'fullstack' | 'mobile';
export type ProjectStatus = 'live' | 'in-development' | 'coming-soon';

export const PROJECT_CATEGORIES: { id: ProjectCategory; label: string }[] = [
    { id: 'ai', label: 'AI & ML' },
    { id: 'mobile', label: 'Mobile' },
    { id: 'fullstack', label: 'Web & Full-Stack' },
    { id: 'data', label: 'Data' },
];

export interface ProjectHighlight {
    value: string;
    label: string;
}

export interface ProjectFeature {
    title: string;
    description: string;
}

export interface ProjectImage {
    src: string;
    alt: string;
}

// Types - Keeping these consistent with frontend expectations
export interface Project {
    id: string;
    title: string;
    slug: string;
    description: string;
    longDescription?: string;
    category: ProjectCategory;
    categoryLabel: string;
    // Other categories the project also shows up under when filtering
    alsoIn?: ProjectCategory[];
    technologies: string[];
    imageUrl?: string;
    imageAlt?: string;
    iconUrl?: string;
    liveUrl?: string | null;
    liveLabel?: string;
    playStoreUrl?: string;
    githubUrl?: string | null;
    caseStudyUrl?: string;
    tagline?: string;
    status?: ProjectStatus;
    role?: string;
    company?: string;
    isClientWork?: boolean;
    challenge?: string;
    solution?: string;
    highlights?: ProjectHighlight[];
    features?: ProjectFeature[];
    gallery?: ProjectImage[];
    // Facts still missing; never rendered on the site
    todo?: string[];
    metrics?: Record<string, string>;
    featured: boolean;
    published: boolean;
    order: number;
}

export function getCategoryLabel(category: string): string {
    return PROJECT_CATEGORIES.find((c) => c.id === category)?.label || category;
}

export function isInCategory(project: Pick<Project, 'category' | 'alsoIn'>, category: ProjectCategory): boolean {
    return project.category === category || (project.alsoIn?.includes(category) ?? false);
}
