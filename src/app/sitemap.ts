import type { MetadataRoute } from 'next';
import { getPosts, getProjects } from '@/lib/data-service';
import { absoluteUrl } from '@/lib/site';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const now = new Date();

    const pages: MetadataRoute.Sitemap = [
        { url: absoluteUrl('/'), lastModified: now, changeFrequency: 'weekly', priority: 1 },
        { url: absoluteUrl('/projects'), lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
        { url: absoluteUrl('/about'), lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
        { url: absoluteUrl('/contact'), lastModified: now, changeFrequency: 'yearly', priority: 0.7 },
        { url: absoluteUrl('/blog'), lastModified: now, changeFrequency: 'weekly', priority: 0.6 },
        { url: absoluteUrl('/privacy'), lastModified: now, changeFrequency: 'yearly', priority: 0.2 },
    ];

    const projects = await getProjects(true).catch(() => []);
    const projectPages: MetadataRoute.Sitemap = projects.map((p) => ({
        url: absoluteUrl(`/projects/${p.slug}`),
        lastModified: now,
        changeFrequency: 'monthly',
        priority: 0.8,
    }));

    // Blog posts need the database; skip them quietly when it is not configured
    const posts = await getPosts(true).catch(() => []);
    const postPages: MetadataRoute.Sitemap = posts.map((post) => ({
        url: absoluteUrl(`/blog/${post.slug}`),
        lastModified: now,
        changeFrequency: 'monthly',
        priority: 0.5,
    }));

    return [...pages, ...projectPages, ...postPages];
}
