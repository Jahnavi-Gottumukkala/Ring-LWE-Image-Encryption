import React from 'react';
import { BookOpen, ShieldAlert, KeyRound, Cpu, Lock, CheckCircle2 } from 'lucide-react';

export default function AboutView() {
  return (
    <div className="space-y-6">
      <div className="clean-card rounded-3xl p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 border border-indigo-200 text-[#635bff]">
            <BookOpen className="h-6 w-6" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-extrabold text-slate-900">
              About This Research Project
            </h1>
            <p className="font-mono text-xs font-semibold text-[#635bff]">
              Ring-LWE Based Key Exchange Protocol and Secure Image Encryption with One-Bit Key Mismatch Simulation
            </p>
          </div>
        </div>

        <p className="mt-5 text-sm leading-relaxed text-slate-600">
          This platform demonstrates a complete hybrid post-quantum image encryption architecture built around the
          Ring Learning With Errors (Ring-LWE) lattice problem. Instead of encrypting large pixel arrays directly with
          lattice arithmetic, the system follows the modern <strong className="text-slate-900">KEM + DEM</strong>{' '}
          paradigm: a post-quantum Ring-LWE Key Encapsulation Mechanism establishes a 256-bit shared secret, HKDF-SHA256
          derives a uniform symmetric key, and AES-256-GCM provides authenticated image encryption.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-[#f8faff] p-5">
            <div className="flex items-center gap-2 text-sm font-bold text-[#635bff]">
              <KeyRound className="h-4 w-4" />
              1. Educational Ring-LWE KEM
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              Operates in the negacyclic polynomial ring Z_Q[x] / (x^N + 1) with N = 256, Q = 12289, and centered binomial
              noise parameter η = 2. Bob generates public key (a, b = a·s + e), Alice encapsulates a 256-bit seed into
              (u, v), and Bob decapsulates via modular circle distance decoding.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-[#f8faff] p-5">
            <div className="flex items-center gap-2 text-sm font-bold text-blue-700">
              <Cpu className="h-4 w-4" />
              2. HKDF-SHA256 Key Derivation
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              Combines the established 256-bit shared secret with a fresh 128-bit random salt and domain-separation info
              string (<code className="text-slate-800 font-semibold">RingLWE-Image-Encryption-Demo-v1</code>) to output a 256-bit AES key.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-[#f8faff] p-5">
            <div className="flex items-center gap-2 text-sm font-bold text-emerald-700">
              <Lock className="h-4 w-4" />
              3. AES-256-GCM Authenticated Encryption
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              Encrypts normalized RGB image bytes using a 96-bit nonce and binds image dimensions via Additional
              Authenticated Data (<code className="text-slate-800 font-semibold">RGB:W×H</code>), producing a 128-bit authentication tag.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-[#f8faff] p-5">
            <div className="flex items-center gap-2 text-sm font-bold text-purple-700">
              <CheckCircle2 className="h-4 w-4" />
              4. One-Bit Key Mismatch &amp; Integrity Verification
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              Flips a single bit in the shared secret via XOR and proves that AES-256-GCM strictly rejects tampered or
              mismatched keys with an <code className="text-rose-600 font-semibold">InvalidTag</code> error rather than leaking
              partially decrypted data.
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 flex items-start gap-3">
          <ShieldAlert className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="text-xs leading-relaxed text-amber-950">
            <strong className="font-bold">Academic Note:</strong> The Ring-LWE KEM implementation
            used in this project is an educational classroom simulation designed for demonstrating post-quantum key
            exchange, HKDF derivation, and AEAD integrity enforcement. For production systems, standardized algorithms
            such as NIST ML-KEM (FIPS 203) should be used.
          </div>
        </div>
      </div>
    </div>
  );
}
