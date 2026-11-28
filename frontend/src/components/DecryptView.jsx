import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import {
  Unlock,
  Upload,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  FileJson,
  KeyRound,
} from 'lucide-react';

export default function DecryptView({
  session,
  loading,
  onDecryptActive,
  onDecryptPackageUpload,
  onNavigate,
}) {
  const fileRef = useRef(null);
  const dec = session?.decryption;
  const hasEncrypted = session?.encryption?.status === 'ENCRYPTED';

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-slate-900">
            Receiver-Side Image Decryption
          </h1>
          <p className="text-sm text-slate-600">
            Decapsulates the Ring-LWE ciphertext, derives the AES-256 key via HKDF, verifies the GCM tag, and recovers the image.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <input
            ref={fileRef}
            type="file"
            accept=".json,application/json"
            className="hidden"
            onChange={(e) => {
              if (e.target.files?.[0]) {
                onDecryptPackageUpload(e.target.files[0]);
                e.target.value = '';
              }
            }}
          />
          <button
            onClick={() => fileRef.current?.click()}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 shadow-sm transition hover:border-[#635bff]/50 hover:text-[#635bff] disabled:opacity-50"
          >
            <Upload className="h-4 w-4 text-[#635bff]" />
            Load Encrypted JSON Package
          </button>

          <button
            onClick={onDecryptActive}
            disabled={loading || !hasEncrypted}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-600/20 transition hover:bg-emerald-500 disabled:opacity-40"
          >
            <Unlock className="h-4 w-4" />
            {loading ? 'Decrypting & Verifying...' : 'Decrypt Active Package'}
          </button>
        </div>
      </div>

      {!hasEncrypted && !dec && (
        <div className="clean-card rounded-2xl p-8 text-center">
          <FileJson className="mx-auto h-10 w-10 text-[#635bff]" />
          <h2 className="mt-3 font-display text-lg font-bold text-slate-900">
            No Encrypted Package Loaded
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            Encrypt an image first or upload an exported <code className="text-[#635bff] font-semibold">encrypted_image.json</code> package from a stored session.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {[
          {
            step: '1. Receiver KEM Decapsulation',
            detail: dec
              ? `Secret recovered (FP: ${dec.receiver_secret_fingerprint})`
              : 'Uses Bob’s Ring-LWE secret key s to recover shared secret',
            done: Boolean(dec),
          },
          {
            step: '2. HKDF-SHA256 Derivation',
            detail: dec
              ? `AES-256 Key FP: ${dec.derived_key_fingerprint}`
              : 'Re-derives 256-bit AES key using package salt',
            done: Boolean(dec),
          },
          {
            step: '3. AES-GCM Tag Verification',
            detail: dec
              ? `Integrity: ${dec.integrity_status} (${dec.decrypt_ms} ms)`
              : 'Verifies 128-bit auth tag and AAD before releasing plaintext',
            done: dec?.integrity_status === 'PASS',
          },
        ].map((item) => (
          <div
            key={item.step}
            className={`clean-card rounded-2xl p-4 border ${
              item.done ? 'border-emerald-300 bg-emerald-50/40' : 'border-slate-200'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-sm font-bold text-slate-900">
                {item.step}
              </span>
              {item.done ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              ) : (
                <KeyRound className="h-4 w-4 text-slate-400" />
              )}
            </div>
            <p className="mt-2 font-mono text-xs text-slate-600">{item.detail}</p>
          </div>
        ))}
      </div>

      {dec && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="clean-card rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 flex items-center justify-between">
              <div>
                <p className="font-mono text-[11px] uppercase text-slate-500">
                  Image Recovery Status
                </p>
                <p className="mt-1 font-display text-lg font-extrabold text-emerald-800">
                  {dec.recovery_status} — {dec.width} × {dec.height} px
                </p>
              </div>
              <CheckCircle2 className="h-7 w-7 text-emerald-600" />
            </div>

            <div className="clean-card rounded-2xl border border-indigo-200 bg-indigo-50/50 p-4 flex items-center justify-between">
              <div>
                <p className="font-mono text-[11px] uppercase text-slate-500">
                  Integrity Verification Status
                </p>
                <p className="mt-1 font-display text-lg font-extrabold text-[#4338ca]">
                  AES-GCM Auth Tag: {dec.integrity_status}
                </p>
              </div>
              <ShieldCheck className="h-7 w-7 text-[#635bff]" />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="clean-card rounded-2xl p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-display text-sm font-bold text-slate-900">
                  Original Image
                </h3>
                <span className="font-mono text-[11px] text-slate-500">
                  {session?.width} × {session?.height}
                </span>
              </div>
              <div className="flex min-h-[260px] items-center justify-center rounded-xl border border-slate-200 bg-[#f8faff] p-3">
                {dec.original_image_url ? (
                  <img
                    src={dec.original_image_url}
                    alt="Original"
                    className="max-h-80 w-auto rounded-lg object-contain"
                  />
                ) : (
                  <span className="text-xs text-slate-500">Original preview unavailable</span>
                )}
              </div>
            </div>

            <div className="clean-card rounded-2xl border border-emerald-200 p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-display text-sm font-bold text-emerald-800">
                  Decrypted Image
                </h3>
                <span className="font-mono text-[11px] font-semibold text-emerald-700">
                  {dec.width} × {dec.height} • {dec.decrypted_size_human}
                </span>
              </div>
              <div className="flex min-h-[260px] items-center justify-center rounded-xl border border-slate-200 bg-[#f8faff] p-3">
                <img
                  src={dec.decrypted_image_url}
                  alt="Decrypted"
                  className="max-h-80 w-auto rounded-lg object-contain"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap justify-end gap-3">
            <button
              onClick={() => onNavigate('mismatch')}
              className="inline-flex items-center gap-2 rounded-xl border border-purple-200 bg-purple-50 px-4 py-2.5 text-xs font-semibold text-purple-700 hover:bg-purple-100"
            >
              Simulate One-Bit Key Mismatch
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={() => onNavigate('compare')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#635bff] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#5248f5]"
            >
              Open Visual Comparison
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
