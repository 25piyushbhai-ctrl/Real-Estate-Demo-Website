'use client';

import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import SafeImage from './SafeImage';
import { LUXURY_EASE } from './MotionPrimitives';
import { buildWhatsAppUrl } from '@/lib/property-utils';
import type { BrandConfig, ProjectItem } from '@/lib/types';

const PROJECT_CATEGORIES: Array<ProjectItem['category'] | 'All'> = [
  'All',
  'Residential',
  'Plotted Development',
  'Commercial',
];

export default function ProjectsFilterClient({
  projects,
  brand,
}: {
  projects: ProjectItem[];
  brand: BrandConfig;
}) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectItem['category'] | 'All'>(
    'All'
  );

  const visibleProjects = useMemo(() => {
    if (selectedCategory === 'All') return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  return (
    <div className="space-y-10">
      {/* Category Filter Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#D9D4CA]">
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2"
        >
          {PROJECT_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`relative px-4 py-2 text-xs font-semibold border transition-colors rounded-[2px] ${
                  active
                    ? 'bg-[#101B2D] text-[#C5A46D] border-[#101B2D]'
                    : 'bg-white text-[#575757] border-[#D9D4CA] hover:border-[#101B2D] hover:text-[#101B2D]'
                }`}
              >
                {cat === 'All' ? `All Developments (${projects.length})` : cat}
              </button>
            );
          })}
        </div>
        <p className="text-xs text-[#575757] tabular-nums">
          Showing <strong className="text-[#101B2D]">{visibleProjects.length}</strong>{' '}
          {visibleProjects.length === 1 ? 'showcase' : 'showcases'}
        </p>
      </div>

      {/* Animated Project Cards */}
      <AnimatePresence mode="popLayout">
        <div className="space-y-10">
          {visibleProjects.map((project, idx) => {
            const waUrl = buildWhatsAppUrl(
              brand.whatsappDigits,
              `Hello ${brand.representativeName}, I would like verified project details and JDA/RERA documentation for developments similar to "${project.name}" in ${project.locality}.`
            );

            return (
              <motion.article
                layout
                key={project.id}
                id={project.slug}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: LUXURY_EASE }}
                className="group bg-white border border-[#D9D4CA] hover:border-[#C5A46D] transition-colors grid grid-cols-1 lg:grid-cols-12 overflow-hidden"
              >
                <div
                  className={`lg:col-span-6 relative min-h-[300px] lg:min-h-[430px] bg-[#101B2D] overflow-hidden ${
                    idx % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <SafeImage
                    src={project.image}
                    alt={`${project.name} in ${project.locality}`}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101B2D]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-white">
                    <span className="font-medium tracking-wide">{project.category}</span>
                    {project.isSample && (
                      <span className="text-[#E6CFA5]">Illustrative Concept</span>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <p className="flex items-center gap-1.5 text-xs text-[#9A7A43] font-medium">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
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
              </motion.article>
            );
          })}
        </div>
      </AnimatePresence>
    </div>
  );
}
