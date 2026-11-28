import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  UploadCloud,
  Image as ImageIcon,
  Trash2,
  RefreshCw,
  Lock,
  Sparkles,
  CheckCircle2,
  FileCheck2,
  ArrowRight,
} from 'lucide-react';

export default function UploadView({
  session,
  hasSample,
  loading,
  onUploadFile,
  onUploadSample,
  onRemoveImage,
  onQuickEncrypt,
  onNavigate,
}) {
  const inputRef = useRef(null);
  const [dragOver, setDragOver] = useState(false);

  const handleFiles = (files) => {
    if (!files || files.length === 0) return;
    onUploadFile(files[0]);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    handleFiles(e.dataTransfer.files);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-slate-900">
            Image Encryption Workspace
          </h1>
          <p className="text-sm text-slate-600">
            Upload a PNG, JPG, or JPEG image to normalize into RGB pixel space for Ring-LWE + AES-256-GCM encryption.
          </p>
        </div>
        {hasSample && !session && (
          <button
            onClick={onUploadSample}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl border border-indigo-200 bg-white px-4 py-2 text-xs font-semibold text-[#635bff] shadow-sm transition hover:bg-indigo-50 disabled:opacity-50"
          >
            <Sparkles className="h-4 w-4" />
            Load Lab Sample Image
          </button>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept=".png,.jpg,.jpeg,image/png,image/jpeg"
        className="hidden"
        onChange={(e) => {
          handleFiles(e.target.files);
          e.target.value = '';
        }}
      />

      {!session ? (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          className={`clean-card flex flex-col items-center justify-center rounded-3xl border-2 border-dashed p-12 text-center transition-all ${
            dragOver
              ? 'border-[#635bff] bg-indigo-50/70'
              : 'border-indigo-200 hover:border-[#635bff]/60'
          }`}
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 border border-indigo-200 text-[#635bff]">
            <UploadCloud className="h-8 w-8" />
          </div>
          <h2 className="mt-5 font-display text-xl font-bold text-slate-900">
            Drag &amp; Drop Image Here
          </h2>
          <p className="mt-2 max-w-md text-sm text-slate-600">
            Supports lossless PNG and JPEG/JPG formats. Images are converted cleanly to RGB buffers on the Python backend.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => inputRef.current?.click()}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl bg-[#635bff] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/25 transition hover:bg-[#5248f5] disabled:opacity-50"
            >
              <ImageIcon className="h-4 w-4" />
              {loading ? 'Uploading...' : 'Browse Image'}
            </button>
            {hasSample && (
              <button
                onClick={onUploadSample}
                disabled={loading}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-[#635bff]/40 hover:text-[#635bff] disabled:opacity-50"
              >
                <Sparkles className="h-4 w-4 text-[#635bff]" />
                Use Project Sample
              </button>
            )}
          </div>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 gap-6 lg:grid-cols-5"
        >
          {/* Image Preview */}
          <div className="clean-card lg:col-span-3 rounded-2xl p-5">
            <div className="flex items-center justify-between pb-4">
              <div className="flex items-center gap-2">
                <FileCheck2 className="h-4 w-4 text-emerald-600" />
                <span className="font-display text-sm font-bold text-slate-900">
                  Uploaded Image Preview
                </span>
              </div>
              <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700">
                RGB Normalized
              </span>
            </div>
            <div className="flex min-h-[300px] items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-[#f8faff] p-3">
              <img
                src={session.original_image_url}
                alt={session.filename}
                className="max-h-[420px] w-auto rounded-lg object-contain shadow-md"
              />
            </div>
          </div>

          {/* Metadata & Actions */}
          <div className="clean-card lg:col-span-2 flex flex-col justify-between rounded-2xl p-5">
            <div className="space-y-4">
              <h3 className="font-display text-base font-bold text-slate-900">
                Image Telemetry &amp; Controls
              </h3>

              <div className="space-y-2.5 rounded-xl border border-slate-200 bg-[#f8faff] p-4 font-mono text-xs">
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">File Name</span>
                  <span className="truncate font-semibold text-slate-900">{session.filename}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">Dimensions</span>
                  <span className="font-semibold text-[#635bff]">
                    {session.width} × {session.height} px
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">Upload Size</span>
                  <span className="text-slate-800">{session.uploaded_size_human}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">PNG Buffer Size</span>
                  <span className="text-slate-800">{session.png_size_human}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">Total Pixels</span>
                  <span className="text-slate-800">
                    {session.pixel_count?.toLocaleString()}
                  </span>
                </div>
                <div className="border-t border-slate-200 pt-2">
                  <span className="text-slate-500 block mb-1">RGB Pixel SHA-256</span>
                  <span className="break-all text-[11px] font-medium text-emerald-700">
                    {session.pixel_sha256}
                  </span>
                </div>
              </div>

              {session.encryption?.status === 'ENCRYPTED' && (
                <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{session.encryption.status_message}</span>
                </div>
              )}
            </div>

            <div className="mt-6 space-y-3">
              <button
                onClick={onQuickEncrypt}
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#635bff] to-purple-600 px-4 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-500/25 transition hover:brightness-110 disabled:opacity-50"
              >
                <Lock className="h-4 w-4" />
                {loading ? 'Processing Cryptographic Pipeline...' : 'Encrypt Image'}
              </button>

              <button
                onClick={() => onNavigate('kem')}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50/70 px-4 py-2.5 text-xs font-semibold text-[#635bff] transition hover:bg-indigo-100/70"
              >
                Step-by-Step: Go to Ring-LWE KEM
                <ArrowRight className="h-3.5 w-3.5" />
              </button>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <button
                  onClick={() => inputRef.current?.click()}
                  disabled={loading}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-[#635bff]/40 hover:text-[#635bff] disabled:opacity-50"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  Replace Image
                </button>
                <button
                  onClick={onRemoveImage}
                  disabled={loading}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-600 transition hover:bg-rose-100 disabled:opacity-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Remove Image
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
