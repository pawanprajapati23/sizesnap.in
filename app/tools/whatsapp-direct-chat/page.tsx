import React from 'react';
import {
  HardwareUtilityPage,
  buildUtilityMetadata,
  type UtilitySeoConfig,
} from '@/components/templates/HardwareUtilityPage';
import { WhatsappDirectChatTool } from '@/components/tool-ui/WhatsappDirectChatTool';

const CONFIG: UtilitySeoConfig = {
  slug: 'whatsapp-direct-chat',
  breadcrumbName: 'WhatsApp Direct Chat & Link',
  badgeText: 'Daily Communication Utility',
  trustBadge: 'No Contact Save + Free QR Code',
  applicationCategory: 'CommunicationApplication',
  relatedHeading: 'Related QR & Daily Utility Tools',
  title: 'WhatsApp Direct Chat Without Saving Number + QR Link',
  metaTitle: 'WhatsApp Direct Chat Without Saving Number — wa.me Link & QR',
  metaDescription:
    'Send a WhatsApp message to any phone number without saving it in contacts. Create shareable wa.me chat links & downloadable WhatsApp QR codes free.',
  keywords: [
    'whatsapp direct chat without saving number',
    'send whatsapp message without saving contact',
    'whatsapp link generator wa.me',
    'whatsapp qr code generator free',
    'direct whatsapp chat india +91',
  ],
  intro:
    'Message any phone number on WhatsApp instantly without cluttering your phonebook with temporary contacts—perfect for delivery partners, clients, cyber cafes, and OLX/property inquiries. Also generates a shareable wa.me link and printable WhatsApp QR code.',
  schemaName: 'SizeSnap WhatsApp Direct Chat & QR Generator',
  schemaDescription:
    'Free online tool to open WhatsApp chat without saving phone numbers, generate pre-filled wa.me links, and download WhatsApp QR codes.',
  features: [
    {
      title: '1-Click Direct Chat (+91 Ready)',
      desc: 'Type any 10-digit Indian or international mobile number and launch WhatsApp Web or App immediately.',
    },
    {
      title: 'Custom Pre-Filled Message Links',
      desc: 'Create branded wa.me links with an automatic greeting for Instagram bios, websites, and invoices.',
    },
    {
      title: 'Downloadable WhatsApp QR PNG',
      desc: 'Generate a clean scannable WhatsApp Chat QR code for shop counters, visiting cards, and flyers.',
    },
  ],
  guideHeading: 'How Businesses & Individuals Use WhatsApp Direct Links',
  guideLeft: {
    title: 'Everyday Personal Use Cases',
    points: [
      'Share your live location with delivery drivers, cab drivers, or electricians without saving their numbers.',
      'Send documents or photos at a cyber cafe / print shop instantly without adding temporary contacts.',
      'Zero contact sync clutter on Google Contacts or iCloud.',
    ],
  },
  guideRight: {
    title: 'Boost Sales with WhatsApp Chat QR Codes',
    points: [
      'Add a pre-filled message like "Hi, I want to enquire about your products" and copy the wa.me link to your Instagram bio.',
      'Download the WhatsApp QR PNG and place it on shop desks, pamphlets, or product packaging.',
      '100% privacy—SizeSnap never logs, stores, or views any phone numbers or messages you enter.',
    ],
  },
  howToName: 'How to Send a WhatsApp Message Without Saving a Number',
  howToSteps: [
    { name: 'Select Country Code & Type Number', text: 'Keep +91 for India (or pick another country) and enter the recipient’s mobile number.' },
    { name: 'Add Optional Message', text: 'Type an optional greeting message to pre-fill the chat box automatically.' },
    { name: 'Open Chat or Download QR', text: 'Click Open WhatsApp Chat Now, copy your wa.me link, or download the QR PNG.' },
  ],
  faqs: [
    {
      q: 'Does this work on both Android, iPhone, and WhatsApp Web?',
      a: 'Yes! Official wa.me links open directly inside the WhatsApp mobile app on Android/iOS and inside WhatsApp Web/Desktop on laptops.',
    },
    {
      q: 'Do you store the phone numbers I enter?',
      a: 'Never. The link and QR code are built purely inside your browser—zero phone numbers or messages are ever sent to any server.',
    },
    {
      q: 'Can I create a permanent WhatsApp QR code for my shop?',
      a: 'Yes! Because wa.me links never expire, the QR PNG you download works forever as long as your WhatsApp phone number stays active.',
    },
  ],
  relatedSlugs: [
    'upi-qr-generator',
    'wifi-qr-generator',
    'qr-barcode-scanner',
    'url-shortener',
    'gst-invoice-generator',
    'crop-image',
  ],
};

export const metadata = buildUtilityMetadata(CONFIG);

export default function WhatsappDirectChatPage() {
  return (
    <HardwareUtilityPage config={CONFIG}>
      <WhatsappDirectChatTool />
    </HardwareUtilityPage>
  );
}
