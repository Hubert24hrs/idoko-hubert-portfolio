
import { NextRequest, NextResponse } from 'next/server';
import { getMessages, createMessage, markMessageRead, deleteMessage } from '@/lib/data-service';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { clientIp, rateLimit } from '@/lib/rate-limit';

// GET: Admin only
export async function GET() {
    const session = await auth();
    if (!session?.user?.email) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const messages = await getMessages();
    return NextResponse.json({ messages });
}

// POST: Public (Contact Form)
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function clean(value: unknown, max: number): string {
    return typeof value === 'string' ? value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max) : '';
}

export async function POST(request: NextRequest) {
    const limit = rateLimit(`messages:${clientIp(request.headers)}`, 5, 10 * 60 * 1000);
    if (!limit.ok) {
        return NextResponse.json(
            { error: 'Too many messages. Please try again later.' },
            { status: 429, headers: { 'Retry-After': String(limit.retryAfter) } }
        );
    }

    let data: Record<string, unknown>;
    try {
        data = await request.json();
    } catch {
        return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
    }

    // Honeypot field: people never see it, so a value means a bot. Pretend it worked.
    if (clean(data.website, 200)) {
        return NextResponse.json({ success: true }, { status: 201 });
    }

    const name = clean(data.name, 100);
    const email = clean(data.email, 200).toLowerCase();
    const subject = clean(data.subject, 150) || 'No Subject';
    const message = clean(data.message, 5000);

    if (!name || !email || !message) {
        return NextResponse.json({ error: 'Name, email and message are required.' }, { status: 400 });
    }
    if (!EMAIL_RE.test(email)) {
        return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }
    if (message.length < 10) {
        return NextResponse.json({ error: 'Please write a little more in your message.' }, { status: 400 });
    }

    if (!prisma) {
        // No database configured: say so plainly so the form can offer email instead
        return NextResponse.json({ error: 'The contact form is temporarily unavailable.' }, { status: 503 });
    }

    try {
        await createMessage({ name, email, subject, message });
        return NextResponse.json({ success: true }, { status: 201 });
    } catch {
        return NextResponse.json({ error: 'Failed to send message.' }, { status: 500 });
    }
}

// PUT: Admin only (Mark as read)
export async function PUT(request: NextRequest) {
    const session = await auth();
    if (!session?.user?.email) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const data = await request.json();
        if (!data.id) {
            return NextResponse.json({ error: 'Message ID is required' }, { status: 400 });
        }

        const updated = await markMessageRead(data.id);
        return NextResponse.json({ message: updated });
    } catch {
        return NextResponse.json({ error: 'Failed to update message' }, { status: 500 });
    }
}

// DELETE: Admin only
export async function DELETE(request: NextRequest) {
    const session = await auth();
    if (!session?.user?.email) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
        return NextResponse.json({ error: 'Message ID is required' }, { status: 400 });
    }

    const success = await deleteMessage(id);
    return NextResponse.json({ success });
}
