import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Check, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import { readStore } from '@/lib/server-store';
import { buildWhatsAppUrl } from '@/lib/property-utils';
import SafeImage from '@/components/SafeImage';
import EnquiryForm from '@/components/EnquiryForm';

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
      <section className="bg-[#101B2D] text-white py-14 lg:py-16 border-b border-white/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-4">
          <nav aria-label="Breadcrumb" className="text-xs text-white/60 flex items-center gap-2">
            <Link href="/" className="hover:text-[#C5A46D]">
              Home
            </Link>
            <span>/</span>
            <span className="text-white/90">New Projects</span>
          </nav>
          <p className="text-xs text-[#C5A46D] tracking-[0.14em] uppercase">
            Development Advisory · Jaipur
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-white">
            Residential &amp; Commercial Projects
          </h1>
          <p className="text-sm sm:text-base text-white/75 max-w-3xl leading-relaxed">
            Property Junction prioritizes verified JDA &amp; RERA approved projects
            wherever applicable. The showcases below illustrate the residential, plotted,
            and commercial typologies we advise on across Jaipur—contact us for current
            verified project dossiers and RERA registration numbers.
          </p>
        </div>
      </section>

      {/* Projects List */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 py-14 lg:py-20 space-y-10">
        {store.projects.map((project, idx) => {
          const waUrl = buildWhatsAppUrl(
            brand.whatsappDigits,
            `Hello ${brand.representativeName}, I would like verified project details and JDA/RERA documentation for developments similar to "${project.name}" in ${project.locality}.`
          );

          return (
            <article
              key={project.id}
              id={project.slug}
              className="bg-white border border-[#D9D4CA] grid grid-cols-1 lg:grid-cols-12 overflow-hidden"
            >
              <div
                className={`lg:col-span-6 relative min-h-[300px] lg:min-h-[420px] bg-[#101B2D] ${
                  idx % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <SafeImage
                  src={project.image}
                  alt={`${project.name} in ${project.locality}`}
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101B2D]/75 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-white">
                  <span>{project.category}</span>
                  {project.isSample && (
                    <span className="text-[#E6CFA5]">Illustrative Concept Showcase</span>
                  )}
                </div>
              </div>

              <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <p className="flex items-center gap-1.5 text-xs text-[#9A7A43]">
                    <MapPin className="w-3.5 h-3.5" />
                    {project.locality} · {project.configuration}
                  </p>
                  <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#101B2D]">
                    {project.name}
                  </h2>
                  <p className="text-xs text-[#858585]">{project.developerNote}</p>
                  <p className="text-sm sm:text-base text-[#444] leading-relaxed">
                    {project.summary}
                  </p>

                  <div className="p-4 bg-[#F7F5F0] border border-[#E8E3DA] flex items-start gap-2.5 text-xs text-[#101B2D] leading-relaxed">
                    <ShieldCheck className="w-4 h-4 text-[#C5A46D] shrink-0 mt-0.5" />
                    <span>{project.approvalNote}</span>
                  </div>

                  <ul className="space-y-2 pt-2 text-sm text-[#444]">
                    {project.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#C5A46D] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-3 pt-4 border-t border-[#E8E3DA]">
                  <a
                    href="#project-enquiry-form"
                    className="px-6 py-2.5 bg-[#101B2D] text-white text-xs font-semibold hover:bg-[#1e2f4a] transition-colors rounded-[2px]"
                  >
                    Request Verified Dossier
                  </a>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 border border-[#101B2D] text-[#101B2D] text-xs font-semibold hover:bg-[#101B2D] hover:text-white transition-colors rounded-[2px]"
                  >
                    <MessageCircle className="w-3.5 h-3.5" /> WhatsApp Enquiry
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* Project Enquiry Form */}
      <section
        id="project-enquiry-form"
        className="bg-white border-t border-[#D9D4CA] py-16 lg:py-20"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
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
        </div>
      </section>
    </div>
  );
}
