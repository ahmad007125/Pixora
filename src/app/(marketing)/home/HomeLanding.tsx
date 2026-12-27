'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  Aperture,
  ArrowRight,
  ArrowUpRight,
  Eraser,
  LayoutGrid,
  Minimize2,
  SlidersHorizontal,
} from 'lucide-react';
import { PIXORA_ROUTES } from '@/config/pixora';
import { CreativeShowcase } from './CreativeShowcase';
import { FadeIn, ParallaxLayer, ParallaxMedia, ScrollProgressRule } from './MotionPrimitives';

const HERO_IMAGE = '/src/assets/images/pixora_hero_studio_1798374184687.jpg';
const GRADE_IMAGE = '/src/assets/images/pixora_grade_showcase_1798374185305.jpg';

const NAV_LINKS = [
  { label: 'Editor', href: PIXORA_ROUTES.tools.photoEditor },
  { label: 'Filters', href: PIXORA_ROUTES.tools.filters },
  { label: 'Collage', href: PIXORA_ROUTES.tools.collageMaker },
  { label: 'Cutout', href: PIXORA_ROUTES.tools.backgroundRemover },
  { label: 'Compress', href: PIXORA_ROUTES.tools.imageCompressor },
];

const GRADE_PRESETS = [
  { id: 'natural', label: 'Natural', filter: 'none', curve: 'M 0 92 C 30 70, 68 30, 100 8' },
  {
    id: 'portra',
    label: 'Warm Film',
    filter: 'contrast(1.06) saturate(1.12) sepia(0.16) brightness(1.02)',
    curve: 'M 0 88 C 28 72, 62 24, 100 6',
  },
  {
    id: 'nordic',
    label: 'Cool Slate',
    filter: 'contrast(1.08) saturate(0.84) hue-rotate(-8deg) brightness(0.99)',
    curve: 'M 0 96 C 34 78, 70 28, 100 12',
  },
  {
    id: 'mono',
    label: 'Silver Mono',
    filter: 'grayscale(1) contrast(1.18) brightness(1.01)',
    curve: 'M 0 98 C 36 86, 60 16, 100 4',
  },
];

const CAPABILITIES = [
  {
    index: '01',
    title: 'Photo Editor',
    detail: '13 non-destructive tone, color, sharpness, crop, and straighten controls.',
    href: PIXORA_ROUTES.tools.photoEditor,
    icon: SlidersHorizontal,
  },
  {
    index: '02',
    title: 'Cinematic Filters',
    detail: '30 calibrated film emulations, live preview strips, intensity blending, and grain.',
    href: PIXORA_ROUTES.tools.filters,
    icon: Aperture,
  },
  {
    index: '03',
    title: 'Collage Maker',
    detail: '15 editorial grids, Polaroid frames, custom spacing, gradients, and text layers.',
    href: PIXORA_ROUTES.tools.collageMaker,
    icon: LayoutGrid,
  },
  {
    index: '04',
    title: 'Background Remover',
    detail: 'Local WebAssembly AI segmentation with transparent PNG export and backdrop swap.',
    href: PIXORA_ROUTES.tools.backgroundRemover,
    icon: Eraser,
  },
  {
    index: '05',
    title: 'Image Compressor',
    detail: 'Batch optimize JPG, WebP, PNG, and AVIF with target sizes and one-click ZIP export.',
    href: PIXORA_ROUTES.tools.imageCompressor,
    icon: Minimize2,
  },
];

export function HomeLanding() {
  const [activeGradeId, setActiveGradeId] = useState('portra');
  const activeGrade = GRADE_PRESETS.find((g) => g.id === activeGradeId) ?? GRADE_PRESETS[0];

  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const heroBgY = useTransform(scrollY, [0, 600], [0, 72]);

  return (
    <div className="min-h-dvh overflow-x-clip bg-[#F8FAFD] text-[#171923] dark:bg-[#0F141C] dark:text-[#F1F3F4]">
      <ScrollProgressRule />

      {/* Clean 3-zone top bar contract */}
      <header className="sticky top-0 z-40 border-b border-[#DADCE0]/80 bg-white/90 backdrop-blur-md dark:border-[#2B3340]/80 dark:bg-[#0F141C]/90">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          <Link
            href="/home"
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4285F4]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#4285F4] text-white shadow-xs">
              <Aperture className="h-4.5 w-4.5" />
            </span>
            <span className="font-display text-lg font-bold tracking-tight whitespace-nowrap">
              Pixora
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 text-sm font-medium text-[#5F6368] md:flex dark:text-[#9AA0A6]"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="relative py-1 transition-colors hover:text-[#171923] whitespace-nowrap shrink-0 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-[#4285F4] after:transition-transform after:duration-200 hover:after:scale-x-100 dark:hover:text-[#F1F3F4]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link
            href={PIXORA_ROUTES.studio}
            className="studio-cta-focus inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl bg-[#4285F4] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#1A73E8] whitespace-nowrap"
          >
            <span>Open studio</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </header>

      {/* Hero Section with architectural grid + parallax stage */}
      <section className="relative isolate overflow-hidden pt-14 pb-16 sm:pt-20 sm:pb-24">
        {/* Subtle minimal grid & ambient radial light with parallax drift */}
        <motion.div
          aria-hidden="true"
          style={reduced ? undefined : { y: heroBgY }}
          className="studio-canvas-grid pointer-events-none absolute inset-x-0 top-0 -z-10 h-[680px] opacity-80 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,black,transparent)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[-140px] left-1/2 -z-10 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(66,133,244,0.16),transparent_68%)] blur-2xl dark:bg-[radial-gradient(circle,rgba(66,133,244,0.22),transparent_68%)]"
        />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <motion.p
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs font-medium text-[#1A73E8] sm:text-sm dark:text-[#8AB4F8]"
            >
              Private browser studio · Zero server uploads
            </motion.p>

            <motion.h1
              initial={reduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              style={{ textWrap: 'balance', fontSize: 'clamp(2.5rem, 5.2vw, 4.25rem)' }}
              className="mt-4 font-display font-bold leading-[1.06] tracking-[-0.035em] text-[#171923] dark:text-[#F1F3F4]"
            >
              Make every photo a masterpiece.
            </motion.h1>

            <motion.p
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#5F6368] sm:text-lg dark:text-[#9AA0A6]"
            >
              Edit exposure, apply cinematic film grades, compose multi-photo collages, remove
              backgrounds locally, and batch compress images—directly inside your browser.
            </motion.p>

            <motion.div
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
            >
              <Link
                href={PIXORA_ROUTES.studio}
                className="studio-cta-focus inline-flex h-12 items-center gap-2 rounded-xl bg-[#4285F4] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#1A73E8] whitespace-nowrap"
              >
                <span>Start editing</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#gallery"
                className="inline-flex h-12 items-center rounded-xl border border-[#DADCE0] bg-white px-6 text-sm font-semibold text-[#171923] transition-colors hover:border-[#4285F4] hover:text-[#1A73E8] whitespace-nowrap dark:border-[#2B3340] dark:bg-[#171E29] dark:text-[#F1F3F4] dark:hover:border-[#8AB4F8] dark:hover:text-[#8AB4F8]"
              >
                Explore gallery
              </a>
            </motion.div>
          </div>

          {/* Dominant 16:9 Parallax Studio Canvas Preview with minimal viewfinder graphics */}
          <div className="relative mx-auto mt-14 max-w-6xl">
            {/* Minimal corner viewfinder crop marks */}
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="pointer-events-none absolute -top-3 -left-3 hidden h-6 w-6 text-[#4285F4]/60 sm:block"
            >
              <path d="M2 10V2h8" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="pointer-events-none absolute -top-3 -right-3 hidden h-6 w-6 text-[#4285F4]/60 sm:block"
            >
              <path d="M14 2h8v8" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="pointer-events-none absolute -bottom-3 -left-3 hidden h-6 w-6 text-[#4285F4]/60 sm:block"
            >
              <path d="M2 14v8h8" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="pointer-events-none absolute -right-3 -bottom-3 hidden h-6 w-6 text-[#4285F4]/60 sm:block"
            >
              <path d="M14 22h8v-8" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>

            <div className="rounded-3xl border border-[#DADCE0] bg-white p-2.5 shadow-[0_24px_70px_-24px_rgba(23,25,35,0.2)] sm:p-4 dark:border-[#2B3340] dark:bg-[#171E29]">
              <ParallaxMedia
                distance={24}
                scaleRange={[1.05, 1]}
                className="relative aspect-[16/9] w-full rounded-2xl bg-[#EFF3F8] dark:bg-[#0B0F16]"
              >
                <img
                  src={HERO_IMAGE}
                  alt="Minimalist coastal glass pavilion edited in Pixora Studio"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain"
                />
              </ParallaxMedia>
            </div>

            {/* Subtle floating parallax graphic: Tone Curve Card */}
            <ParallaxLayer
              offset={34}
              className="pointer-events-none absolute -left-4 bottom-8 hidden lg:block xl:-left-10"
            >
              <div className="studio-float-slow w-52 rounded-2xl border border-[#DADCE0] bg-white/95 p-3.5 shadow-lg backdrop-blur-md dark:border-[#2B3340] dark:bg-[#171E29]/95">
                <div className="flex items-center justify-between text-[11px] font-medium text-[#5F6368] dark:text-[#9AA0A6]">
                  <span>Tone curve</span>
                  <span className="font-mono-num text-[#1A73E8] dark:text-[#8AB4F8]">EV +0.4</span>
                </div>
                <svg viewBox="0 0 100 100" className="mt-2 h-20 w-full">
                  <g stroke="currentColor" strokeOpacity="0.12" strokeWidth="0.75">
                    <line x1="0" y1="25" x2="100" y2="25" />
                    <line x1="0" y1="50" x2="100" y2="50" />
                    <line x1="0" y1="75" x2="100" y2="75" />
                    <line x1="25" y1="0" x2="25" y2="100" />
                    <line x1="50" y1="0" x2="50" y2="100" />
                    <line x1="75" y1="0" x2="75" y2="100" />
                  </g>
                  <line
                    x1="0"
                    y1="100"
                    x2="100"
                    y2="0"
                    stroke="currentColor"
                    strokeOpacity="0.22"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                  <path
                    d="M 0 92 C 30 74, 64 26, 100 8"
                    fill="none"
                    stroke="#4285F4"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <circle cx="30" cy="70" r="3" fill="#FFFFFF" stroke="#4285F4" strokeWidth="2" />
                  <circle cx="68" cy="27" r="3" fill="#FFFFFF" stroke="#4285F4" strokeWidth="2" />
                </svg>
              </div>
            </ParallaxLayer>

            {/* Subtle floating parallax graphic: Histogram & Export Card */}
            <ParallaxLayer
              offset={-28}
              className="pointer-events-none absolute -right-4 top-10 hidden lg:block xl:-right-10"
            >
              <div className="w-52 rounded-2xl border border-[#DADCE0] bg-white/95 p-3.5 shadow-lg backdrop-blur-md dark:border-[#2B3340] dark:bg-[#171E29]/95">
                <div className="flex items-center justify-between text-[11px] font-medium text-[#5F6368] dark:text-[#9AA0A6]">
                  <span>Local export</span>
                  <span className="font-mono-num text-[#34A853]">Ready</span>
                </div>
                <div className="mt-3 flex h-12 items-end gap-1" aria-hidden="true">
                  {[28, 42, 60, 74, 92, 68, 84, 58, 70, 48, 36, 52, 64, 44, 30, 22].map((h, i) => (
                    <span
                      key={i}
                      style={{ height: `${h}%` }}
                      className="flex-1 rounded-t-[2px] bg-[#4285F4]/25 first:bg-[#4285F4]/40 nth-[5]:bg-[#4285F4] nth-[7]:bg-[#4285F4]"
                    />
                  ))}
                </div>
                <p className="mt-2 font-mono-num text-[11px] text-[#5F6368] dark:text-[#9AA0A6]">
                  100% browser memory
                </p>
              </div>
            </ParallaxLayer>
          </div>
        </div>
      </section>

      {/* Interactive Filter Grade & Editorial Capabilities Band */}
      <section className="border-y border-[#DADCE0]/70 bg-white py-20 sm:py-24 dark:border-[#2B3340] dark:bg-[#171E29]">
        <div className="mx-auto grid max-w-7xl items-stretch gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="flex flex-col justify-between lg:col-span-5">
            <FadeIn>
              <p className="text-xs font-medium text-[#1A73E8] dark:text-[#8AB4F8]">
                Five focused tools
              </p>
              <h2
                style={{ textWrap: 'balance' }}
                className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-[#171923] sm:text-4xl dark:text-[#F1F3F4]"
              >
                Designed for fast, private creative flow.
              </h2>
            </FadeIn>

            <div className="mt-8 divide-y divide-[#DADCE0]/70 border-y border-[#DADCE0]/70 dark:divide-[#2B3340] dark:border-[#2B3340]">
              {CAPABILITIES.map((cap) => {
                const Icon = cap.icon;
                return (
                  <Link
                    key={cap.index}
                    href={cap.href}
                    className="group flex items-start justify-between gap-4 py-4 transition-colors hover:text-[#1A73E8] dark:hover:text-[#8AB4F8]"
                  >
                    <div className="flex items-start gap-3.5">
                      <span className="font-mono-num pt-0.5 text-xs font-medium text-[#5F6368] dark:text-[#9AA0A6]">
                        {cap.index}.
                      </span>
                      <div>
                        <h3 className="flex items-center gap-2 font-display text-sm font-semibold text-[#171923] group-hover:text-[#1A73E8] dark:text-[#F1F3F4] dark:group-hover:text-[#8AB4F8]">
                          <Icon className="h-3.5 w-3.5 opacity-70" />
                          <span>{cap.title}</span>
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#5F6368] dark:text-[#9AA0A6]">
                          {cap.detail}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#5F6368] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1A73E8] dark:text-[#9AA0A6] dark:group-hover:text-[#8AB4F8]" />
                  </Link>
                );
              })}
            </div>
          </div>

          <FadeIn delay={0.1} className="flex flex-col lg:col-span-7">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-[#DADCE0] bg-[#F8FAFD] p-4 sm:p-5 dark:border-[#2B3340] dark:bg-[#0F141C]">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs font-medium text-[#5F6368] dark:text-[#9AA0A6]">
                  Live film grade preview
                </p>
                <div
                  role="tablist"
                  aria-label="Preview filter grade"
                  className="flex flex-wrap items-center gap-1 rounded-xl bg-[#E8EAED]/70 p-1 dark:bg-[#171E29]"
                >
                  {GRADE_PRESETS.map((preset) => {
                    const active = preset.id === activeGradeId;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveGradeId(preset.id)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                          active
                            ? 'bg-white text-[#171923] shadow-xs dark:bg-[#232B38] dark:text-[#F1F3F4]'
                            : 'text-[#5F6368] hover:text-[#171923] dark:text-[#9AA0A6] dark:hover:text-[#F1F3F4]'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="relative mt-4 flex aspect-[4/3] w-full flex-1 items-center justify-center overflow-hidden rounded-2xl bg-[#EFF3F8] p-2 dark:bg-[#0B0F16]">
                <img
                  src={GRADE_IMAGE}
                  alt={`Preview with ${activeGrade.label} filter`}
                  referrerPolicy="no-referrer"
                  style={{ filter: activeGrade.filter }}
                  className="h-full w-full object-contain transition-[filter] duration-300"
                />
                {/* Minimal curve readout overlay */}
                <div className="pointer-events-none absolute right-4 bottom-4 hidden items-center gap-3 rounded-xl border border-[#DADCE0]/70 bg-white/92 px-3 py-2 backdrop-blur-md sm:flex dark:border-[#2B3340] dark:bg-[#171E29]/92">
                  <svg viewBox="0 0 100 100" className="h-9 w-9">
                    <line
                      x1="0"
                      y1="100"
                      x2="100"
                      y2="0"
                      stroke="currentColor"
                      strokeOpacity="0.2"
                      strokeWidth="2"
                      strokeDasharray="4 4"
                    />
                    <path
                      d={activeGrade.curve}
                      fill="none"
                      stroke="#4285F4"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="text-left">
                    <p className="text-[11px] font-semibold text-[#171923] dark:text-[#F1F3F4]">
                      {activeGrade.label}
                    </p>
                    <p className="text-[10px] text-[#5F6368] dark:text-[#9AA0A6]">
                      30 presets inside
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <CreativeShowcase />

      {/* Quiet closing CTA with minimal geometric aperture graphic */}
      <section className="relative overflow-hidden bg-[#171923] py-20 text-white sm:py-24 dark:bg-[#0B0F16]">
        <svg
          aria-hidden="true"
          viewBox="0 0 600 600"
          className="pointer-events-none absolute -right-24 top-1/2 h-[520px] w-[520px] -translate-y-1/2 text-white/[0.06]"
        >
          <circle cx="300" cy="300" r="260" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="300" cy="300" r="190" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="300" cy="300" r="120" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <line x1="40" y1="300" x2="560" y2="300" stroke="currentColor" strokeWidth="1" />
          <line x1="300" y1="40" x2="300" y2="560" stroke="currentColor" strokeWidth="1" />
        </svg>

        <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-xl">
            <h2
              style={{ textWrap: 'balance' }}
              className="font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl"
            >
              Ready when the photo is.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
              Everything stays on your device. Open the studio, drop a photo, and export at full
              resolution without creating an account.
            </p>
          </div>
          <Link
            href={PIXORA_ROUTES.studio}
            className="studio-cta-focus inline-flex h-12 shrink-0 items-center gap-2 rounded-xl bg-[#4285F4] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#1A73E8] whitespace-nowrap"
          >
            <span>Enter the studio</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <footer className="border-t border-[#DADCE0] bg-white dark:border-[#2B3340] dark:bg-[#0F141C]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-[#5F6368] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8 dark:text-[#9AA0A6]">
          <Link href="/home" className="font-display font-semibold text-[#171923] dark:text-[#F1F3F4]">
            Pixora
          </Link>
          <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Footer">
            <Link href={PIXORA_ROUTES.studio} className="hover:text-[#171923] dark:hover:text-[#F1F3F4]">
              Studio
            </Link>
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-[#171923] dark:hover:text-[#F1F3F4]"
              >
                {item.label}
              </Link>
            ))}
            <Link href={PIXORA_ROUTES.blog} className="hover:text-[#171923] dark:hover:text-[#F1F3F4]">
              Journal
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
