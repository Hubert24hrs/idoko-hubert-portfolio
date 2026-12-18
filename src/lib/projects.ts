/**
 * Project types and category helpers. No server imports, so client components can use them.
 */

export type ProjectCategory = 'ai' | 'data' | 'fullstack' | 'mobile';
export type AreaId = 'ai' | 'data' | 'fullstack' | 'cloud';

export interface Area {
    id: AreaId;
    /** Name on the folder */
    short: string;
    /** Heading under the folder */
    label: string;
    description: string;
    skills: string[];
    /** Colours for the abstract art on the back of the folder */
    art: [string, string, string];
}

/** Work areas, shown as folders. Websites and mobile apps both live under Full-stack. */
export const AREAS: Area[] = [
    {
        id: 'ai',
        short: 'Machine learning',
        label: 'AI and machine learning',
        description: 'Models and AI features inside real products: vision, language and assistants.',
        skills: ['Machine learning', 'Deep learning', 'NLP', 'Computer vision', 'Recommendation systems', 'MLOps', 'Model deployment & monitoring'],
        art: ['#6d7cff', '#f0c36b', '#121a3d'],
    },
    {
        id: 'data',
        short: 'Data solutions',
        label: 'Data solutions',
        description: 'Pipelines, warehouses and dashboards your team can trust.',
        skills: ['Data engineering', 'ETL / ELT pipelines', 'SQL & NoSQL', 'Data warehousing', 'Big data processing', 'Business intelligence'],
        art: ['#3fb8c9', '#f3e3b5', '#0f2233'],
    },
    {
        id: 'fullstack',
        short: 'Full-stack',
        label: 'Full-stack development',
        description: 'Websites and mobile apps, frontend to backend, built to grow with their users.',
        skills: ['Next.js & React', 'Flutter', 'React Native & Expo', 'TypeScript', 'REST & GraphQL APIs', 'Postgres, Supabase & Firebase', 'Auth & access control', 'Play Store releases'],
        art: ['#8a6bff', '#ffb35c', '#1a1338'],
    },
    {
        id: 'cloud',
        short: 'Cloud & DevOps',
        label: 'Cloud and DevOps',
        description: 'Deployment, CI/CD and monitoring on AWS, Azure or GCP.',
        skills: ['AWS, Azure, GCP', 'Docker', 'CI/CD pipelines', 'Terraform', 'Monitoring & performance'],
        art: ['#4f8cff', '#e9d29a', '#0e1a33'],
    },
];

/** The areas a project is filed under. Mobile apps count as full-stack. */
export function getProjectAreas(project: Pick<Project, 'category' | 'alsoIn'>): AreaId[] {
    const all = [project.category, ...(project.alsoIn || [])];
    const areas: AreaId[] = [];
    if (all.includes('ai')) areas.push('ai');
    if (all.includes('data')) areas.push('data');
    if (all.includes('fullstack') || all.includes('mobile')) areas.push('fullstack');
    return areas;
}

/** Every area with its projects in display order; pass `includeEmpty` to keep areas with none. */
export function groupProjectsByArea<T extends Pick<Project, 'category' | 'alsoIn'>>(
    projects: T[],
    { includeEmpty = false }: { includeEmpty?: boolean } = {},
) {
    return AREAS.map((area) => ({
        area,
        projects: projects.filter((p) => getProjectAreas(p).includes(area.id)),
    })).filter((g) => includeEmpty || g.projects.length > 0);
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
