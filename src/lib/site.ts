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
        'AI & ML engineer, full-stack developer and founder of Faberon Groups Technologies Limited. For over 8 years I have turned data and ideas into production software, from machine learning pipelines to apps people use every day.',
    yearsExperience: 'over 8 years',
    yearsExperienceShort: '8+',
    location: 'Lagos, Nigeria',
    email: 'hubert@idokohubert.com',
    // Same number for calls and WhatsApp
    phone: { display: '+234 703 028 8378', tel: '+2347030288378' },
    whatsapp: {
        number: '+234 703 028 8378',
        // wa.me wants the number without + or spaces; the text pre-fills the first message
        url: `https://wa.me/2347030288378?text=${encodeURIComponent("Hi Hubert, I'd like to talk about a project.")}`,
    },
    // Drives the "Available for new projects" badge
    availableForWork: true,
    company: {
        name: 'Faberon Groups Technologies Limited',
        // The full registered name is used everywhere it is shown
        shortName: 'Faberon Groups Technologies Limited',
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

/** What a client can hire me for. Offers only, no prices or turnaround promises. */
export const services = [
    {
        key: 'mvp',
        title: 'Launch your product',
        body: 'From a rough idea to a live web platform or app: product design, frontend, backend, payments and launch.',
        points: ['Product and UX design', 'Web, Android and iOS', 'Auth, payments and admin', 'Launch and handover'],
    },
    {
        key: 'ai',
        title: 'Put AI to work',
        body: 'Assistants, vision and recommendations built into your product, with a person in charge of the decisions that matter.',
        points: ['LLM assistants and search', 'Computer vision and OCR', 'Recommendation systems', 'Evaluation and monitoring'],
    },
    {
        key: 'mobile',
        title: 'Ship a mobile app',
        body: 'One codebase for Android and iOS in Flutter or React Native, taken all the way to the Google Play listing.',
        points: ['Flutter or React Native', 'Offline-first data', 'Push notifications', 'Store release and updates'],
    },
    {
        key: 'data',
        title: 'Data and cloud foundations',
        body: 'Pipelines, dashboards and infrastructure that keep your numbers right and your product online.',
        points: ['ETL pipelines and warehouses', 'Dashboards and reporting', 'CI/CD and Docker', 'AWS, Azure or GCP'],
    },
] as const;

/** Reasons to work with me. Each one is backed by something on this site. */
export const reasons = [
    {
        title: 'One engineer, model to app store',
        body: 'AI, backend, web and mobile in one person, so nothing gets lost between specialists and you have one person to talk to.',
    },
    {
        title: 'Shipped, not just prototyped',
        body: 'Four apps live on Google Play and production web platforms in use today. I take work all the way to launch.',
    },
    {
        title: 'A founder who thinks about the business',
        body: 'I run Faberon Groups Technologies Limited and build our own products, so I weigh every feature against cost, time and what users need.',
    },
    {
        title: 'Working hours that overlap',
        body: 'Based in Lagos on West Africa Time (UTC+1): the same working day as the UK and Europe, with overlap into US mornings.',
    },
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
