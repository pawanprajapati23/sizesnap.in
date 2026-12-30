'use client';

import React, { Suspense } from 'react';
import dynamic from 'next/dynamic';
import type { HindiToolWidgetType } from '@/data/hindi-tools';

function ToolLoadingBox() {
  return (
    <div className="bg-white rounded-[6px] border border-gray-200 p-8 text-center text-sm text-gray-500">
      टूल लोड हो रहा है...
    </div>
  );
}

const KbCompressor = dynamic(
  () => import('@/components/tool-ui/KbCompressor').then((m) => m.KbCompressor),
  { loading: () => <ToolLoadingBox /> }
);

const CompressPdfTool = dynamic(
  () => import('@/components/tool-ui/CompressPdfTool').then((m) => m.CompressPdfTool),
  { loading: () => <ToolLoadingBox /> }
);

const PassportPhotoMaker = dynamic(
  () => import('@/components/tool-ui/PassportPhotoMaker').then((m) => m.PassportPhotoMaker),
  { loading: () => <ToolLoadingBox /> }
);

const IdCardMergerTool = dynamic(
  () => import('@/components/tool-ui/IdCardMergerTool').then((m) => m.IdCardMergerTool),
  { loading: () => <ToolLoadingBox /> }
);

const UnlockPdfTool = dynamic(
  () => import('@/components/tool-ui/UnlockPdfTool').then((m) => m.UnlockPdfTool),
  { loading: () => <ToolLoadingBox /> }
);

const ThumbImpressionResizerTool = dynamic(
  () => import('@/components/tool-ui/ThumbImpressionResizerTool').then((m) => m.ThumbImpressionResizerTool),
  { loading: () => <ToolLoadingBox /> }
);

const UpscTripleSignatureTool = dynamic(
  () => import('@/components/tool-ui/UpscTripleSignatureTool').then((m) => m.UpscTripleSignatureTool),
  { loading: () => <ToolLoadingBox /> }
);

const PhotoComplianceCheckerTool = dynamic(
  () => import('@/components/tool-ui/PhotoComplianceCheckerTool').then((m) => m.PhotoComplianceCheckerTool),
  { loading: () => <ToolLoadingBox /> }
);

const NeetFingerThumbTool = dynamic(
  () => import('@/components/tool-ui/NeetFingerThumbTool').then((m) => m.NeetFingerThumbTool),
  { loading: () => <ToolLoadingBox /> }
);

interface HindiToolRendererProps {
  widgetType: HindiToolWidgetType;
  targetKb?: number;
}

export function HindiToolRenderer({ widgetType, targetKb }: HindiToolRendererProps) {
  switch (widgetType) {
    case 'kb-compressor':
      return (
        <Suspense fallback={<ToolLoadingBox />}>
          <KbCompressor initialTargetKb={targetKb} showSeoContent={false} />
        </Suspense>
      );
    case 'compress-pdf':
      return <CompressPdfTool initialTargetKB={targetKb || 140} />;
    case 'passport-photo':
      return <PassportPhotoMaker />;
    case 'id-card-merger':
      return <IdCardMergerTool />;
    case 'unlock-pdf':
      return <UnlockPdfTool />;
    case 'thumb-impression':
      return <ThumbImpressionResizerTool />;
    case 'upsc-triple-sign':
      return <UpscTripleSignatureTool />;
    case 'photo-checker':
      return <PhotoComplianceCheckerTool />;
    case 'neet-finger-thumb':
      return <NeetFingerThumbTool />;
    default:
      return null;
  }
}
