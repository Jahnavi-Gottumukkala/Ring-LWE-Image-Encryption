import React from 'react';
import { motion } from 'framer-motion';
import {
  Lock,
  Download,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  FileJson,
  KeyRound,
} from 'lucide-react';

export default function EncryptView({
  session,
  loading,
  onEncrypt,
  onNavigate,
}) {
  const kdfReady = session?.kdf?.status === 'DERIVED';
  const enc = session?.encryption;

  if (!session) {
    return (
      <div className="clean-card rounded-2xl p-10 text-center">
        <Lock className="mx-auto h-10 w-10 text-[#635bff]" />
        <h2 className="mt-4 font-display text-xl font-bold text-slate-900">
          No Active Image Session
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Upload an image first to begin authenticated AES-256-GCM encryption.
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
            Authenticated Image Encryption (DEM)
          </h1>
          <p className="text-sm text-slate-600">
            Encrypts raw RGB image data with AES-256-GCM, 96-bit nonce, AAD binding, and 128-bit authentication tag.
          </p>
        </div>

        <button
          onClick={() => onEncrypt(!kdfReady)}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#635bff] to-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/25 transition hover:brightness-110 disabled:opacity-50"
        >
          <Lock className="h-4 w-4" />
          {loading
            ? 'Encrypting Image...'
            : kdfReady
            ? 'Encrypt with AES-256-GCM'
            : 'Run KEM + KDF & Encrypt'}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <div className="clean-card lg:col-span-2 rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <h3 className="font-display text-sm font-bold text-slate-900">
              Original Plaintext Image
            </h3>
            <p className="font-mono text-[11px] text-slate-500 mt-0.5">
              {session.filename} ({session.width}×{session.height})
            </p>
            <div className="mt-4 flex items-center justify-center rounded-xl border border-slate-200 bg-[#f8faff] p-3">
              <img
                src={session.original_image_url}
                alt="Original"
                className="max-h-72 w-auto rounded-lg object-contain"
              />
            </div>
          </div>
          <div className="mt-4 rounded-xl border border-slate-200 bg-[#f8faff] p-3 font-mono text-xs space-y-1">
            <div className="flex justify-between">
              <span className="text-slate-500">Mode</span>
              <span className="font-semibold text-slate-900">{session.mode}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Raw RGB Bytes</span>
              <span className="font-semibold text-[#635bff]">
                {(session.width * session.height * 3).toLocaleString()} B
              </span>
            </div>
          </div>
        </div>

        <div className="clean-card lg:col-span-3 rounded-2xl p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-5 w-5 text-[#635bff]" />
              <h3 className="font-display text-base font-bold text-slate-900">
                AES-256-GCM Encryption Parameters
              </h3>
            </div>
            <span className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-0.5 font-mono text-[11px] font-semibold text-[#635bff]">
              AEAD Cipher
            </span>
          </div>

          <div>
            <div className="flex justify-between font-mono text-xs mb-2">
              <span className="text-slate-500">Encryption Pipeline Progress</span>
              <span className={enc ? 'font-semibold text-emerald-700' : 'text-[#635bff]'}>
                {loading ? 'Encrypting & Generating GCM Tag...' : enc ? '100% Complete' : 'Ready'}
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: loading ? '72%' : enc ? '100%' : '0%' }}
                transition={{ duration: 0.5 }}
                className="h-full rounded-full bg-gradient-to-r from-[#635bff] via-purple-500 to-emerald-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 font-mono text-xs">
            <div className="rounded-xl border border-slate-200 bg-[#f8faff] p-3.5">
              <span className="text-slate-500 block">Algorithm</span>
              <span className="mt-1 block font-bold text-slate-900">AES-256-GCM</span>
            </div>
            <div className="rounded-xl border border-slate-200 bg-[#f8faff] p-3.5">
              <span className="text-slate-500 block">256-Bit Encryption Key</span>
              <span className="mt-1 block font-semibold text-emerald-700 truncate">
                {enc?.aes_key_masked || session.kdf?.aes_key_masked || '•••• •••• [Derived on encrypt]'}
              </span>
            </div>
            <div className="rounded-xl border border-slate-200 bg-[#f8faff] p-3.5">
              <span className="text-slate-500 block">96-Bit Nonce (IV)</span>
              <span className="mt-1 block break-all font-semibold text-[#635bff]">
                {enc ? enc.nonce_hex : 'Generated via os.urandom(12)'}
              </span>
            </div>
            <div className="rounded-xl border border-slate-200 bg-[#f8faff] p-3.5">
              <span className="text-slate-500 block">128-Bit Authentication Tag</span>
              <span className="mt-1 block break-all font-semibold text-purple-700">
                {enc ? enc.auth_tag_hex : 'Computed during AES-GCM seal'}
              </span>
            </div>
            <div className="rounded-xl border border-slate-200 bg-[#f8faff] p-3.5">
              <span className="text-slate-500 block">Additional Authenticated Data</span>
              <span className="mt-1 block font-semibold text-slate-800">
                {enc ? enc.aad_text : `RGB:${session.width}x${session.height}`}
              </span>
            </div>
            <div className="rounded-xl border border-slate-200 bg-[#f8faff] p-3.5">
              <span className="text-slate-500 block">Encrypted JSON Package</span>
              <span className="mt-1 block font-semibold text-slate-800">
                {enc ? `encrypted_image.json (${enc.package_size_human})` : 'Not generated yet'}
              </span>
            </div>
          </div>

          {enc && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4 pt-2"
            >
              <div className="flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3.5">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                <div>
                  <p className="font-display text-sm font-bold text-emerald-900">
                    {enc.status_message}
                  </p>
                  <p className="font-mono text-[11px] text-emerald-700">
                    Encrypted {enc.ciphertext_bytes.toLocaleString()} bytes in {enc.encrypt_ms} ms
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={enc.download_url}
                  download="encrypted_image.json"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#635bff] px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-[#5248f5]"
                >
                  <Download className="h-4 w-4" />
                  Download Encrypted Package (JSON)
                </a>
                <button
                  onClick={() => onNavigate('decrypt')}
                  className="inline-flex items-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2.5 text-xs font-semibold text-[#635bff] hover:bg-indigo-100"
                >
                  <KeyRound className="h-4 w-4" />
                  Proceed to Decryption
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => onNavigate('mismatch')}
                  className="inline-flex items-center gap-2 rounded-xl border border-purple-200 bg-purple-50 px-4 py-2.5 text-xs font-semibold text-purple-700 hover:bg-purple-100"
                >
                  <FileJson className="h-4 w-4" />
                  Run One-Bit Mismatch
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
