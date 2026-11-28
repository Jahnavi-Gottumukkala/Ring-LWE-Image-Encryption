import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ShieldAlert,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Cpu,
  ArrowRight,
  Zap,
} from 'lucide-react';

export default function MismatchView({
  session,
  loading,
  onSimulateMismatch,
  onNavigate,
}) {
  const [byteIndex, setByteIndex] = useState(0);
  const [bitIndex, setBitIndex] = useState(0);

  const hasEncrypted = session?.encryption?.status === 'ENCRYPTED';
  const sim = session?.mismatch;

  if (!session) {
    return (
      <div className="clean-card rounded-2xl p-10 text-center">
        <ShieldAlert className="mx-auto h-10 w-10 text-[#635bff]" />
        <h2 className="mt-4 font-display text-xl font-bold text-slate-900">
          No Active Encrypted Session
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Upload and encrypt an image first to run the One-Bit Key Mismatch Simulation.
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

  const xorHex = `0x${(1 << bitIndex).toString(16).padStart(2, '0')}`;
  const xorBin = (1 << bitIndex).toString(2).padStart(8, '0');

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-flex items-center rounded-full border border-purple-200 bg-purple-50 px-3 py-0.5 font-mono text-[11px] font-semibold text-purple-700 mb-2">
            CORE EXPERIMENTAL ANALYSIS
          </span>
          <h1 className="font-display text-2xl font-extrabold text-slate-900">
            One-Bit Key Mismatch Simulation
          </h1>
          <p className="text-sm text-slate-600">
            Demonstrates avalanche sensitivity and AEAD authentication rejection when a single bit of the shared secret is flipped via XOR.
          </p>
        </div>

        <button
          onClick={() => onSimulateMismatch(byteIndex, bitIndex)}
          disabled={loading || !hasEncrypted}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#635bff] via-purple-600 to-rose-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-purple-500/25 transition hover:brightness-110 disabled:opacity-40"
        >
          <Zap className="h-4 w-4" />
          {loading ? 'Running Simulation...' : 'Simulate One-Bit Key Mismatch'}
        </button>
      </div>

      {!hasEncrypted && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900 flex items-center justify-between gap-4">
          <span>Encrypt the active image before testing one-bit shared secret corruption.</span>
          <button
            onClick={() => onNavigate('encrypt')}
            className="shrink-0 rounded-lg bg-amber-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-amber-500"
          >
            Go to Encryption
          </button>
        </div>
      )}

      <div className="clean-card rounded-2xl p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-display text-base font-bold text-slate-900">
              XOR Bit-Flip Injection Parameters
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Select which byte (0–31) and bit (0–7) of the 256-bit shared secret to flip:{' '}
              <code className="font-semibold text-[#635bff]">wrong_secret[{byteIndex}] ^= {xorHex}</code>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 font-mono text-xs">
            <label className="flex items-center gap-2">
              <span className="text-slate-600">Byte Index:</span>
              <select
                value={byteIndex}
                onChange={(e) => setByteIndex(Number(e.target.value))}
                className="rounded-lg border border-slate-200 bg-[#f8faff] px-2.5 py-1.5 font-semibold text-[#635bff] outline-none focus:border-[#635bff]"
              >
                {Array.from({ length: 32 }, (_, i) => (
                  <option key={i} value={i}>
                    Byte {i}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex items-center gap-2">
              <span className="text-slate-600">Bit Position:</span>
              <select
                value={bitIndex}
                onChange={(e) => setBitIndex(Number(e.target.value))}
                className="rounded-lg border border-slate-200 bg-[#f8faff] px-2.5 py-1.5 font-semibold text-purple-700 outline-none focus:border-purple-500"
              >
                {Array.from({ length: 8 }, (_, b) => (
                  <option key={b} value={b}>
                    Bit {b} (0x{(1 << b).toString(16).padStart(2, '0')})
                  </option>
                ))}
              </select>
            </label>

            <div className="rounded-lg border border-purple-200 bg-purple-50 px-3 py-1.5 font-semibold text-purple-800">
              XOR Mask: {xorHex} ({xorBin})
            </div>
          </div>
        </div>
      </div>

      {sim && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="clean-card rounded-2xl p-5">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 mb-3">
              <Cpu className="h-4 w-4 text-[#635bff]" />
              One-Bit XOR Modification &amp; Avalanche Effect
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3 font-mono text-xs">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3.5">
                <span className="text-slate-500 block">Correct Shared Secret</span>
                <span className="mt-1 block font-semibold text-emerald-800">{sim.correct_key.secret_masked}</span>
                <span className="mt-1 block text-[11px] text-slate-500">
                  Bit[{sim.byte_index}:{sim.bit_index}] = {sim.original_bit_value} • FP: {sim.correct_key.secret_fingerprint}
                </span>
              </div>
              <div className="rounded-xl border border-purple-200 bg-purple-50 p-3.5 flex flex-col justify-center">
                <span className="text-purple-900 font-bold">
                  XOR Operation: secret[{sim.byte_index}] ^= {sim.xor_mask_hex}
                </span>
                <span className="mt-1 text-[11px] text-purple-700">
                  Global Bit #{sim.global_bit_offset}: {sim.original_bit_value} → {sim.flipped_bit_value} (Mask {sim.xor_mask_binary})
                </span>
              </div>
              <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-3.5">
                <span className="text-slate-500 block">Modified Shared Secret</span>
                <span className="mt-1 block font-semibold text-rose-700">{sim.modified_key.secret_masked}</span>
                <span className="mt-1 block text-[11px] text-slate-500">
                  Bit[{sim.byte_index}:{sim.bit_index}] = {sim.flipped_bit_value} • FP: {sim.modified_key.secret_fingerprint}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Correct Key Card */}
            <div className="clean-card rounded-2xl border border-emerald-200 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-6 w-6 text-emerald-600" />
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    Correct Key
                  </h3>
                </div>
                <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-xs font-bold text-emerald-700">
                  Authentication PASS
                </span>
              </div>

              <div className="space-y-2.5 rounded-xl border border-slate-200 bg-[#f8faff] p-4 font-mono text-xs">
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">HKDF Derived Key</span>
                  <span className="font-semibold text-emerald-700 truncate">{sim.correct_key.aes_key_masked}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">Key Fingerprint</span>
                  <span className="font-semibold text-[#635bff]">{sim.correct_key.aes_key_fingerprint}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">AES-256-GCM Tag Check</span>
                  <span className="text-emerald-700 font-bold">PASS ({sim.correct_key.latency_ms} ms)</span>
                </div>
              </div>

              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-sm font-semibold text-emerald-900">
                Image successfully recovered.
              </div>
            </div>

            {/* Modified Key Card */}
            <div className="clean-card rounded-2xl border border-rose-200 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <XCircle className="h-6 w-6 text-rose-600" />
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    Modified Key (1-Bit Flip)
                  </h3>
                </div>
                <span className="rounded-full border border-rose-200 bg-rose-50 px-3 py-1 font-mono text-xs font-bold text-rose-700">
                  Authentication FAIL
                </span>
              </div>

              <div className="space-y-2.5 rounded-xl border border-slate-200 bg-[#f8faff] p-4 font-mono text-xs">
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">Wrong Derived Key</span>
                  <span className="font-semibold text-rose-700 truncate">{sim.modified_key.aes_key_masked}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">Wrong Key Fingerprint</span>
                  <span className="font-semibold text-rose-700">{sim.modified_key.aes_key_fingerprint}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">Exception Raised</span>
                  <span className="text-rose-700 font-bold">
                    {sim.modified_key.error_type} ({sim.modified_key.latency_ms} ms)
                  </span>
                </div>
              </div>

              <div className="rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm font-semibold text-rose-900">
                {sim.modified_key.error_type} error — Image recovery rejected.
              </div>
            </div>
          </div>

          <div className="clean-card rounded-2xl p-6 space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-display text-base font-bold text-slate-900">
                  Static Noise Visual Demonstration (static_noise_demo.png)
                </h3>
                <p className="text-xs text-slate-600">
                  Generated separately by NumPy RNG on backend ({sim.noise_size_human}) to illustrate unrecoverable ciphertext noise.
                </p>
              </div>
              <button
                onClick={() => onNavigate('compare')}
                className="inline-flex items-center gap-2 rounded-xl bg-[#635bff] px-4 py-2 text-xs font-semibold text-white hover:bg-[#5248f5]"
              >
                Compare All 3 Images
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
              <p className="text-xs leading-relaxed text-amber-950">
                <strong className="font-bold">Important Cryptographic Clarification:</strong>{' '}
                {sim.academic_note}
              </p>
            </div>

            <div className="flex items-center justify-center rounded-xl border border-slate-200 bg-[#f8faff] p-4">
              <img
                src={sim.noise_image_url}
                alt="Static Noise Demonstration"
                className="max-h-80 w-auto rounded-lg object-contain"
              />
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
