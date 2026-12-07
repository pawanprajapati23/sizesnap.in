import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'SizeSnap - Image Compressor in KB, Exam Photo & PDF Tools',
    short_name: 'SizeSnap',
    description:
      'Compress photos to exact 10KB, 20KB, 50KB, resize SSC/UPSC/CUET exam photos & signatures, and compress PDFs 100% locally in your browser.',
    start_url: '/',
    display: 'standalone',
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
        sizes: '192x192',
        type: 'image/png',
      },
    ],
  };
}
