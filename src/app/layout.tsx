import type { Metadata, Viewport } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import CookieConsent from '@/components/CookieConsent';
import { SITE_URL, site } from '@/lib/site';
import './globals.css';

const body = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-body',
});

const heading = Space_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  weight: ['500', '600', '700'],
  variable: '--font-heading',
});

const description = `${site.name} is an AI & ML engineer, full-stack developer and founder of Faberon Groups Technologies Limited, with ${site.yearsExperience} of experience building machine learning systems, data pipelines, web platforms and mobile apps.`;

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fbfaf7' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0b10' },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${site.name} | AI & ML Engineer and Full-Stack Developer`,
    template: `%s | ${site.name}`,
  },
  description,
  keywords: [
    'Idoko Hubert',
    'AI Engineer',
    'Machine Learning Engineer',
    'Full-Stack Developer',
    'Mobile App Developer',
    'Data Engineer',
    'Next.js Developer',
    'Flutter Developer',
    'Faberon Groups Technologies Limited',
    'Software Engineer Nigeria',
  ],
  authors: [{ name: site.name, url: SITE_URL }],
  creator: site.name,
  publisher: site.name,
  formatDetection: { email: false, address: false, telephone: false },
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: site.name,
    title: `${site.name} | AI & ML Engineer and Full-Stack Developer`,
    description,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.name} | AI & ML Engineer and Full-Stack Developer`,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  category: 'technology',
};

// Structured data: only facts the site can back up
const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    name: site.name,
    givenName: 'Hubert',
    familyName: 'Idoko',
    jobTitle: 'AI & ML Engineer',
    description,
    url: SITE_URL,
    image: `${SITE_URL}/images/profile.jpg`,
    email: `mailto:${site.email}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Lagos', addressCountry: 'NG' },
    sameAs: [site.links.linkedin, site.links.github],
    worksFor: {
      '@type': 'Organization',
      '@id': `${site.company.url}/#organization`,
      name: site.company.name,
      url: site.company.url,
    },
    knowsAbout: [
      'Artificial Intelligence',
      'Machine Learning',
      'Data Engineering',
      'Full-Stack Development',
      'Mobile App Development',
      'Cloud Computing',
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: site.name,
    description,
    publisher: { '@id': `${SITE_URL}/#person` },
    inLanguage: 'en',
  },
];

// Runs before first paint: applies the saved theme (dark by default) and marks JS as available
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t='dark'}var d=document.documentElement;d.setAttribute('data-theme',t);d.classList.add('js')}catch(e){document.documentElement.setAttribute('data-theme','dark')}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" data-scroll-behavior="smooth" className={`${body.variable} ${heading.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
