'use client';

import React, { useState, useRef } from 'react';
import { Upload, Loader2 } from 'lucide-react';
import { getOptimizedCloudinaryUrl } from '@/lib/cloudinary';

interface ImageUploadProps {
  value: string;
  onChange: (url: string) => void;
  folder?: string;
}

export default function ImageUpload({
  value,
  onChange,
  folder = 'blog-covers',
}: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please upload an image file (JPG, PNG, WebP)');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('Image must be less than 5MB');
      return;
    }

    setUploading(true);
    setError('');
    setProgress(30);

    try {
      const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
      const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

      // 1. Direct Cloudinary Upload
      if (cloudName && uploadPreset) {
        setProgress(50);
        const formData = new FormData();
        formData.append('file', file);
        formData.append('upload_preset', uploadPreset);
        if (folder) formData.append('folder', folder);

        const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
          method: 'POST',
          body: formData,
        });

        if (!res.ok) {
          const errData = await res.json().catch(() => ({}));
          throw new Error(errData?.error?.message || 'Failed to upload image to Cloudinary');
        }

        const data = await res.json();
        const optimizedUrl = getOptimizedCloudinaryUrl(data.secure_url);
        onChange(optimizedUrl);
        setUploading(false);
        setProgress(100);
        setTimeout(() => setProgress(0), 500);
        if (fileInputRef.current) fileInputRef.current.value = '';
        return;
      }

      // 2. Fallback: Compress locally as optimized WebP
      const img = new globalThis.Image();
      const objectUrl = URL.createObjectURL(file);

      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        const MAX_WIDTH = 1200;
        const MAX_HEIGHT = 675;

        if (width > height) {
          if (width > MAX_WIDTH) {
            height = Math.round((height * MAX_WIDTH) / width);
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width = Math.round((width * MAX_HEIGHT) / height);
            height = MAX_HEIGHT;
          }
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          const compressedBase64 = canvas.toDataURL('image/webp', 0.7);

          onChange(compressedBase64);
          setUploading(false);
          setProgress(100);
          setTimeout(() => setProgress(0), 500);
          if (fileInputRef.current) fileInputRef.current.value = '';
        } else {
          throw new Error('Failed to get canvas context');
        }
        URL.revokeObjectURL(objectUrl);
      };

      img.onerror = () => {
        setError('Failed to read image file');
        setUploading(false);
        setProgress(0);
        URL.revokeObjectURL(objectUrl);
      };

      img.src = objectUrl;
    } catch (err: unknown) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
      setUploading(false);
      setProgress(0);
    }
  };

  return (
    <div className="space-y-3">
      {value ? (
        <div className="relative rounded-lg overflow-hidden border border-white/[0.12] bg-[#0B0F19] aspect-video group">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={value}
            alt="Uploaded preview"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/65 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="bg-white text-[#0B0F19] px-3 py-1.5 rounded-md text-xs font-semibold hover:bg-slate-200 cursor-pointer"
            >
              Change
            </button>
            <button
              type="button"
              onClick={() => onChange('')}
              className="bg-rose-500 text-white px-3 py-1.5 rounded-md text-xs font-semibold hover:bg-rose-600 cursor-pointer"
            >
              Remove
            </button>
          </div>
        </div>
      ) : (
        <div
          onClick={() => !uploading && fileInputRef.current?.click()}
          className={`border border-dashed rounded-lg p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-colors ${
            uploading
              ? 'bg-[#0B0F19] border-white/[0.15]'
              : 'bg-[#0B0F19] border-white/[0.15] hover:bg-white/[0.04] hover:border-white/30'
          }`}
        >
          {uploading ? (
            <>
              <Loader2 className="w-7 h-7 text-[#818CF8] animate-spin mb-2" />
              <p className="text-xs font-medium text-slate-300 font-mono tabular-nums">
                Uploading {progress}%...
              </p>
            </>
          ) : (
            <>
              <div className="w-10 h-10 rounded-lg bg-white/[0.06] border border-white/[0.08] flex items-center justify-center text-slate-300 mb-3">
                <Upload className="w-4 h-4" />
              </div>
              <p className="text-xs font-semibold text-white">Click to upload cover image</p>
              <p className="text-[11px] text-slate-500 mt-1">JPG, PNG, WebP up to 5MB</p>
            </>
          )}
        </div>
      )}

      {error && <p className="text-xs text-rose-400 font-medium">{error}</p>}

      <input
        type="file"
        ref={fileInputRef}
        accept="image/jpeg,image/png,image/webp,image/gif"
        className="hidden"
        onChange={handleUpload}
        disabled={uploading}
      />

      {!value && !uploading && (
        <div className="flex items-center gap-2 mt-2">
          <span className="text-[11px] text-slate-500 whitespace-nowrap">or URL:</span>
          <input
            type="text"
            placeholder="https://..."
            onChange={(e) => onChange(e.target.value)}
            className="flex-1 text-xs px-2.5 py-1.5 bg-[#0B0F19] border border-white/[0.12] rounded-md text-white placeholder:text-slate-500 focus:outline-none focus:border-white/30 focus:ring-2 focus:ring-white/10"
          />
        </div>
      )}
    </div>
  );
}
