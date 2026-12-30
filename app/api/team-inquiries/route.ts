import { NextResponse } from 'next/server';
import { getDb } from '../../lib/db';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function readString(value: unknown, maxLength: number): string | null {
  if (typeof value !== 'string') return null;
  const normalized = value.trim();
  return normalized.length > 0 && normalized.length <= maxLength ? normalized : null;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: 'The inquiry must be valid JSON.' }, { status: 400 });
  }

  if (!isRecord(body)) {
    return NextResponse.json({ ok: false, message: 'Inquiry details are required.' }, { status: 400 });
  }

  const name = readString(body.name, 120);
  const email = readString(body.email, 254);
  const phone = readString(body.phone, 40);
  const company = typeof body.company === 'string' ? body.company.trim().slice(0, 160) : '';
  const service = readString(body.service, 80);
  const message = readString(body.message, 2000);

  if (!name) return NextResponse.json({ ok: false, message: 'Enter your name.' }, { status: 400 });
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, message: 'Enter a valid email address.' }, { status: 400 });
  }
  if (!phone) return NextResponse.json({ ok: false, message: 'Enter a phone or WhatsApp number.' }, { status: 400 });
  if (!service) return NextResponse.json({ ok: false, message: 'Choose how we can help.' }, { status: 400 });
  if (!message) return NextResponse.json({ ok: false, message: 'Add the travel details you would like us to discuss.' }, { status: 400 });

  try {
    const sql = getDb();
    await sql`
      CREATE TABLE IF NOT EXISTS team_inquiries (
        id BIGSERIAL PRIMARY KEY,
        customer_name TEXT NOT NULL,
        customer_email TEXT NOT NULL,
        customer_phone TEXT NOT NULL,
        company TEXT,
        service TEXT NOT NULL,
        message TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'new',
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `;
    const rows = await sql`
      INSERT INTO team_inquiries (customer_name, customer_email, customer_phone, company, service, message)
      VALUES (${name}, ${email}, ${phone}, ${company || null}, ${service}, ${message})
      RETURNING id
    `;
    return NextResponse.json({ ok: true, message: 'Inquiry received', reference: `PLT-${rows[0].id}` });
  } catch (error) {
    console.error('Unable to save team inquiry', error);
    return NextResponse.json({ ok: false, message: 'Unable to save your inquiry. Please try again shortly.' }, { status: 500 });
  }
}
