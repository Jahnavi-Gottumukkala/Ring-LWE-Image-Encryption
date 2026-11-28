import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  GitCompare,
  CheckCircle2,
  RefreshCw,
  Image as ImageIcon,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';

export default function CompareView({
  session,
  comparison,
  loading,
  onFetchComparison,
  onNavigate,
}) {
  useEffect(() => {
    if (session?.session_id) {
      onFetchComparison(session.session_id);
    }
  }, [session?.session_id, session?.decryption?.decrypted_sha256, session?.mismatch?.noise_image_url]);

  if (!session) {
    return (
      <div className="clean-card rounded-2xl p-10 text-center">
        <GitCompare className="mx-auto h-10 w-10 text-[#635bff]" />
        <h2 className="mt-4 font-display text-xl font-bold text-slate-900">
          No Active Image Session
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Upload, encrypt, decrypt, and simulate mismatch to compare all three images side by side.
        </p>
        <button
          onClick={() => onNavigate('upload')}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#635bff] px-5 py-2.5 text-sm font-semibold text-white"
        >
          Go to Image Upload
        </button>
      </div>
    );
  }

  const cards = comparison?.cards;
  const ver = comparison?.verification;

  const cardOrder = [
    { key: 'original', accent: 'border-indigo-200', badge: 'Reference Plaintext' },
    { key: 'decrypted', accent: 'border-emerald-200', badge: 'AEAD Recovered' },
    { key: 'noise', accent: 'border-purple-200', badge: 'Visual Noise Illustration' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-slate-900">
            Visual &amp; Cryptographic Image Comparison
          </h1>
          <p className="text-sm text-slate-600">
            Compares dimensions, file sizes, SHA-256 pixel digests, and pixel-level equality across all outputs.
          </p>
        </div>

        <button
          onClick={() => onFetchComparison(session.session_id)}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-xl border border-indigo-200 bg-white px-4 py-2 text-xs font-semibold text-[#635bff] shadow-sm hover:bg-indigo-50 disabled:opacity-50"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          Recompute SHA-256 &amp; Pixel Check
        </button>
      </div>

      {ver && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`clean-card rounded-2xl p-5 border ${
            ver.pixel_identical
              ? 'border-emerald-300 bg-emerald-50/60'
              : 'border-slate-200'
          }`}
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              {ver.pixel_identical ? (
                <CheckCircle2 className="h-7 w-7 text-emerald-600 shrink-0" />
              ) : (
                <AlertCircle className="h-7 w-7 text-amber-500 shrink-0" />
              )}
              <div>
                <h2 className="font-display text-base font-bold text-slate-900">
                  {ver.pixel_identical
                    ? 'SUCCESS: Original and Decrypted images are pixel-identical!'
                    : ver.status === 'PENDING'
                    ? 'Awaiting Decryption to Complete Pixel-Level Verification'
                    : 'Mismatch Detected Between Original and Decrypted Images'}
                </h2>
                <p className="font-mono text-xs text-slate-600 mt-0.5">
                  Dimensions Match: {ver.dimensions_match ? 'YES' : 'NO'} • SHA-256 Match:{' '}
                  {ver.sha256_match ? 'YES' : 'NO'} • Pixel Differences:{' '}
                  {ver.pixel_diff_count !== null
                    ? `${ver.pixel_diff_count} / ${ver.total_pixels?.toLocaleString()}`
                    : 'Pending'}
                </p>
              </div>
            </div>
            {ver.pixel_identical && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-100 px-3 py-1 font-mono text-xs font-bold text-emerald-800">
                <ShieldCheck className="h-4 w-4" />
                100% IDENTICAL
              </span>
            )}
          </div>
        </motion.div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {cardOrder.map(({ key, accent, badge }) => {
          const card = cards?.[key];
          return (
            <div key={key} className={`clean-card rounded-2xl p-5 border ${accent} flex flex-col`}>
              <div className="flex items-center justify-between gap-2 pb-3">
                <h3 className="font-display text-base font-bold text-slate-900">
                  {card?.title || key}
                </h3>
                <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-slate-600">
                  {badge}
                </span>
              </div>

              {card?.available ? (
                <>
                  <div className="flex h-60 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-[#f8faff] p-2">
                    <img
                      src={card.image_url}
                      alt={card.title}
                      className="max-h-full w-auto rounded object-contain"
                    />
                  </div>
                  <div className="mt-4 space-y-2 rounded-xl border border-slate-200 bg-[#f8faff] p-3.5 font-mono text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Dimensions</span>
                      <span className="font-semibold text-[#635bff]">{card.dimensions}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">PNG File Size</span>
                      <span className="font-semibold text-slate-800">{card.file_size_human}</span>
                    </div>
                    <div className="border-t border-slate-200 pt-2">
                      <span className="text-slate-500 block mb-1">RGB SHA-256 Digest</span>
                      <span
                        className={`break-all text-[11px] font-medium ${
                          key === 'noise'
                            ? 'text-purple-700'
                            : card.sha256_matches_original === false
                            ? 'text-rose-600'
                            : 'text-emerald-700'
                        }`}
                      >
                        {card.sha256}
                      </span>
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-[#f8faff] p-8 text-center min-h-[300px]">
                  <ImageIcon className="h-8 w-8 text-slate-400" />
                  <p className="mt-3 text-xs text-slate-600">
                    {key === 'decrypted'
                      ? 'Run Image Decryption to generate decrypted_image.png.'
                      : 'Run One-Bit Mismatch Simulation to generate static_noise_demo.png.'}
                  </p>
                  <button
                    onClick={() => onNavigate(key === 'decrypted' ? 'decrypt' : 'mismatch')}
                    className="mt-4 rounded-lg bg-[#635bff] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#5248f5]"
                  >
                    {key === 'decrypted' ? 'Open Decryption' : 'Run Mismatch Simulation'}
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
