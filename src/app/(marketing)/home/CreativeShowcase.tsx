'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { FadeIn, StaggerContainer, StaggerItem } from './MotionPrimitives';
import { PIXORA_IMAGES, PIXORA_ROUTES } from '@/config/pixora';

export function CreativeShowcase() {
  return (
    <section id="gallery" className="bg-[#FFFFFF] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <span className="inline-block rounded-full border border-[#E9EAF0] bg-[#F8F9FC] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#7457F5]">
              Gallery
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.03em] text-[#171923] sm:text-4xl lg:text-[42px]">
              See What You Can Create.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#737783] sm:text-base">
            From clean cutouts and balanced color grades to compact web-ready exports and curated
            photo grids.
          </p>
        </FadeIn>

        <StaggerContainer className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-12 lg:gap-6">
          <StaggerItem className="md:col-span-7">
            <Link
              href={PIXORA_ROUTES.tools.photoEditor}
              className="group relative block h-80 overflow-hidden rounded-3xl border border-[#E9EAF0] bg-[#F8F9FC] sm:h-[400px]"
            >
              <img
                src={PIXORA_IMAGES.heroMain}
                alt="Professionally enhanced landscape photo"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#171923]/65 via-transparent to-transparent" />
              <div className="absolute inset-x-5 bottom-5 flex items-end justify-between text-white">
                <div>
                  <span className="inline-block rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-medium backdrop-blur-md">
                    Photo Editor
                  </span>
                  <p className="mt-1.5 text-lg font-semibold">Tone & Exposure Enhancement</p>
                </div>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
                  <ArrowUpRight className="h-4 w-4 stroke-[1.75]" />
                </span>
              </div>
            </Link>
          </StaggerItem>

          <StaggerItem className="md:col-span-5">
            <Link
              href={PIXORA_ROUTES.tools.backgroundRemover}
              className="group relative flex h-80 flex-col overflow-hidden rounded-3xl border border-[#E9EAF0] bg-[#F8F9FC] p-4 sm:h-[400px]"
            >
              <div className="grid flex-1 grid-cols-2 gap-2.5 overflow-hidden rounded-2xl">
                <div className="relative overflow-hidden rounded-xl">
                  <img
                    src={PIXORA_IMAGES.productCamera}
                    alt="Before background removal"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute bottom-2 left-2 rounded-md bg-[#171923]/75 px-2 py-0.5 text-[10px] font-medium text-white">
                    Before
                  </span>
                </div>
                <div className="checkerboard-bg relative overflow-hidden rounded-xl border border-[#E9EAF0]">
                  <img
                    src={PIXORA_IMAGES.productCamera}
                    alt="After transparent cutout"
                    loading="lazy"
                    className="h-full w-full scale-90 object-contain drop-shadow-md transition-transform duration-500 group-hover:scale-95"
                  />
                  <span className="absolute bottom-2 left-2 rounded-md bg-[#7457F5] px-2 py-0.5 text-[10px] font-medium text-white">
                    Transparent
                  </span>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between px-1">
                <div>
                  <span className="text-xs font-semibold text-[#7457F5]">Background Remover</span>
                  <p className="text-base font-semibold text-[#171923]">Studio-Ready Subject Cutouts</p>
                </div>
                <ArrowUpRight className="h-4 w-4 stroke-[1.75] text-[#737783] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#7457F5]" />
              </div>
            </Link>
          </StaggerItem>

          <StaggerItem className="md:col-span-5">
            <Link
              href={PIXORA_ROUTES.tools.collageMaker}
              className="group relative flex h-80 flex-col overflow-hidden rounded-3xl border border-[#E9EAF0] bg-[#F8F9FC] p-4 sm:h-[360px]"
            >
              <div className="grid flex-1 grid-cols-2 grid-rows-2 gap-2 overflow-hidden rounded-2xl bg-white p-2 shadow-xs">
                <img
                  src={PIXORA_IMAGES.botanical}
                  alt="Collage tile 1"
                  loading="lazy"
                  className="row-span-2 h-full w-full rounded-xl object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <img
                  src={PIXORA_IMAGES.minimalInterior}
                  alt="Collage tile 2"
                  loading="lazy"
                  className="h-full w-full rounded-xl object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <img
                  src={PIXORA_IMAGES.portraitSubject}
                  alt="Collage tile 3"
                  loading="lazy"
                  className="h-full w-full rounded-xl object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="mt-4 flex items-center justify-between px-1">
                <div>
                  <span className="text-xs font-semibold text-[#7457F5]">Collage Maker</span>
                  <p className="text-base font-semibold text-[#171923]">Editorial Multi-Photo Grids</p>
                </div>
                <ArrowUpRight className="h-4 w-4 stroke-[1.75] text-[#737783] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#7457F5]" />
              </div>
            </Link>
          </StaggerItem>

          <StaggerItem className="md:col-span-7">
            <Link
              href={PIXORA_ROUTES.tools.imageCompressor}
              className="group relative block h-80 overflow-hidden rounded-3xl border border-[#E9EAF0] bg-[#F8F9FC] sm:h-[360px]"
            >
              <img
                src={PIXORA_IMAGES.coastal}
                alt="High quality compressed coastal photograph"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#171923]/65 via-transparent to-transparent" />
              <div className="absolute right-5 top-5 rounded-2xl border border-white/25 bg-white/95 px-4 py-2.5 shadow-lg backdrop-blur-md">
                <p className="text-[11px] font-medium text-[#737783]">Compression Result</p>
                <p className="text-sm font-bold text-[#171923]">
                  3.9 MB → <span className="text-[#059669]">510 KB (-87%)</span>
                </p>
              </div>
              <div className="absolute inset-x-5 bottom-5 flex items-end justify-between text-white">
                <div>
                  <span className="inline-block rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-medium backdrop-blur-md">
                    Image Compressor
                  </span>
                  <p className="mt-1.5 text-lg font-semibold">Crisp Detail at a Fraction of the Weight</p>
                </div>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
                  <ArrowUpRight className="h-4 w-4 stroke-[1.75]" />
                </span>
              </div>
            </Link>
          </StaggerItem>
        </StaggerContainer>
      </div>
    </section>
  );
}
