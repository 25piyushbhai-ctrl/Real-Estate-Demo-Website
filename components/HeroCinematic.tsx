'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import SafeImage from './SafeImage';
import HeroSearchBar from './HeroSearchBar';
import { LUXURY_EASE } from './MotionPrimitives';
import type { Property } from '@/lib/types';

interface HeroCinematicProps {
  properties: Property[];
  representativeName: string;
  whatsappDirectUrl: string;
}

export default function HeroCinematic({
  properties,
  representativeName,
  whatsappDirectUrl,
}: HeroCinematicProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.09]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[94vh] pt-28 pb-12 sm:pb-14 flex flex-col justify-between bg-[#101B2D] text-white overflow-hidden"
    >
      {/* Architectural Twilight Backdrop with Subtle Scroll Parallax & Ken Burns Entry */}
      <motion.div
        style={reduce ? undefined : { y: bgY, scale: bgScale }}
        initial={reduce ? undefined : { scale: 1.07, opacity: 0.88 }}
        animate={reduce ? undefined : { scale: 1.02, opacity: 1 }}
        transition={{ duration: 1.6, ease: LUXURY_EASE }}
        className="absolute inset-0 will-change-transform"
      >
        <SafeImage
          src="/images/hero-jaipur-villa.jpg"
          alt="Contemporary sandstone and glass luxury residence in Jaipur at twilight"
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>

      {/* Architectural Directional Lighting Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#101B2D]/82 via-[#101B2D]/48 to-[#101B2D]/94 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#101B2D]/78 via-[#101B2D]/35 to-transparent pointer-events-none" />

      {/* Main Editorial Content */}
      <div className="relative z-10 max-w-[1360px] w-full mx-auto px-5 sm:px-8 flex-1 flex flex-col justify-center py-8 lg:py-10">
        <div className="max-w-3xl space-y-6">
          <motion.div
            initial={reduce ? undefined : { opacity: 0, y: 14 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.05, ease: LUXURY_EASE }}
            className="flex items-center gap-3"
          >
            <span className="h-[1px] w-8 bg-[#C5A46D]" aria-hidden="true" />
            <p className="text-xs sm:text-[13px] tracking-[0.2em] uppercase text-[#C5A46D] font-medium">
              Property Junction · Jaipur, Rajasthan
            </p>
          </motion.div>

          <motion.h1
            initial={reduce ? undefined : { opacity: 0, y: 20 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.14, ease: LUXURY_EASE }}
            className="font-editorial text-4xl sm:text-5xl lg:text-[64px] leading-[1.05] font-semibold text-white tracking-[-0.015em]"
          >
            Find More Than a Property.{' '}
            <span className="text-[#EFE7D8]">Find Your Place in Jaipur.</span>
          </motion.h1>

          <motion.p
            initial={reduce ? undefined : { opacity: 0, y: 16 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.24, ease: LUXURY_EASE }}
            className="text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl font-normal"
          >
            Discover exceptional properties with a trusted real estate partner. Private
            residential and commercial advisory across Jaipur led directly by{' '}
            {representativeName}.
          </motion.p>

          <motion.div
            initial={reduce ? undefined : { opacity: 0, y: 14 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.34, ease: LUXURY_EASE }}
            className="flex flex-wrap items-center gap-4 pt-1"
          >
            <Link
              href="/properties"
              className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#C5A46D] text-[#101B2D] text-sm font-semibold tracking-wide hover:bg-[#d4b681] transition-colors rounded-[2px] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D]"
            >
              Explore Properties
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 border border-white/40 bg-[#101B2D]/45 backdrop-blur-sm text-white text-sm font-semibold tracking-wide hover:border-[#C5A46D] hover:text-[#C5A46D] transition-colors rounded-[2px] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D]"
            >
              Talk to Our Expert
            </a>
          </motion.div>
        </div>

        {/* Integrated Luxury Search Architecture */}
        <motion.div
          initial={reduce ? undefined : { opacity: 0, y: 24 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.44, ease: LUXURY_EASE }}
          className="mt-10 lg:mt-14 max-w-5xl"
        >
          <HeroSearchBar properties={properties} />
        </motion.div>
      </div>

      {/* Bottom Metadata & Subtle Scroll Cue */}
      <motion.div
        initial={reduce ? undefined : { opacity: 0 }}
        animate={reduce ? undefined : { opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.65, ease: LUXURY_EASE }}
        className="relative z-10 max-w-[1360px] w-full mx-auto px-5 sm:px-8 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-white/70"
      >
        <span className="tracking-wide">
          Luxury Apartments · Residential Villas · Plots · Commercial &amp; Office Advisory
        </span>
        <a
          href="#credibility"
          className="inline-flex items-center gap-2 hover:text-[#C5A46D] transition-colors"
        >
          <span>Scroll to explore</span>
          <motion.span
            animate={reduce ? undefined : { y: [0, 3, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex"
          >
            <ArrowDown className="w-3.5 h-3.5 text-[#C5A46D]" />
          </motion.span>
        </a>
      </motion.div>
    </section>
  );
}
