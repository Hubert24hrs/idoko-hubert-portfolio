/**
 * Project types and category helpers. No server imports, so client components can use them.
 */

export type ProjectCategory = 'ai' | 'data' | 'fullstack' | 'mobile';
export type StackId = 'flutter' | 'react-native' | 'nextjs' | 'web';

export interface Stack {
    id: StackId;
    label: string;
    folderName: string;
    description: string;
    // Tint for the folder tab
    accent: string;
}

/** Tech stack folders, in display order. */
export const STACKS: Stack[] = [
    {
        id: 'flutter',
        label: 'Flutter & Dart',
        folderName: 'Flutter.apps',
        description: 'Cross-platform mobile apps from one Dart codebase, published on Google Play.',
        accent: '#54c5f8',
    },
    {
        id: 'react-native',
        label: 'React Native & Expo',
        folderName: 'ReactNative.apps',
        description: 'Native mobile apps written in TypeScript with React Native and Expo.',
        accent: '#61dafb',
    },
    {
        id: 'nextjs',
        label: 'Next.js & React',
        folderName: 'NextJS.web',
        description: 'Full-stack web platforms on Next.js, with Supabase or Postgres behind them.',
        accent: '#a3a8ff',
    },
    {
        id: 'web',
        label: 'PHP & JavaScript',
        folderName: 'Classic.web',
        description: 'Fast, framework-free websites in HTML, CSS and JavaScript, backed by PHP and MySQL or Firebase.',
        accent: '#f7b955',
    },
];

const has = (techs: string[], ...names: string[]) =>
    techs.some((t) => names.some((n) => t.toLowerCase() === n.toLowerCase()));

/** The stack folders a project belongs in: explicit `stacks`, or inferred from its technologies. */
export function getProjectStacks(project: Pick<Project, 'stacks' | 'technologies'>): StackId[] {
    if (project.stacks?.length) return project.stacks;
    const t = project.technologies || [];
    if (has(t, 'Flutter')) return ['flutter'];
    if (has(t, 'React Native', 'Expo')) return ['react-native'];
    if (has(t, 'Next.js')) return ['nextjs'];
    if (has(t, 'PHP', 'JavaScript', 'HTML5')) return ['web'];
    return [];
}

/** Stacks that have at least one project, each with its projects in display order. */
export function groupProjectsByStack<T extends Pick<Project, 'stacks' | 'technologies'>>(projects: T[]) {
    return STACKS.map((stack) => ({
        stack,
        projects: projects.filter((p) => getProjectStacks(p).includes(stack.id)),
    })).filter((g) => g.projects.length > 0);
}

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
    // Tech stack folders the project is filed under (see STACKS); derived from technologies when missing
    stacks?: StackId[];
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
