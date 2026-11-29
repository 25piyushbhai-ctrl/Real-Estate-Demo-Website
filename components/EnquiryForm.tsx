'use client';

import React, { useState } from 'react';
import { CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import { useSite } from './SiteContext';
import { buildWhatsAppUrl, validateEnquiryInput } from '@/lib/property-utils';
import type { EnquiryType } from '@/lib/types';

interface EnquiryFormProps {
  defaultType?: EnquiryType;
  propertyRefId?: string;
  propertyTitle?: string;
  defaultLocality?: string;
  heading?: string;
  subheading?: string;
  dark?: boolean;
  showExtraFields?: boolean;
}

export default function EnquiryForm({
  defaultType = 'General Consultation',
  propertyRefId,
  propertyTitle,
  defaultLocality = '',
  heading,
  subheading,
  dark = false,
  showExtraFields = false,
}: EnquiryFormProps) {
  const { brandConfig } = useSite();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [localityPreference, setLocalityPreference] = useState(defaultLocality);
  const [budgetRange, setBudgetRange] = useState('');
  const [message, setMessage] = useState(
    propertyTitle
      ? `I would like to request current availability and schedule a consultation for ${propertyTitle}${
          propertyRefId ? ` (${propertyRefId})` : ''
        }.`
      : ''
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitError('');

    const validation = validateEnquiryInput({
      name,
      phone,
      email,
      message,
      type: defaultType,
    });

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: defaultType,
          name,
          phone,
          email: email || undefined,
          localityPreference: localityPreference || undefined,
          budgetRange: budgetRange || undefined,
          propertyRefId,
          propertyTitle,
          message,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        id?: string;
        error?: string;
        errors?: Record<string, string>;
      };

      if (!res.ok) {
        if (data.errors) setErrors(data.errors);
        setSubmitError(data.error ?? 'Could not submit your enquiry. Please try again.');
        return;
      }

      setSubmittedId(data.id ?? 'confirmed');
      setName('');
      setPhone('');
      setEmail('');
      setBudgetRange('');
      if (!propertyTitle) setMessage('');
    } catch {
      setSubmitError('Network error while sending your enquiry. Please call or WhatsApp us directly.');
    } finally {
      setSubmitting(false);
    }
  }

  const labelClass = dark
    ? 'block text-xs font-medium text-white/80 mb-1.5'
    : 'block text-xs font-medium text-[#17191D] mb-1.5';
  const inputClass = dark
    ? 'w-full px-3.5 py-2.5 text-sm bg-white/5 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-[#C5A46D] rounded-[2px]'
    : 'w-full px-3.5 py-2.5 text-sm bg-[#F7F5F0] border border-[#D9D4CA] text-[#17191D] placeholder:text-[#858585] focus:outline-none focus:border-[#101B2D] focus:bg-white rounded-[2px]';

  if (submittedId) {
    return (
      <div
        className={`p-6 border ${
          dark
            ? 'bg-white/5 border-[#C5A46D]/60 text-white'
            : 'bg-[#F7F5F0] border-[#C5A46D] text-[#101B2D]'
        }`}
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-[#C5A46D] shrink-0 mt-0.5" />
          <div className="space-y-2.5">
            <h4 className="font-editorial text-xl font-semibold">
              Demo Enquiry Recorded
            </h4>
            <p className={`text-sm leading-relaxed ${dark ? 'text-white/80' : 'text-[#444]'}`}>
              Your {defaultType.toLowerCase()} submission was logged inside this website’s
              demonstration session (not emailed externally). To reach{' '}
              {brandConfig.representativeName} directly for a real Jaipur consultation,
              continue via WhatsApp or phone below.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={buildWhatsAppUrl(
                  brandConfig.whatsappDigits,
                  `Hello ${brandConfig.representativeName}, I would like to connect regarding ${defaultType}${
                    propertyRefId ? ` (Ref ${propertyRefId})` : ''
                  } in Jaipur.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#C5A46D] text-[#101B2D] text-xs font-semibold hover:bg-[#d4b681] transition-colors rounded-[2px]"
              >
                <MessageCircle className="w-3.5 h-3.5" /> Send via WhatsApp
              </a>
              <a
                href={`tel:${brandConfig.phoneDisplay.replace(/\s+/g, '')}`}
                className={`inline-flex items-center gap-1.5 px-4 py-2 border text-xs font-semibold transition-colors tabular-nums rounded-[2px] ${
                  dark
                    ? 'border-white/30 text-white hover:border-[#C5A46D]'
                    : 'border-[#101B2D] text-[#101B2D] hover:bg-[#101B2D] hover:text-white'
                }`}
              >
                <Phone className="w-3.5 h-3.5" /> {brandConfig.phoneDisplay}
              </a>
              <button
                type="button"
                onClick={() => setSubmittedId(null)}
                className="text-xs font-medium underline underline-offset-4 hover:text-[#C5A46D]"
              >
                Reset form
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {heading && (
        <div className="space-y-1 pb-1">
          <h3
            className={`font-editorial text-2xl font-semibold ${
              dark ? 'text-white' : 'text-[#101B2D]'
            }`}
          >
            {heading}
          </h3>
          {subheading && (
            <p className={`text-sm ${dark ? 'text-white/70' : 'text-[#575757]'}`}>
              {subheading}
            </p>
          )}
        </div>
      )}

      <div>
        <label htmlFor={`enq-name-${defaultType}`} className={labelClass}>
          Full Name *
        </label>
        <input
          id={`enq-name-${defaultType}`}
          name="name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your full name"
          className={inputClass}
        />
        {errors.name && (
          <p className="text-xs text-red-600 mt-1" role="alert">
            {errors.name}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`enq-phone-${defaultType}`} className={labelClass}>
            Phone / WhatsApp *
          </label>
          <input
            id={`enq-phone-${defaultType}`}
            name="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className={inputClass}
          />
          {errors.phone && (
            <p className="text-xs text-red-600 mt-1" role="alert">
              {errors.phone}
            </p>
          )}
        </div>
        <div>
          <label htmlFor={`enq-email-${defaultType}`} className={labelClass}>
            Email Address
          </label>
          <input
            id={`enq-email-${defaultType}`}
            name="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className={inputClass}
          />
          {errors.email && (
            <p className="text-xs text-red-600 mt-1" role="alert">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      {showExtraFields && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor={`enq-locality-${defaultType}`} className={labelClass}>
              Preferred Jaipur Locality
            </label>
            <select
              id={`enq-locality-${defaultType}`}
              value={localityPreference}
              onChange={(e) => setLocalityPreference(e.target.value)}
              className={inputClass}
            >
              <option value="">Open to recommendations</option>
              <option value="Vaishali Nagar">Vaishali Nagar</option>
              <option value="Mansarovar">Mansarovar</option>
              <option value="Malviya Nagar">Malviya Nagar</option>
              <option value="Jagatpura">Jagatpura</option>
              <option value="Ajmer Road">Ajmer Road</option>
              <option value="Tonk Road">Tonk Road</option>
              <option value="Other Jaipur Locality">Other Jaipur Locality</option>
            </select>
          </div>
          <div>
            <label htmlFor={`enq-budget-${defaultType}`} className={labelClass}>
              Indicative Budget
            </label>
            <input
              id={`enq-budget-${defaultType}`}
              type="text"
              value={budgetRange}
              onChange={(e) => setBudgetRange(e.target.value)}
              placeholder="e.g., ₹80 Lakh – ₹2 Cr"
              className={inputClass}
            />
          </div>
        </div>
      )}

      <div>
        <label htmlFor={`enq-msg-${defaultType}`} className={labelClass}>
          Requirement Details *
        </label>
        <textarea
          id={`enq-msg-${defaultType}`}
          name="message"
          rows={3}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your preferred property type, configuration, and timeline..."
          className={inputClass}
        />
        {errors.message && (
          <p className="text-xs text-red-600 mt-1" role="alert">
            {errors.message}
          </p>
        )}
      </div>

      {submitError && (
        <p className="text-xs text-red-600" role="alert">
          {submitError}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full py-3 px-5 bg-[#C5A46D] text-[#101B2D] font-semibold text-sm tracking-wide hover:bg-[#d4b681] disabled:opacity-60 transition-colors rounded-[2px]"
      >
        {submitting ? 'Recording Request...' : 'Request Private Consultation'}
      </button>

      <p className={`text-[11px] leading-relaxed ${dark ? 'text-white/55' : 'text-[#777]'}`}>
        Demonstration form: entries are recorded locally for preview purposes. For immediate
        live consultations with {brandConfig.representativeName}, call or WhatsApp{' '}
        <span className="tabular-nums font-medium">{brandConfig.phoneDisplay}</span>.
      </p>
    </form>
  );
}
