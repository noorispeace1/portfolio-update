import { NextRequest, NextResponse } from 'next/server';
import { contactSchema } from '@/lib/contactSchema';
import { checkRateLimit } from '@/lib/rateLimit';
import { readMessages, saveContactMessage } from '@/lib/messageStore';
import type { ApiResponse } from '@/types/portfolio';

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return req.headers.get('x-real-ip') || 'unknown';
}

export async function POST(req: NextRequest): Promise<NextResponse<ApiResponse>> {
  try {
    const ip = getClientIp(req);
    const rate = checkRateLimit(ip, 5, 15 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          success: false,
          message: 'Too many requests. Please wait a few minutes before sending another message.',
        },
        { status: 429 }
      );
    }

    const body: unknown = await req.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: 'Please fix the highlighted fields and try again.',
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const saved = await saveContactMessage(parsed.data, ip);

    return NextResponse.json(
      {
        success: true,
        message: 'Message received! Thank you for reaching out — I will get back to you soon.',
        data: {
          id: saved.id,
          createdAt: saved.createdAt,
          emailed: saved.emailed,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error('POST /api/contact error:', err);
    return NextResponse.json(
      {
        success: false,
        message: 'Unable to process your message right now. Please try again later.',
      },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest): Promise<NextResponse<ApiResponse>> {
  const adminKey = process.env.ADMIN_API_KEY;
  const providedKey = req.headers.get('x-admin-key');
  const messages = await readMessages();

  if (adminKey && providedKey === adminKey) {
    return NextResponse.json({
      success: true,
      data: {
        total: messages.length,
        messages,
      },
    });
  }

  return NextResponse.json({
    success: true,
    data: {
      total: messages.length,
    },
  });
}
