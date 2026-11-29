'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { Heart, Menu, Phone, X } from 'lucide-react';
import { useSite } from './SiteContext';
import { buildWhatsAppUrl } from '@/lib/property-utils';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/buy', label: 'Buy' },
  { href: '/rent', label: 'Rent' },
  { href: '/commercial', label: 'Commercial' },
  { href: '/projects', label: 'Projects' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const { favorites, compareIds, brandConfig } = useSite();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const mobileOpen = mobileOpenPath === pathname;

  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const solidBar = !isHome || scrolled || mobileOpen;
  const savedTotal = favorites.length;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          solidBar
            ? 'bg-[#101B2D]/95 backdrop-blur-md border-b border-white/10 text-white'
            : 'bg-gradient-to-b from-[#101B2D]/75 via-[#101B2D]/35 to-transparent text-white'
        }`}
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-6">
          {/* Zone 1: Brand Wordmark */}
          <Link
            href="/"
            className="font-editorial text-2xl sm:text-[26px] font-semibold tracking-tight text-white hover:text-[#C5A46D] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A46D]"
          >
            {brandConfig.brandName}
          </Link>

          {/* Zone 2: Primary Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_LINKS.map((item) => {
              const active =
                item.href === '/'
                  ? pathname === '/'
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-1 text-[13.5px] font-medium tracking-[0.02em] whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A46D] ${
                    active ? 'text-[#C5A46D]' : 'text-white/85 hover:text-white'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#C5A46D]"
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action */}
          <div className="hidden lg:flex items-center gap-4 shrink-0">
            <Link
              href="/saved"
              aria-label={`Saved properties (${savedTotal}) and comparison (${compareIds.length})`}
              className="relative inline-flex items-center gap-1.5 text-[13px] font-medium text-white/85 hover:text-[#C5A46D] transition-colors whitespace-nowrap shrink-0 px-2 py-2"
            >
              <Heart className="w-4 h-4" />
              <span className="tabular-nums">
                {savedTotal > 0 ? `Saved (${savedTotal})` : 'Saved'}
              </span>
            </Link>
            <Link
              href="/properties"
              className="inline-flex items-center justify-center px-5 py-2.5 text-[13px] font-semibold tracking-[0.02em] bg-[#C5A46D] text-[#101B2D] hover:bg-[#d4b681] transition-colors duration-200 whitespace-nowrap shrink-0 rounded-[2px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D]"
            >
              Explore Properties
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <Link
              href="/saved"
              aria-label={`Saved properties (${savedTotal})`}
              className="inline-flex items-center justify-center w-11 h-11 text-white/90 hover:text-[#C5A46D] transition-colors"
            >
              <Heart className="w-5 h-5" />
              {savedTotal > 0 && (
                <span className="ml-1 text-xs font-semibold tabular-nums text-[#C5A46D]">
                  {savedTotal}
                </span>
              )}
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpenPath((prev) => (prev === pathname ? null : pathname))}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex items-center justify-center w-11 h-11 text-white hover:text-[#C5A46D] transition-colors"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-30 lg:hidden bg-[#101B2D] pt-[84px] pb-8 px-6 overflow-y-auto flex flex-col justify-between"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-white/10">
              {[
                { href: '/', label: 'Home' },
                { href: '/properties', label: 'All Properties' },
                { href: '/buy', label: 'Buy Property' },
                { href: '/rent', label: 'Rent Property' },
                { href: '/commercial', label: 'Commercial Properties' },
                { href: '/projects', label: 'New Projects' },
                { href: '/saved', label: `Saved & Compare (${savedTotal})` },
                { href: '/insights', label: 'Jaipur Market Insights' },
                { href: '/about', label: 'About Property Junction' },
                { href: '/faq', label: 'FAQ' },
                { href: '/contact', label: 'Contact Us' },
              ].map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`py-3.5 text-lg font-editorial tracking-wide transition-colors ${
                      active ? 'text-[#C5A46D]' : 'text-white/90 hover:text-[#C5A46D]'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-8 pt-6 border-t border-white/15 space-y-3">
              <p className="text-xs text-white/60">
                Direct Advisory · {brandConfig.representativeName}
              </p>
              <a
                href={`tel:${brandConfig.phoneDisplay.replace(/\s+/g, '')}`}
                className="flex items-center gap-2.5 text-base font-medium text-white tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#C5A46D]" />
                {brandConfig.phoneDisplay}
              </a>
              <div className="grid grid-cols-2 gap-3 pt-2">
                <Link
                  href="/properties"
                  className="text-center py-3 px-4 bg-[#C5A46D] text-[#101B2D] text-sm font-semibold rounded-[2px]"
                >
                  Explore Properties
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    brandConfig.whatsappDigits,
                    'Hello Property Junction (RK Reddy), I would like to discuss a property requirement in Jaipur.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-center py-3 px-4 border border-white/25 text-white text-sm font-medium rounded-[2px]"
                >
                  WhatsApp Us
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
