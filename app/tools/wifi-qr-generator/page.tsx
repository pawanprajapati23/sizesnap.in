import React from 'react';
import {
  HardwareUtilityPage,
  buildUtilityMetadata,
  type UtilitySeoConfig,
} from '@/components/templates/HardwareUtilityPage';
import { WifiQrGeneratorTool } from '@/components/tool-ui/WifiQrGeneratorTool';

const CONFIG: UtilitySeoConfig = {
  slug: 'wifi-qr-generator',
  breadcrumbName: 'Wi-Fi QR Code Generator',
  badgeText: 'Instant Guest Wi-Fi Connect Card',
  trustBadge: '100% Local Password Privacy',
  title: 'Wi-Fi QR Code Generator – Free Printable Guest Wi-Fi Card',
  metaTitle: 'Free Wi-Fi QR Code Generator (Printable Card) | SizeSnap',
  metaDescription:
    'Create a scannable Wi-Fi QR code so guests can join your Wi-Fi instantly without typing passwords. Supports WPA/WPA2/WPA3, hidden networks & printable PNG card.',
  keywords: [
    'wifi qr code generator',
    'create wifi qr code free',
    'printable wifi qr card',
    'qr code for wifi password',
    'guest wifi qr maker',
    'scan to connect wifi qr',
  ],
  intro:
    'Stop spelling out long Wi-Fi passwords to guests, customers, or coworkers. Generate a scannable Wi-Fi QR code and download a clean printable Guest Wi-Fi Card that works automatically with iPhone Camera and Android phones—100% private inside your browser.',
  schemaName: 'SizeSnap Free Wi-Fi QR Code Generator',
  schemaDescription:
    'Client-side Wi-Fi QR code maker supporting WPA/WPA2/WPA3, WEP, open networks, hidden SSIDs, and printable guest PNG cards.',
  features: [
    {
      title: '1-Scan Auto Connect',
      desc: 'Guests simply point their iPhone or Android camera at the code to join your Wi-Fi instantly.',
    },
    {
      title: 'Printable Guest Card PNG',
      desc: 'Includes custom card heading and an optional toggle to hide or show the plain-text password on the print.',
    },
    {
      title: 'Zero Password Uploads',
      desc: 'Your Wi-Fi SSID and password never leave your device—encoded strictly on your local browser canvas.',
    },
  ],
  guideHeading: 'Tips for Creating a Reliable Printable Wi-Fi QR Card',
  guideLeft: {
    title: 'Double-Check Exact Network Details',
    points: [
      'Wi-Fi names (SSIDs) and passwords are 100% case-sensitive—verify capital letters, underscores, and spaces.',
      'Most modern routers (JioFiber, Airtel Xstream, TP-Link, Netgear) use WPA/WPA2/WPA3 encryption.',
      'Uncheck "Print password text on card" if you want guests to scan without visibly displaying your password on the wall.',
    ],
  },
  guideRight: {
    title: 'Where Wi-Fi QR Cards Shine',
    points: [
      'Living rooms and guest bedrooms so visiting family connects effortlessly.',
      'Cafes, salons, clinics, coaching centers, PG hostels, and Airbnb homestays.',
      'Office conference rooms and co-working desks—print and slip inside a small acrylic stand.',
    ],
  },
  howToName: 'How to Create a Scannable Wi-Fi QR Code',
  howToSteps: [
    {
      name: 'Enter Network Name & Password',
      text: 'Type your exact Wi-Fi SSID, select WPA/WPA2/WPA3 security, and enter your password.',
    },
    {
      name: 'Customize Printable Card Options',
      text: 'Choose whether to display the password text below the QR code and customize the card heading.',
    },
    {
      name: 'Download & Test Scan',
      text: 'Click "Download Printable Wi-Fi Card (PNG)" and test scanning it with your phone camera.',
    },
  ],
  faqs: [
    {
      q: 'Is it safe to type my Wi-Fi password into this generator?',
      a: 'Yes! SizeSnap generates the QR code 100% locally inside your browser using JavaScript. Your network name and password are never sent to any server or logged anywhere.',
    },
    {
      q: 'Does scanning a Wi-Fi QR code work on both iPhone and Android?',
      a: 'Yes! Both built-in iPhone Camera (iOS 11+) and Android Camera / Google Lens natively recognize standard WIFI: QR codes and prompt a 1-tap "Join Network" popup.',
    },
    {
      q: 'What if I change my Wi-Fi password later?',
      a: 'Wi-Fi QR codes are static (offline) codes. Whenever you update your router password, simply revisit this page and generate a fresh PNG card in 5 seconds.',
    },
  ],
  relatedSlugs: [
    'qr-barcode-scanner',
    'upi-qr-generator',
    'url-shortener',
    'internet-speed-test',
    'screen-ring-light',
    'online-ruler',
  ],
};

export const metadata = buildUtilityMetadata(CONFIG);

export default function WifiQrGeneratorPage() {
  return (
    <HardwareUtilityPage config={CONFIG}>
      <WifiQrGeneratorTool />
    </HardwareUtilityPage>
  );
}
