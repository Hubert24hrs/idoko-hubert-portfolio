import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function NotFound() {
    return (
        <>
            <Header />
            <main
                id="main-content"
                className="container"
                style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '1.25rem', padding: '4rem 1.25rem' }}
            >
                <p className="eyebrow">404</p>
                <h1 style={{ fontSize: 'var(--text-4xl)', maxWidth: '16ch' }}>This page doesn&apos;t exist.</h1>
                <p style={{ maxWidth: '32rem' }}>It may have moved, or the link may be wrong. Try the work page or head home.</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                    <Link href="/" className="btn btn-primary">
                        <ArrowLeft aria-hidden="true" /> Back home
                    </Link>
                    <Link href="/projects" className="btn btn-secondary">
                        See my work
                    </Link>
                </div>
            </main>
            <Footer showCta={false} />
        </>
    );
}
