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
        linkedin: 'https://www.linkedin.com/in/hubert-idoko-47b817342',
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

export const capabilities = [
    {
        key: 'ai',
        title: 'AI & Machine Learning',
        summary: 'Models trained on real data, deployed and monitored, plus LLM features with a person in charge of what matters.',
        skills: ['Machine learning', 'Deep learning', 'NLP', 'Computer vision', 'Recommendation systems', 'MLOps', 'Model deployment & monitoring'],
    },
    {
        key: 'data',
        title: 'Data Solutions',
        summary: 'Pipelines, warehouses and reporting, so the numbers come from one source you can trust.',
        skills: ['Data engineering', 'ETL / ELT pipelines', 'SQL & NoSQL', 'Data warehousing', 'Big data processing', 'Business intelligence'],
    },
    {
        key: 'fullstack',
        title: 'Full-Stack Web',
        summary: 'Frontend, backend and APIs for web products that are fast, secure and ready to grow.',
        skills: ['Next.js & React', 'TypeScript', 'REST & GraphQL APIs', 'Postgres & Supabase', 'Auth & access control', 'System design'],
    },
    {
        key: 'mobile',
        title: 'Mobile Apps',
        summary: 'iOS and Android apps, from first screen to the Google Play listing.',
        skills: ['Flutter', 'React Native & Expo', 'Offline-first data', 'Push notifications', 'Play Store releases'],
    },
    {
        key: 'cloud',
        title: 'Cloud & DevOps',
        summary: 'Infrastructure, CI/CD and monitoring on AWS, Azure or Google Cloud.',
        skills: ['AWS, Azure, GCP', 'Docker', 'CI/CD pipelines', 'Terraform', 'Monitoring & performance'],
    },
] as const;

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
