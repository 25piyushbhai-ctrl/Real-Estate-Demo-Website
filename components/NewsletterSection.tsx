'use client';

import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { validateNewsletterEmail } from '@/lib/property-utils';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const check = validateNewsletterEmail(email);
    if (!check.valid) {
      setStatus('error');
      setFeedback(check.error ?? 'Please enter a valid email address.');
      return;
    }

    setStatus('loading');
    setFeedback('');

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = (await res.json()) as { message?: string; error?: string };
      if (!res.ok) {
        setStatus('error');
        setFeedback(data.error ?? 'Unable to subscribe right now.');
        return;
      }
      setStatus('success');
      setFeedback(data.message ?? 'Subscribed to Jaipur Market Briefings.');
      setEmail('');
    } catch {
      setStatus('error');
      setFeedback('Connection issue. Please try again shortly.');
    }
  }

  return (
    <section className="bg-[#17191D] text-white border-t border-white/10">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-2">
            <p className="text-xs text-[#C5A46D] tracking-[0.14em] uppercase">
              Jaipur Market Briefings
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-white">
              Receive Verified Insights on Jaipur Real Estate
            </h2>
            <p className="text-sm text-white/70 max-w-xl">
              Periodic notes on emerging corridors, JDA &amp; RERA documentation updates, and
              selected residential or commercial releases. No spam.
            </p>
          </div>

          <div className="lg:col-span-6">
            {status === 'success' ? (
              <div className="flex items-start gap-3 p-4 border border-[#C5A46D]/60 bg-white/5 text-sm text-white">
                <CheckCircle2 className="w-5 h-5 text-[#C5A46D] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-medium">{feedback}</p>
                  <p className="text-xs text-white/65">
                    Demonstration preview: no external marketing emails will be sent from
                    this session.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-2.5">
                <div className="flex flex-col sm:flex-row gap-3">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address for Jaipur real estate insights
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="flex-1 px-4 py-3 text-sm bg-white/5 border border-white/20 text-white placeholder:text-white/45 focus:outline-none focus:border-[#C5A46D] rounded-[2px]"
                  />
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#C5A46D] text-[#101B2D] text-sm font-semibold hover:bg-[#d4b681] disabled:opacity-60 transition-colors whitespace-nowrap rounded-[2px]"
                  >
                    {status === 'loading' ? 'Subscribing...' : 'Subscribe'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
                {status === 'error' && feedback ? (
                  <p className="text-xs text-red-400" role="alert">
                    {feedback}
                  </p>
                ) : (
                  <p className="text-[11px] text-white/45">
                    Preview interaction · Connect on WhatsApp (+91 93525 21379) for live
                    Jaipur property alerts.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
