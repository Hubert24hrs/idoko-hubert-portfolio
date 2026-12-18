'use client';

import { useState, type FormEvent } from 'react';
import { CheckCircle2, Loader2, Send } from 'lucide-react';
import styles from './ContactForm.module.css';

type Status = { state: 'idle' | 'sending' | 'sent' } | { state: 'error'; message: string };

const topics = ['A new project', 'AI or ML work', 'A mobile app', 'A web platform', 'Something else'];

export default function ContactForm({ email }: { email: string }) {
    const [status, setStatus] = useState<Status>({ state: 'idle' });
    const [draft, setDraft] = useState<{ subject: string; message: string }>({ subject: '', message: '' });

    async function onSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const form = e.currentTarget;
        const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
        setDraft({ subject: data.subject, message: data.message });
        setStatus({ state: 'sending' });

        try {
            const res = await fetch('/api/messages', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });
            if (res.ok) {
                form.reset();
                setStatus({ state: 'sent' });
                return;
            }
            const body = await res.json().catch(() => ({}));
            setStatus({ state: 'error', message: body.error || 'Your message could not be sent.' });
        } catch {
            setStatus({ state: 'error', message: 'Your message could not be sent. Check your connection.' });
        }
    }

    if (status.state === 'sent') {
        return (
            <div className={styles.success} role="status">
                <CheckCircle2 aria-hidden="true" />
                <h2>Thanks, your message is on its way.</h2>
                <p>I read every message and will get back to you by email.</p>
                <button type="button" className="btn btn-secondary" onClick={() => setStatus({ state: 'idle' })}>
                    Send another message
                </button>
            </div>
        );
    }

    const mailto = `mailto:${email}?subject=${encodeURIComponent(draft.subject || 'Project enquiry')}&body=${encodeURIComponent(draft.message)}`;

    return (
        <form className={styles.form} onSubmit={onSubmit}>
            <div className={styles.row}>
                <label className={styles.field}>
                    <span>Name</span>
                    <input name="name" type="text" autoComplete="name" required maxLength={100} />
                </label>
                <label className={styles.field}>
                    <span>Email</span>
                    <input name="email" type="email" autoComplete="email" required maxLength={200} />
                </label>
            </div>
            <label className={styles.field}>
                <span>What is it about?</span>
                <select name="subject" defaultValue={topics[0]}>
                    {topics.map((t) => (
                        <option key={t}>{t}</option>
                    ))}
                </select>
            </label>
            <label className={styles.field}>
                <span>Message</span>
                <textarea
                    name="message"
                    rows={6}
                    required
                    minLength={10}
                    maxLength={5000}
                    placeholder="Tell me about the project, the timeline and anything I should know."
                />
            </label>
            {/* Honeypot: hidden from people, often filled in by bots */}
            <div className={styles.honeypot} aria-hidden="true">
                <label>
                    Leave this empty
                    <input name="website" type="text" tabIndex={-1} autoComplete="off" />
                </label>
            </div>

            {status.state === 'error' && (
                <p className={styles.error} role="alert">
                    {status.message} You can also <a href={mailto}>email me directly</a>.
                </p>
            )}

            <button type="submit" className="btn btn-primary" disabled={status.state === 'sending'}>
                {status.state === 'sending' ? (
                    <>
                        <Loader2 className="spinning" aria-hidden="true" /> Sending…
                    </>
                ) : (
                    <>
                        Send message <Send aria-hidden="true" />
                    </>
                )}
            </button>
        </form>
    );
}
