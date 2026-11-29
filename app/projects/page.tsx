import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import { readStore } from '@/lib/server-store';
import SafeImage from '@/components/SafeImage';
import ProjectsFilterClient from '@/components/ProjectsFilterClient';
import EnquiryForm from '@/components/EnquiryForm';
import { Reveal } from '@/components/MotionPrimitives';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'New Projects in Jaipur — Residential, Plotted & Commercial',
  description:
    'Explore curated residential, plotted, and commercial project typologies in Jaipur with transparent JDA & RERA approval verification from Property Junction.',
};

export default async function ProjectsPage() {
  const store = await readStore();
  const brand = store.brandConfig;

  return (
    <div className="bg-[#F7F5F0] min-h-screen pt-[72px]">
      <section className="relative bg-[#101B2D] text-white py-14 lg:py-18 border-b border-white/10 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <SafeImage
            src="/images/jaipur-residential-enclave.jpg"
            alt="Master-planned Jaipur residential enclave"
            sizes="100vw"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#101B2D] via-[#101B2D]/92 to-[#101B2D]/80" />
        <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 space-y-4">
          <nav aria-label="Breadcrumb" className="text-xs text-white/60 flex items-center gap-2">
            <Link href="/" className="hover:text-[#C5A46D]">
              Home
            </Link>
            <span>/</span>
            <span className="text-white/90">New Projects</span>
          </nav>
          <p className="text-xs text-[#C5A46D] tracking-[0.16em] uppercase">
            Development Advisory · Jaipur
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[54px] font-semibold text-white">
            Residential &amp; Commercial Projects
          </h1>
          <p className="text-sm sm:text-base text-white/75 max-w-3xl leading-relaxed">
            Property Junction prioritizes verified JDA &amp; RERA approved projects
            wherever applicable. The showcases below illustrate the residential, plotted,
            and commercial typologies we advise on across Jaipur—contact us for current
            verified project dossiers and Rajasthan RERA registration records.
          </p>
        </div>
      </section>

      {/* Verification Protocol Strip */}
      <section className="bg-white border-b border-[#D9D4CA]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#101B2D]">
          <div className="flex items-start sm:items-center gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[#C5A46D] shrink-0 mt-0.5 sm:mt-0" />
            <span>
              <strong>Approval Transparency Protocol:</strong> Statutory JDA patta, 90A
              conversion, and Rajasthan RERA filings are verified individually on each live
              shortlisted project prior to client commitment.
            </span>
          </div>
          <a
            href="#project-enquiry-form"
            className="text-[#9A7A43] font-semibold hover:underline whitespace-nowrap shrink-0"
          >
            Request Live Dossier
          </a>
        </div>
      </section>

      {/* Interactive Filterable Projects Showcase */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 py-14 lg:py-20">
        <ProjectsFilterClient projects={store.projects} brand={brand} />
      </section>

      {/* Project Enquiry Form */}
      <section
        id="project-enquiry-form"
        className="bg-white border-t border-[#D9D4CA] py-16 lg:py-20"
      >
        <Reveal className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs text-[#9A7A43] tracking-[0.14em] uppercase">
              Verified Approvals First
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#101B2D]">
              Request Live Verified Jaipur Projects
            </h2>
            <p className="text-sm text-[#575757] leading-relaxed">
              We do not publish unverified developer claims. Tell us your preferred Jaipur
              corridor and project type, and we will share current projects along with
              official JDA &amp; Rajasthan RERA verification details.
            </p>
          </div>
          <div className="lg:col-span-7 bg-[#F7F5F0] border border-[#D9D4CA] p-7 sm:p-8">
            <EnquiryForm
              defaultType="Project Enquiry"
              showExtraFields
              heading="Project Dossier Request"
            />
          </div>
        </Reveal>
      </section>
    </div>
  );
}
