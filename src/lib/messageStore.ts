import { promises as fs } from 'fs';
import path from 'path';
import os from 'os';
import nodemailer from 'nodemailer';
import type { ContactPayload, StoredContactMessage } from '@/types/portfolio';

const PRIMARY_STORAGE_PATH = path.join(
  /*turbopackIgnore: true*/ process.cwd(),
  'data',
  'messages.json'
);
const FALLBACK_STORAGE_PATH = path.join(os.tmpdir(), 'portfolio-messages.json');

async function resolveStoragePath(): Promise<string> {
  try {
    const dir = path.dirname(PRIMARY_STORAGE_PATH);
    await fs.mkdir(dir, { recursive: true });
    return PRIMARY_STORAGE_PATH;
  } catch {
    return FALLBACK_STORAGE_PATH;
  }
}

export async function readMessages(): Promise<StoredContactMessage[]> {
  for (const filePath of [PRIMARY_STORAGE_PATH, FALLBACK_STORAGE_PATH]) {
    try {
      const raw = await fs.readFile(filePath, 'utf-8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed as StoredContactMessage[];
      }
    } catch {
      // File may not exist yet
    }
  }
  return [];
}

export async function saveContactMessage(
  payload: ContactPayload,
  ip: string
): Promise<StoredContactMessage> {
  const emailed = await sendEmailIfConfigured(payload);
  const entry: StoredContactMessage = {
    id: `msg_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    ...payload,
    createdAt: new Date().toISOString(),
    ip,
    emailed,
  };

  const storagePath = await resolveStoragePath();
  const existing = await readMessages();
  const updated = [entry, ...existing].slice(0, 200);
  await fs.writeFile(storagePath, JSON.stringify(updated, null, 2), 'utf-8');

  return entry;
}

async function sendEmailIfConfigured(payload: ContactPayload): Promise<boolean> {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    return false;
  }

  const port = Number(process.env.SMTP_PORT || 587);
  const receiver = process.env.CONTACT_RECEIVER_EMAIL || user;

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${user}>`,
      to: receiver,
      replyTo: payload.email,
      subject: `[Portfolio] ${payload.subject}`,
      text: `Name: ${payload.name}\nEmail: ${payload.email}\n\n${payload.message}`,
    });

    return true;
  } catch (err) {
    console.warn('SMTP email delivery failed; message saved locally:', err);
    return false;
  }
}
