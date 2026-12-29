import type { Metadata } from 'next';
import Script from 'next/script';
import dynamic from 'next/dynamic';

const FeedbackWidget = dynamic(() => import('@/components/FeedbackWidget'));
const AnalyticsTracker = dynamic(() => import('@/components/AnalyticsTracker'));
import { MonetagAds } from '@/components/MonetagAds';

import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.sizesnap.in'),
  title: {
    default: 'SizeSnap — Free Image Compressor in KB, Exam Photo & PDF Tools',
    template: '%s',
  },
  description:
    'Compress photos to exact 10KB, 20KB, 50KB or 140KB PDFs online free. 1-click SSC, UPSC, CUET, Railway & PAN photo/signature resizer with 100% browser privacy.',
  keywords: [
    'compress image to 20kb',
    'compress image to 50kb',
    'reduce image size in kb',
    'ssc photo and signature resizer',
    'upsc photo resizer with name and date',
    'compress pdf to 140kb',
    'passport photo maker online free',
    'sizesnap',
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'SizeSnap — Free Image Compressor in KB, Exam Photo & PDF Tools',
    description:
      'Compress photos to exact 10KB, 20KB, 50KB or 140KB PDFs online free. 1-click SSC, UPSC, CUET & PAN photo/signature resizer with 100% browser privacy.',
    url: 'https://www.sizesnap.in/',
    siteName: 'SizeSnap',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: 'https://www.sizesnap.in/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'SizeSnap - Free Image Compressor in KB, Govt Exam Photo & PDF Tools',
      },
    ],
  },
  icons: {
    icon: [
      { url: '/logo.png', type: 'image/png' },
      { url: '/favicon.png', type: 'image/png' },
    ],
    apple: [
      { url: '/logo.png' },
    ],
    shortcut: ['/logo.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SizeSnap — Free Image Compressor in KB, Exam Photo & PDF Tools',
    description:
      'Compress photos to exact 10KB, 20KB, 50KB or 140KB PDFs online free. 100% private in-browser tools for Indian exams & daily documents.',
    images: ['https://www.sizesnap.in/twitter-image'],
  },
  verification: {
    google:
      process.env.NEXT_PUBLIC_GSC_VERIFICATION &&
      process.env.NEXT_PUBLIC_GSC_VERIFICATION !== 'your-verification-code-here'
        ? process.env.NEXT_PUBLIC_GSC_VERIFICATION
        : undefined,
  },
  alternates: {
    types: {
      'application/rss+xml': 'https://www.sizesnap.in/feed.xml',
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://www.sizesnap.in/#organization',
        name: 'SizeSnap',
        url: 'https://www.sizesnap.in/',
        logo: {
          '@type': 'ImageObject',
          url: 'https://www.sizesnap.in/logo.png',
          width: 269,
          height: 269,
        },
        description:
          'India-focused privacy-first online toolkit for exact-KB photo compression, government exam photo & signature resizing, and PDF optimization.',
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'customer support',
          url: 'https://www.sizesnap.in/contact',
          availableLanguage: ['English', 'Hindi'],
        },
      },
      {
        '@type': 'WebSite',
        '@id': 'https://www.sizesnap.in/#website',
        url: 'https://www.sizesnap.in/',
        name: 'SizeSnap',
        alternateName: ['SizeSnap.in', 'Size Snap', 'SizeSnap India'],
        description: 'Free Online Exact-KB Image Compressor, Govt Exam Photo Resizer & PDF Tools',
        publisher: {
          '@id': 'https://www.sizesnap.in/#organization',
        },
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: 'https://www.sizesnap.in/?q={search_term_string}',
          },
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@type': 'ItemList',
        '@id': 'https://www.sizesnap.in/#sitelinks',
        name: 'SizeSnap Core Tools & Hubs',
        itemListElement: [
          {
            '@type': 'SiteNavigationElement',
            position: 1,
            name: 'Compress Image to 20KB',
            url: 'https://www.sizesnap.in/tools/compress-image-to-20kb',
          },
          {
            '@type': 'SiteNavigationElement',
            position: 2,
            name: 'Compress Image to 50KB',
            url: 'https://www.sizesnap.in/tools/compress-image-to-50kb',
          },
          {
            '@type': 'SiteNavigationElement',
            position: 3,
            name: 'Compress PDF to 140KB',
            url: 'https://www.sizesnap.in/tools/compress-pdf-140kb',
          },
          {
            '@type': 'SiteNavigationElement',
            position: 4,
            name: 'SSC Photo & Signature Resizer',
            url: 'https://www.sizesnap.in/exams/ssc-photo-signature-resizer',
          },
          {
            '@type': 'SiteNavigationElement',
            position: 5,
            name: 'UPSC OTR Photo Resizer',
            url: 'https://www.sizesnap.in/exams/upsc-photo-signature-resizer',
          },
          {
            '@type': 'SiteNavigationElement',
            position: 6,
            name: 'Passport Photo Maker',
            url: 'https://www.sizesnap.in/tools/passport-photo-maker',
          },
          {
            '@type': 'SiteNavigationElement',
            position: 7,
            name: 'Govt Exam Tools Hub',
            url: 'https://www.sizesnap.in/exams',
          },
          {
            '@type': 'SiteNavigationElement',
            position: 8,
            name: 'Hindi & English Exam Guides',
            url: 'https://www.sizesnap.in/guides',
          },
          {
            '@type': 'SiteNavigationElement',
            position: 9,
            name: 'SizeSnap Exam Blog',
            url: 'https://www.sizesnap.in/blog',
          },
        ],
      },
      {
        '@type': 'WebApplication',
        name: 'SizeSnap Image, Exam Photo & PDF Toolkit',
        url: 'https://www.sizesnap.in/',
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'All',
        browserRequirements: 'Requires JavaScript. Requires HTML5.',
        publisher: {
          '@id': 'https://www.sizesnap.in/#organization',
        },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'INR',
        },
      },
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `if(!location.pathname.startsWith('/admin')&&!document.querySelector('script[data-zone="12042471"]')){var _m1=function(){if(document.querySelector('script[data-zone="12042471"]'))return;(function(s){s.dataset.zone='12042471',s.src='https://nap5k.com/tag.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))};var _d1=function(){setTimeout(_m1,2000);['pointerdown','keydown','scroll'].forEach(function(e){window.addEventListener(e,_m1,{once:true,passive:true})})};if(document.readyState==='complete'){_d1()}else{window.addEventListener('load',_d1,{once:true})}}`,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `if(!location.pathname.startsWith('/admin')&&!document.querySelector('script[data-zone="11970631"]')){var _m2=function(){if(document.querySelector('script[data-zone="11970631"]'))return;(function(s){s.dataset.zone='11970631',s.src='https://n6wxm.com/vignette.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))};var _d2=function(){setTimeout(_m2,2200);['pointerdown','keydown','scroll'].forEach(function(e){window.addEventListener(e,_m2,{once:true,passive:true})})};if(document.readyState==='complete'){_d2()}else{window.addEventListener('load',_d2,{once:true})}}`,
          }}
        />
      </head>
      <body className="min-h-screen bg-[#F5F5F7] text-[#333333] font-sans antialiased" suppressHydrationWarning>
        {/* Google Analytics */}
        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
              strategy="lazyOnload"
            />
            <Script id="google-analytics" strategy="lazyOnload">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
              `}
            </Script>
          </>
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <AnalyticsTracker />
        <MonetagAds />
        <FeedbackWidget />
        {children}
      </body>
    </html>
  );
}
