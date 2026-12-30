import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'SizeSnap — Exact-KB Photo Compressor, Exam Resizer & PDF Tools',
    short_name: 'SizeSnap',
    description:
      'Compress photos to exact 10KB, 20KB, 50KB or 140KB PDFs online free. 100% private in-browser tools for Indian exams & daily documents.',
    start_url: '/',
    display: 'browser',
    background_color: '#F5F5F7',
    theme_color: '#414FA8',
    icons: [
      {
        src: '/logo.png',
        sizes: '269x269',
        type: 'image/png',
      },
      {
        src: '/favicon.png',
        sizes: '64x64',
        type: 'image/png',
      },
    ],
  };
}
