import React from 'react';
import { motion } from 'framer-motion';
import {
  Cpu,
  KeyRound,
  Shield,
  ArrowRight,
  Lock,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';

export default function KdfView({
  session,
  loading,
  onDeriveKdf,
  onNavigate,
}) {
  const kemReady = session?.kem?.status === 'ESTABLISHED';
  const kdf = session?.kdf;

  if (!session) {
    return (
      <div className="clean-card rounded-2xl p-10 text-center">
        <Cpu className="mx-auto h-10 w-10 text-[#635bff]" />
        <h2 className="mt-4 font-display text-xl font-bold text-slate-900">
          No Active Session
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Upload an image and establish a Ring-LWE shared secret first.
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

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-slate-900">
            Key Derivation Function (HKDF-SHA256)
          </h1>
          <p className="text-sm text-slate-600">
            Extracts and expands the Ring-LWE shared secret into a cryptographically uniform 256-bit AES-GCM key.
          </p>
        </div>

        <button
          onClick={onDeriveKdf}
          disabled={loading || !kemReady}
          className="inline-flex items-center gap-2 rounded-xl bg-[#635bff] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/25 transition hover:bg-[#5248f5] disabled:opacity-40"
        >
          <Sparkles className="h-4 w-4" />
          {loading ? 'Deriving 256-bit Key...' : 'Derive AES-256 Key'}
        </button>
      </div>

      {!kemReady && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900 flex items-center justify-between gap-4">
          <span>Establish the Ring-LWE shared secret in the KEM stage before running HKDF.</span>
          <button
            onClick={() => onNavigate('kem')}
            className="shrink-0 rounded-lg bg-amber-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-amber-500"
          >
            Open Ring-LWE KEM
          </button>
        </div>
      )}

      <div className="clean-card rounded-2xl p-6 space-y-6">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3 lg:items-center">
          <div className="space-y-4">
            <div className="rounded-xl border border-indigo-200 bg-[#f8faff] p-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[#635bff]">
                <KeyRound className="h-4 w-4" />
                Input Keying Material (IKM)
              </div>
              <p className="mt-2 font-mono text-xs font-semibold text-slate-800">
                {session.kem?.shared_secret_masked || '•••• •••• •••• •••• [256-bit masked]'}
              </p>
              <p className="mt-1 font-mono text-[11px] text-slate-500">
                Fingerprint: {session.kem?.shared_secret_fingerprint || 'Pending KEM'}
              </p>
            </div>

            <div className="rounded-xl border border-blue-200 bg-[#f8faff] p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-blue-700">
                  Random Salt (128-bit)
                </span>
                <span className="font-mono text-[10px] text-slate-500">os.urandom(16)</span>
              </div>
              <p className="mt-2 break-all font-mono text-xs text-slate-800">
                {kdf ? kdf.salt_hex : 'Generated dynamically on derivation'}
              </p>
              {kdf && (
                <p className="mt-1 font-mono text-[11px] text-slate-500 truncate">
                  Base64: {kdf.salt_b64}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col items-center justify-center rounded-2xl border border-purple-200 bg-gradient-to-b from-[#f5f3ff] to-white p-6 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#635bff] text-white shadow-md shadow-indigo-500/25">
              <Cpu className={`h-8 w-8 ${loading ? 'animate-spin' : ''}`} />
            </div>
            <h3 className="mt-4 font-display text-lg font-extrabold text-slate-900">HKDF-SHA256</h3>
            <p className="mt-1 font-mono text-[11px] text-slate-500">
              Extract + Expand • 32 Bytes (256-bit)
            </p>
            <div className="mt-4 w-full">
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                <motion.div
                  initial={{ width: '0%' }}
                  animate={{ width: loading ? '75%' : kdf ? '100%' : '0%' }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  className="h-full rounded-full bg-gradient-to-r from-[#635bff] to-purple-500"
                />
              </div>
              <p className="mt-2 font-mono text-[11px] text-slate-600">
                {loading
                  ? 'Executing HMAC-SHA256 extraction & expansion...'
                  : kdf
                  ? `Derived in ${kdf.derive_ms} ms`
                  : 'Ready to derive'}
              </p>
            </div>
            <div className="mt-3 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono text-[10px] text-slate-600">
              info: "RingLWE-Image-Encryption-Demo-v1"
            </div>
          </div>

          <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-xs font-bold text-emerald-700">
                <Shield className="h-4 w-4" />
                Derived AES-256 Key
              </span>
              <span className="rounded-md bg-emerald-100 border border-emerald-200 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-700">
                MASKED
              </span>
            </div>

            <div className="rounded-lg border border-emerald-200 bg-white p-3 font-mono text-xs font-semibold text-emerald-800">
              {kdf ? kdf.aes_key_masked : '•••• •••• •••• •••• •••• •••• •••• ••••'}
            </div>

            <div className="space-y-1 font-mono text-[11px] text-slate-600">
              <p>
                Key Length: <span className="font-semibold text-slate-900">256 bits (32 bytes)</span>
              </p>
              <p>
                Key Fingerprint:{' '}
                <span className="font-semibold text-[#635bff]">
                  {kdf ? kdf.aes_key_fingerprint : 'Not yet derived'}
                </span>
              </p>
              <p className="text-[10px] text-slate-500 pt-1">
                Security Policy: Raw AES key bytes stay exclusively on the Python backend and are never exposed in plaintext.
              </p>
            </div>
          </div>
        </div>

        {kdf && (
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-3.5">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-emerald-900">
              <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
              <span>256-bit AES-GCM session key derived via HKDF-SHA256.</span>
            </div>
            <button
              onClick={() => onNavigate('encrypt')}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500"
            >
              <Lock className="h-3.5 w-3.5" />
              Proceed to AES-256-GCM Encryption
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
