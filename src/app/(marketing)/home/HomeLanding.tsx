'use client';

import Link from 'next/link';
import { Aperture, ArrowRight } from 'lucide-react';
import { PIXORA_ROUTES } from '@/config/pixora';
import { CreativeShowcase } from './CreativeShowcase';
import { FadeIn } from './MotionPrimitives';

const NAV_LINKS = [
  { label: 'Editor', href: PIXORA_ROUTES.tools.photoEditor },
  { label: 'Collage', href: PIXORA_ROUTES.tools.collageMaker },
  { label: 'Filters', href: PIXORA_ROUTES.tools.filters },
  { label: 'Cutout', href: PIXORA_ROUTES.tools.backgroundRemover },
  { label: 'Compress', href: PIXORA_ROUTES.tools.imageCompressor },
  { label: 'Journal', href: PIXORA_ROUTES.blog },
];

export function HomeLanding() {
  return (
    <div className="min-h-dvh bg-white text-[#171923]">
      <header className="sticky top-0 z-30 border-b border-[#E9EAF0] bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/home" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#7457F5] text-white">
              <Aperture className="h-4 w-4" />
            </span>
            <span className="font-display text-lg font-bold tracking-tight">Pixora</span>
          </Link>
          <nav className="hidden items-center gap-5 text-sm font-medium text-[#737783] lg:flex" aria-label="Landing">
            {NAV_LINKS.map((item) => (
              <Link key={item.href} href={item.href} className="transition-colors hover:text-[#171923]">
                {item.label}
              </Link>
            ))}
          </nav>
          <Link
            href={PIXORA_ROUTES.studio}
            className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#171923] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#7457F5]"
          >
            Open studio
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-4 pb-4 pt-16 sm:px-6 sm:pt-24 lg:px-8">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-[#E9EAF0] bg-[#F8F9FC] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#7457F5]">
            Private browser studio
          </span>
          <h1 className="mt-5 text-4xl font-bold tracking-[-0.04em] text-[#171923] sm:text-5xl lg:text-6xl">
            Make every photo a masterpiece.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#737783] sm:text-lg">
            Edit exposures, grade with cinematic film presets, design multi-photo collages, remove
            backgrounds locally, and batch compress images—directly in your browser, with no server
            uploads.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={PIXORA_ROUTES.studio}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-[#7457F5] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#6246e0]"
            >
              Start editing
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="#gallery"
              className="inline-flex h-12 items-center rounded-full border border-[#E9EAF0] bg-white px-6 text-sm font-semibold text-[#171923] transition-colors hover:border-[#7457F5] hover:text-[#7457F5]"
            >
              See the gallery
            </a>
          </div>
        </FadeIn>
      </section>

      <CreativeShowcase />

      <section className="bg-[#171923] py-16 text-white sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-xl">
            <h2 className="text-3xl font-bold tracking-[-0.03em] sm:text-4xl">Ready when the photo is.</h2>
            <p className="mt-3 text-sm leading-relaxed text-white/70 sm:text-base">
              The studio keeps your files on this device. Open a tool, drop a photo, and export
              without creating an account.
            </p>
          </div>
          <Link
            href={PIXORA_ROUTES.studio}
            className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-[#171923] transition-colors hover:bg-[#F8F9FC]"
          >
            Enter the studio
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <footer className="border-t border-[#E9EAF0] bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-[#737783] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p className="font-display font-semibold text-[#171923]">Pixora</p>
          <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Footer">
            {NAV_LINKS.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-[#171923]">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </footer>
    </div>
  );
}
