import { VIEW_PATHS } from '@/lib/navigation';
import { SAMPLE_PHOTOS } from '@/lib/utilities/samples';

function sampleUrl(id: string): string {
  const photo = SAMPLE_PHOTOS.find((item) => item.id === id);
  if (!photo) {
    throw new Error(`Missing sample photo: ${id}`);
  }
  return photo.url;
}

export const PIXORA_IMAGES = {
  heroMain: sampleUrl('alpine-architecture'),
  productCamera: sampleUrl('vintage-cafe'),
  botanical: sampleUrl('botanical-product'),
  minimalInterior: sampleUrl('alpine-architecture'),
  portraitSubject: sampleUrl('golden-portrait'),
  coastal: sampleUrl('coastal-road'),
} as const;

export const PIXORA_ROUTES = {
  studio: VIEW_PATHS.home,
  blog: VIEW_PATHS.blog,
  tools: {
    photoEditor: VIEW_PATHS.editor,
    collageMaker: VIEW_PATHS.collage,
    filters: VIEW_PATHS.filters,
    backgroundRemover: VIEW_PATHS['background-remover'],
    imageCompressor: VIEW_PATHS.compressor,
  },
} as const;
