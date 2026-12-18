/**
 * Site-wide facts in one place, so copy, metadata and structured data stay in step.
 */

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.idokohubert.com').replace(/\/$/, '');

export function absoluteUrl(path = '/'): string {
    return new URL(path, `${SITE_URL}/`).toString();
}

export const site = {
    name: 'Idoko Hubert',
    shortName: 'IH',
    role: 'AI & ML Engineer · Full-Stack Developer',
    headline: 'I build AI systems and software that ship.',
    summary:
        'AI & ML engineer, full-stack developer and founder of Faberon Group Technologies. For over 8 years I have turned data and ideas into production software, from machine learning pipelines to apps people use every day.',
    yearsExperience: 'over 8 years',
    yearsExperienceShort: '8+',
    location: 'Lagos, Nigeria',
    email: 'hubert@idokohubert.com',
    phone: '+2348111605155',
    // Drives the "Available for new projects" badge
    availableForWork: true,
    company: {
        name: 'Faberon Group Technologies Limited',
        shortName: 'Faberon Group',
        role: 'Founder',
        url: 'https://faberongroups.com',
    },
    links: {
        github: 'https://github.com/Hubert24hrs',
        linkedin: 'https://www.linkedin.com/in/hubert-idoko-3b3901455',
        faberon: 'https://faberongroups.com',
    },
} as const;

export const navItems = [
    { label: 'Work', href: '/projects' },
    { label: 'About', href: '/about' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
] as const;

export const stats = [
    { value: site.yearsExperienceShort, label: 'Years building production systems' },
    { value: '20+', label: 'Projects delivered' },
    { value: '4', label: 'Apps live on Google Play' },
    { value: '1', label: 'Software company founded' },
] as const;

/** Skill groups, from the original Skills section plus the stacks used in the projects. Websites and mobile apps share one group. */
export const capabilities = [
    {
        key: 'ai',
        title: 'AI & Machine Learning',
        summary: 'Models trained on real data, deployed and monitored, plus AI features with a person in charge of what matters.',
        skills: [
            'Machine Learning',
            'Deep Learning',
            'Model Training & Evaluation',
            'Feature Engineering',
            'Natural Language Processing (NLP)',
            'Computer Vision',
            'Recommendation Systems',
            'MLOps',
            'Model Deployment & Monitoring',
        ],
    },
    {
        key: 'data',
        title: 'Data Solutions Architecture',
        summary: 'Pipelines, warehouses and reporting, so the numbers come from one source you can trust.',
        skills: [
            'Data Engineering',
            'ETL / ELT Pipelines',
            'Data Analytics',
            'SQL & NoSQL Databases',
            'Data Warehousing',
            'Cloud Data Platforms',
            'Big Data Processing',
            'Business Intelligence',
        ],
    },
    {
        key: 'fullstack',
        title: 'Full-Stack Mobile & Web',
        summary: 'Websites and mobile apps, frontend to backend, from the first screen to the Google Play listing.',
        skills: [
            'Frontend Development',
            'Backend Development',
            'RESTful & GraphQL APIs',
            'Mobile App Development',
            'Web Application Development',
            'Authentication & Authorization',
            'Scalable System Design',
            'Next.js & React',
            'TypeScript',
            'Flutter',
            'React Native & Expo',
            'Postgres, Supabase & Firebase',
            'Play Store Releases',
        ],
    },
    {
        key: 'cloud',
        title: 'Cloud & DevOps',
        summary: 'Deployment, CI/CD and monitoring on AWS, Azure or Google Cloud.',
        skills: [
            'AWS, Azure, GCP',
            'Docker & Containerization',
            'CI/CD Pipelines',
            'Cloud Deployment',
            'System Monitoring',
            'Performance Optimization',
            'Terraform',
        ],
    },
] as const;

export type CapabilityKey = (typeof capabilities)[number]['key'];

export function skillsFor(key: CapabilityKey): string[] {
    return [...(capabilities.find((c) => c.key === key)?.skills ?? [])];
}

export const workProcess = [
    { title: 'Discover', body: 'Learn the problem, the users and the constraints, then agree the scope.' },
    { title: 'Design', body: 'Design the screens, the system and the points where a person approves.' },
    { title: 'Build', body: 'Ship in small steps so you see working software early and often.' },
    { title: 'Launch', body: 'Test, deploy to production and hand over the code and documentation.' },
] as const;

/**
 * Per-page metadata. A page that sets its own openGraph replaces the root one entirely,
 * so the shared OG image, URL and Twitter tags are set here for every page.
 */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }) {
    const fullTitle = `${title} | ${site.name}`;
    const images = ['/opengraph-image'];
    return {
        title,
        description,
        alternates: { canonical: path },
        openGraph: { type: 'website' as const, url: path, siteName: site.name, title: fullTitle, description, images },
        twitter: { card: 'summary_large_image' as const, title: fullTitle, description, images },
    };
}
