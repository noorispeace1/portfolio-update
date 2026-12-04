"use client";
import React, { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { FaGithub, FaLinkedin, FaYoutube, FaCode } from 'react-icons/fa';
import type { ContactPayload } from '@/types/portfolio';
import { contactSchema } from '@/lib/contactSchema';

const WEB3FORMS_ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || 'a9edecd3-9cdf-48ce-adb4-a2e4e2f49a3b';

interface Web3FormsResponse {
  success: boolean;
  message?: string;
}

const INITIAL_FORM: ContactPayload = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const Contact = () => {
  const [form, setForm] = useState<ContactPayload>(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [statusType, setStatusType] = useState<'idle' | 'success' | 'error'>('idle');
  const [submitting, setSubmitting] = useState<boolean>(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setFieldErrors({});
    setStatusMessage('');
    setStatusType('idle');

    const parsed = contactSchema.safeParse(form);
    if (!parsed.success) {
      setStatusType('error');
      setStatusMessage('Please fix the highlighted fields and try again.');
      setFieldErrors(parsed.error.flatten().fieldErrors);
      setSubmitting(false);
      return;
    }

    try {
      const formData = new FormData(e.currentTarget);
      formData.set('access_key', WEB3FORMS_ACCESS_KEY);
      formData.set('from_name', parsed.data.name);

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });
      const data = (await response.json()) as Web3FormsResponse;

      if (!response.ok || !data.success) {
        setStatusType('error');
        setStatusMessage(data.message || 'Something went wrong. Please try again.');
        return;
      }

      // Also archive a copy in the local Next.js backend
      void fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      }).catch(() => {});

      setStatusType('success');
      setStatusMessage('Message sent successfully! Your message has been delivered to my Gmail.');
      setForm(INITIAL_FORM);
    } catch {
      setStatusType('error');
      setStatusMessage('Network error while sending message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 pt-20 sm:pt-32 pb-16 sm:pb-20">
      <div className="flex flex-col items-center mb-16">
        <div className="px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-[10px] sm:text-xs font-bold tracking-widest uppercase text-primary mb-4 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          GET IN TOUCH
        </div>
        <h2 className="text-4xl md:text-5xl font-black font-display text-transparent bg-clip-text bg-gradient-to-r from-white to-[#d4bfff]">
          Let&apos;s Connect
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        {/* Left Side */}
        <div className="space-y-8">
          <div>
            <h4 className="text-[10px] sm:text-xs font-bold tracking-widest text-primary uppercase mb-3">
              Get in touch
            </h4>
            <h3 className="text-3xl sm:text-4xl md:text-[2.75rem] font-display font-bold text-on-surface mb-4 leading-[1.1] tracking-tight">
              Let&apos;s build something <span className="text-primary">great</span> together.
            </h3>
            <p className="text-on-surface-variant text-sm sm:text-base max-w-md leading-relaxed">
              My inbox is always open. Whether you have a question or just want to say hi, I&apos;ll get back to you!
            </p>
          </div>

          <div className="space-y-4">
            <a
              href="mailto:ahosanulhaquenoor@gmail.com"
              className="flex items-center gap-4 sm:gap-5 p-4 sm:p-5 rounded-2xl bg-[#120822]/80 border border-on-surface/10 hover:border-primary/40 transition-all group"
            >
              <div className="w-10 h-10 shrink-0 rounded-xl bg-[#1a0b33] border border-white/5 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-[18px]">mail</span>
              </div>
              <div className="min-w-0">
                <p className="text-[10px] text-on-surface-variant uppercase tracking-widest font-bold mb-1">Email</p>
                <p className="text-xs sm:text-sm font-semibold text-on-surface tracking-wide break-all group-hover:text-primary transition-colors">
                  ahosanulhaquenoor@gmail.com
                </p>
              </div>
            </a>

            <a
              href="tel:+8801851600159"
              className="flex items-center gap-5 p-5 rounded-2xl bg-[#120822]/80 border border-on-surface/10 hover:border-primary/40 transition-all group"
            >
              <div className="w-10 h-10 rounded-xl bg-[#1a0b33] border border-white/5 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-[18px]">call</span>
              </div>
              <div>
                <p className="text-[10px] text-on-surface-variant uppercase tracking-widest font-bold mb-1">Phone</p>
                <p className="text-xs sm:text-sm font-semibold text-on-surface tracking-wide group-hover:text-primary transition-colors">
                  +8801851600159
                </p>
              </div>
            </a>

            <a
              href="https://maps.google.com/?q=Khulna,Bangladesh"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-5 p-5 rounded-2xl bg-[#120822]/80 border border-on-surface/10 hover:border-primary/40 transition-all group"
            >
              <div className="w-10 h-10 rounded-xl bg-[#1a0b33] border border-white/5 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-[18px]">location_on</span>
              </div>
              <div>
                <p className="text-[10px] text-on-surface-variant uppercase tracking-widest font-bold mb-1">Location</p>
                <p className="text-xs sm:text-sm font-semibold text-on-surface tracking-wide group-hover:text-primary transition-colors">
                  Khulna, Bangladesh
                </p>
              </div>
            </a>
          </div>

          <div>
            <h4 className="text-[10px] font-bold tracking-widest text-on-surface-variant uppercase mb-4 mt-8">
              Find me on
            </h4>
            <div className="flex flex-wrap gap-3">
              {[
                { icon: <FaGithub />, name: 'GitHub', link: 'https://github.com/noorispeace1' },
                { icon: <FaLinkedin />, name: 'LinkedIn', link: 'https://www.linkedin.com/in/ahosanul-haque-noor-b4a02b2a5' },
                { icon: <FaYoutube />, name: 'YouTube', link: 'https://www.youtube.com/@AhosanulHaqueNoor-j5i' },
                { icon: <FaCode />, name: 'LeetCode', link: 'https://leetcode.com/' },
              ].map((social) => (
                <Link
                  key={social.name}
                  href={social.link}
                  target="_blank"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#120822] border border-on-surface/10 text-on-surface-variant hover:text-white hover:border-primary/50 transition-all text-xs font-semibold tracking-wide"
                >
                  {social.icon}
                  {social.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side Form */}
        <div>
          <div className="bg-[#120822] rounded-[1.5rem] p-6 sm:p-8 border border-white/5 shadow-xl h-full flex flex-col">
            <h3 className="text-lg font-bold text-on-surface mb-6 flex items-center gap-3 tracking-wide">
              <span className="w-8 h-8 rounded-lg bg-[#1a0b33] border border-white/5 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-[16px]">mail</span>
              </span>
              Send me a message
            </h3>

            {statusMessage && (
              <div
                className={`mb-5 px-4 py-3 rounded-xl border text-xs sm:text-sm font-medium ${
                  statusType === 'success'
                    ? 'bg-emerald-500/15 border-emerald-400/35 text-emerald-300'
                    : 'bg-red-500/15 border-red-400/35 text-red-300'
                }`}
              >
                {statusMessage}
              </div>
            )}

            <form className="space-y-5 flex-1 flex flex-col" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <input
                    name="name"
                    value={form.name}
                    onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                    className="w-full bg-[#1a0b33] border border-white/5 rounded-xl px-5 py-3.5 text-sm text-on-surface placeholder:text-on-surface-variant/50 focus:ring-1 focus:ring-primary focus:border-primary transition-all outline-none"
                    placeholder="Your Name"
                    type="text"
                    required
                  />
                  {fieldErrors.name?.[0] && (
                    <p className="text-[11px] text-red-400 mt-1">{fieldErrors.name[0]}</p>
                  )}
                </div>
                <div>
                  <input
                    name="email"
                    value={form.email}
                    onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                    className="w-full bg-[#1a0b33] border border-white/5 rounded-xl px-5 py-3.5 text-sm text-on-surface placeholder:text-on-surface-variant/50 focus:ring-1 focus:ring-primary focus:border-primary transition-all outline-none"
                    placeholder="Your Email"
                    type="email"
                    required
                  />
                  {fieldErrors.email?.[0] && (
                    <p className="text-[11px] text-red-400 mt-1">{fieldErrors.email[0]}</p>
                  )}
                </div>
              </div>

              <div>
                <input
                  name="subject"
                  value={form.subject}
                  onChange={(e) => setForm((prev) => ({ ...prev, subject: e.target.value }))}
                  className="w-full bg-[#1a0b33] border border-white/5 rounded-xl px-5 py-3.5 text-sm text-on-surface placeholder:text-on-surface-variant/50 focus:ring-1 focus:ring-primary focus:border-primary transition-all outline-none"
                  placeholder="Subject"
                  type="text"
                  required
                />
                {fieldErrors.subject?.[0] && (
                  <p className="text-[11px] text-red-400 mt-1">{fieldErrors.subject[0]}</p>
                )}
              </div>

              <div className="flex-1">
                <textarea
                  name="message"
                  value={form.message}
                  onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                  className="w-full h-full min-h-[160px] bg-[#1a0b33] border border-white/5 rounded-xl px-5 py-4 text-sm text-on-surface placeholder:text-on-surface-variant/50 focus:ring-1 focus:ring-primary focus:border-primary transition-all outline-none resize-none"
                  placeholder="Your Message"
                  required
                />
                {fieldErrors.message?.[0] && (
                  <p className="text-[11px] text-red-400 mt-1">{fieldErrors.message[0]}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 rounded-xl bg-[#8a42f5] hover:bg-[#9d60f5] disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold tracking-wide text-sm flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(138,66,245,0.4)] mt-2"
              >
                <span className="material-symbols-outlined text-[18px]">
                  {submitting ? 'progress_activity' : 'send'}
                </span>
                {submitting ? 'Sending...' : 'Send Message →'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
