import type { Metadata } from 'next';
import { HomeLanding } from './HomeLanding';

export const metadata: Metadata = {
  title: { absolute: 'Pixora — Make every photo a masterpiece' },
  description:
    'A private browser photo studio for editing, cinematic grades, collages, background removal, and image compression—with no server uploads.',
  alternates: { canonical: '/home' },
};

export default function HomeLandingPage() {
  return <HomeLanding />;
}
