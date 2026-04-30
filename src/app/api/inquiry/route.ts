import { NextResponse } from 'next/server';

/**
 * Lead capture endpoint.
 *
 * Phase 1: validates input and logs to server console.
 * Phase 2: wire up to Resend (RESEND_API_KEY) or Sanity write client to deliver
 * inquiries to the team. Stub kept intentionally simple so the form on the
 * Contact page works end-to-end out of the box.
 */

type InquiryBody = {
  name?: string;
  email?: string;
  company?: string;
  phone?: string;
  message?: string;
  type?: 'general' | 'quotation' | 'catalogue';
};

export async function POST(request: Request) {
  let body: InquiryBody;
  try {
    body = (await request.json()) as InquiryBody;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const { name, email, message } = body;
  if (!name || !email || !message) {
    return NextResponse.json(
      { error: 'Missing required fields: name, email, message' },
      { status: 400 }
    );
  }

  // Very basic email shape check
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: 'Please provide a valid email address.' },
      { status: 400 }
    );
  }

  const recipient = process.env.INQUIRY_EMAIL_TO;
  const apiKey = process.env.RESEND_API_KEY;

  // If Resend is configured, deliver via API. Otherwise log only.
  if (recipient && apiKey) {
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'ISR Website <inquiry@isrthailand.com>',
          to: [recipient],
          reply_to: email,
          subject: `[ISR Inquiry] ${body.type || 'general'} — ${name}`,
          text: [
            `Name: ${name}`,
            `Email: ${email}`,
            body.company && `Company: ${body.company}`,
            body.phone && `Phone: ${body.phone}`,
            `Type: ${body.type || 'general'}`,
            '',
            'Message:',
            message,
          ]
            .filter(Boolean)
            .join('\n'),
        }),
      });
      if (!res.ok) {
        const text = await res.text();
        console.error('Resend error:', text);
        return NextResponse.json(
          { error: 'Email delivery failed. Please try again later.' },
          { status: 500 }
        );
      }
    } catch (err) {
      console.error('Inquiry delivery exception:', err);
      return NextResponse.json(
        { error: 'Email delivery failed. Please try again later.' },
        { status: 500 }
      );
    }
  } else {
    console.log('[Inquiry received]', { name, email, body });
  }

  return NextResponse.json({ ok: true });
}
