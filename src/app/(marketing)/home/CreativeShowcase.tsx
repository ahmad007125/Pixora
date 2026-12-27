'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ComparisonSliderOverlay } from '@/components/shared/ComparisonSlider';
import { PIXORA_IMAGES, PIXORA_ROUTES } from '@/config/pixora';
import { FadeIn, ParallaxLayer, StaggerContainer, StaggerItem } from './MotionPrimitives';

const HERO_CUTOUT_CAMERA = '/src/assets/images/pixora_cutout_camera_1798374186107.jpg';
const GRADE_ARCHWAY = '/src/assets/images/pixora_grade_showcase_1798374185305.jpg';

export function CreativeShowcase() {
  const [comparePos, setComparePos] = useState(48);

  return (
    <section id="gallery" className="relative bg-white py-20 sm:py-28 dark:bg-[#0F141C]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="flex flex-col justify-between gap-4 border-b border-[#DADCE0]/70 pb-8 sm:flex-row sm:items-end dark:border-[#2B3340]">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#1A73E8] dark:text-[#8AB4F8]">
              Workspace showcase
            </p>
            <h2
              style={{ textWrap: 'balance' }}
              className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-[#171923] sm:text-4xl dark:text-[#F1F3F4]"
            >
              Every tool, shaped around full-frame clarity.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#5F6368] dark:text-[#9AA0A6]">
            Drag the divider to preview a cinematic grade, compare a local cutout, or inspect
            compact exports ready for publishing.
          </p>
        </FadeIn>

        <StaggerContainer className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* Interactive Before / After Photo Editor card */}
          <StaggerItem className="md:col-span-7">
            <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#DADCE0] bg-[#F8FAFD] p-3 sm:p-4 dark:border-[#2B3340] dark:bg-[#171E29]">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#EFF3F8] dark:bg-[#0B0F16]">
                {/* Graded after layer */}
                <img
                  src={GRADE_ARCHWAY}
                  alt="Graded European archway courtyard"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
                {/* Unedited before layer */}
                <div
                  style={{ clipPath: `inset(0 ${100 - comparePos}% 0 0)` }}
                  className="pointer-events-none absolute inset-0 bg-[#EFF3F8] dark:bg-[#0B0F16]"
                >
                  <img
                    src={GRADE_ARCHWAY}
                    alt="Original ungraded photograph"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="h-full w-full object-contain brightness-95 contrast-85 saturate-50"
                  />
                </div>
                <ComparisonSliderOverlay
                  position={comparePos}
                  onChange={setComparePos}
                  leftLabel="Original"
                  rightLabel="Graded"
                />
              </div>

              <div className="mt-4 flex items-center justify-between gap-4 px-1">
                <div>
                  <p className="text-xs font-medium text-[#5F6368] dark:text-[#9AA0A6]">
                    01 · Photo Editor &amp; Color Lab
                  </p>
                  <h3 className="mt-0.5 font-display text-lg font-semibold text-[#171923] dark:text-[#F1F3F4]">
                    Non-destructive tone &amp; exposure grading
                  </h3>
                </div>
                <Link
                  href={PIXORA_ROUTES.tools.photoEditor}
                  className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl bg-[#171923] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#1A73E8] whitespace-nowrap dark:bg-white dark:text-[#171923] dark:hover:bg-[#8AB4F8]"
                >
                  <span>Open Editor</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </StaggerItem>

          {/* Local AI Background Remover card with slight parallax */}
          <StaggerItem className="md:col-span-5">
            <ParallaxLayer offset={16} className="h-full">
              <Link
                href={PIXORA_ROUTES.tools.backgroundRemover}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#DADCE0] bg-[#F8FAFD] p-3 transition-colors hover:border-[#4285F4] sm:p-4 dark:border-[#2B3340] dark:bg-[#171E29] dark:hover:border-[#8AB4F8]"
              >
                <div className="grid flex-1 grid-cols-2 gap-3">
                  <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-2xl border border-[#DADCE0]/70 bg-[#EFF3F8] p-2 dark:border-[#2B3340] dark:bg-[#0B0F16]">
                    <img
                      src={HERO_CUTOUT_CAMERA}
                      alt="Original camera on seamless gray studio backdrop"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute bottom-2 left-2 text-[11px] font-medium text-[#202124] bg-white/85 px-2 py-0.5 rounded-md dark:bg-[#0F141C]/85 dark:text-[#F1F3F4]">
                      Source
                    </span>
                  </div>
                  <div className="checkerboard-bg relative flex aspect-square items-center justify-center overflow-hidden rounded-2xl border border-[#DADCE0]/70 p-2 dark:border-[#2B3340]">
                    <img
                      src={HERO_CUTOUT_CAMERA}
                      alt="Camera isolated on transparent checkerboard background"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="h-full w-full object-contain mix-blend-multiply drop-shadow-md transition-transform duration-500 group-hover:scale-[1.06] dark:mix-blend-normal"
                    />
                    <span className="absolute bottom-2 left-2 text-[11px] font-medium text-white bg-[#1A73E8] px-2 py-0.5 rounded-md">
                      Alpha PNG
                    </span>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between px-1">
                  <div>
                    <p className="text-xs font-medium text-[#5F6368] dark:text-[#9AA0A6]">
                      02 · Background Remover
                    </p>
                    <h3 className="mt-0.5 font-display text-lg font-semibold text-[#171923] dark:text-[#F1F3F4]">
                      On-device subject cutouts
                    </h3>
                  </div>
                  <ArrowUpRight className="h-4.5 w-4.5 shrink-0 text-[#5F6368] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1A73E8] dark:text-[#9AA0A6] dark:group-hover:text-[#8AB4F8]" />
                </div>
              </Link>
            </ParallaxLayer>
          </StaggerItem>

          {/* Editorial Collage Maker card */}
          <StaggerItem className="md:col-span-5">
            <ParallaxLayer offset={-14} className="h-full">
              <Link
                href={PIXORA_ROUTES.tools.collageMaker}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#DADCE0] bg-[#F8FAFD] p-3 transition-colors hover:border-[#4285F4] sm:p-4 dark:border-[#2B3340] dark:bg-[#171E29] dark:hover:border-[#8AB4F8]"
              >
                <div className="grid flex-1 grid-cols-2 grid-rows-2 gap-2.5 rounded-2xl border border-[#DADCE0]/60 bg-white p-2.5 dark:border-[#2B3340] dark:bg-[#0B0F16]">
                  <div className="row-span-2 flex items-center justify-center overflow-hidden rounded-xl bg-[#EFF3F8] dark:bg-[#171E29]">
                    <img
                      src={PIXORA_IMAGES.portraitSubject}
                      alt="Collage portrait tile"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex items-center justify-center overflow-hidden rounded-xl bg-[#EFF3F8] dark:bg-[#171E29]">
                    <img
                      src={PIXORA_IMAGES.botanical}
                      alt="Collage botanical studio tile"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex items-center justify-center overflow-hidden rounded-xl bg-[#EFF3F8] dark:bg-[#171E29]">
                    <img
                      src={PIXORA_IMAGES.productCamera}
                      alt="Collage coffee still life tile"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between px-1">
                  <div>
                    <p className="text-xs font-medium text-[#5F6368] dark:text-[#9AA0A6]">
                      03 · Collage Maker
                    </p>
                    <h3 className="mt-0.5 font-display text-lg font-semibold text-[#171923] dark:text-[#F1F3F4]">
                      15 balanced grids &amp; Polaroid frames
                    </h3>
                  </div>
                  <ArrowUpRight className="h-4.5 w-4.5 shrink-0 text-[#5F6368] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1A73E8] dark:text-[#9AA0A6] dark:group-hover:text-[#8AB4F8]" />
                </div>
              </Link>
            </ParallaxLayer>
          </StaggerItem>

          {/* Image Compressor card with clean typographic size graphic */}
          <StaggerItem className="md:col-span-7">
            <Link
              href={PIXORA_ROUTES.tools.imageCompressor}
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#DADCE0] bg-[#F8FAFD] p-3 transition-colors hover:border-[#4285F4] sm:p-4 dark:border-[#2B3340] dark:bg-[#171E29] dark:hover:border-[#8AB4F8]"
            >
              <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-2xl bg-[#EFF3F8] p-3 sm:aspect-auto sm:min-h-[260px] sm:flex-1 dark:bg-[#0B0F16]">
                <img
                  src={PIXORA_IMAGES.coastal}
                  alt="Mediterranean coast optimized for fast web delivery"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="mx-auto max-h-[250px] w-full flex-1 object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div className="mt-3 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#DADCE0]/70 bg-white/95 px-4 py-3 backdrop-blur-sm dark:border-[#2B3340] dark:bg-[#171E29]/95">
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] font-medium text-[#5F6368] dark:text-[#9AA0A6]">
                      <span>Source JPG</span>
                      <span className="font-mono-num">3.90 MB</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#E8EAED] dark:bg-[#2B3340]">
                      <div className="h-full w-full rounded-full bg-[#9AA0A6]/60" />
                    </div>
                  </div>
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] font-medium text-[#1A73E8] dark:text-[#8AB4F8]">
                      <span>WebP Export</span>
                      <span className="font-mono-num font-semibold">510 KB · -87%</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#E8EAED] dark:bg-[#2B3340]">
                      <div className="h-full w-[13%] rounded-full bg-[#34A853]" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between px-1">
                <div>
                  <p className="text-xs font-medium text-[#5F6368] dark:text-[#9AA0A6]">
                    04 · Image Compressor
                  </p>
                  <h3 className="mt-0.5 font-display text-lg font-semibold text-[#171923] dark:text-[#F1F3F4]">
                    Batch WebP, AVIF &amp; ZIP exports
                  </h3>
                </div>
                <ArrowUpRight className="h-4.5 w-4.5 shrink-0 text-[#5F6368] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1A73E8] dark:text-[#9AA0A6] dark:group-hover:text-[#8AB4F8]" />
              </div>
            </Link>
          </StaggerItem>
        </StaggerContainer>
      </div>
    </section>
  );
}
