import React from 'react';
import { motion } from 'framer-motion';
import {
  KeyRound,
  UserCheck,
  Send,
  ShieldCheck,
  ArrowRight,
  Lock,
  CheckCircle2,
  Play,
  Sparkles,
} from 'lucide-react';

export default function KemView({
  session,
  loading,
  kemAnimatingStep,
  onRunKeygen,
  onRunEncapsulate,
  onRunDecapsulate,
  onRunFullKem,
  onNavigate,
}) {
  const kem = session?.kem;
  const keygenDone = Boolean(kem);
  const encapDone = Boolean(kem?.encapsulated);
  const decapDone = Boolean(kem?.decapsulated && kem?.secrets_match);

  if (!session) {
    return (
      <div className="clean-card rounded-2xl p-10 text-center">
        <KeyRound className="mx-auto h-10 w-10 text-[#635bff]" />
        <h2 className="mt-4 font-display text-xl font-bold text-slate-900">
          No Active Image Session
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Upload an image first to bind the Ring-LWE Key Encapsulation session.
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
            Ring-LWE Key Exchange Protocol (KEM)
          </h1>
          <p className="text-sm text-slate-600">
            Post-quantum lattice key agreement over polynomial ring R_Q = Z_Q[x] / (x^N + 1).
          </p>
        </div>

        <button
          onClick={onRunFullKem}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-xl bg-[#635bff] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/25 transition hover:bg-[#5248f5] disabled:opacity-50"
        >
          <Play className="h-4 w-4" />
          {loading ? 'Executing Ring-LWE...' : 'Run Complete Key Exchange'}
        </button>
      </div>

      {/* Ring Parameters Banner */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: 'Polynomial Degree N', value: '256', sub: 'Ring dimension' },
          { label: 'Prime Modulus Q', value: '12289', sub: 'Coefficient field Z_Q' },
          { label: 'CBD Noise η', value: '2', sub: 'Small error distribution' },
          { label: 'Shared Secret Size', value: '256-bit', sub: 'SHA-256(KEM seed)' },
        ].map((p) => (
          <div key={p.label} className="clean-card rounded-xl p-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
              {p.label}
            </p>
            <p className="mt-1 font-display text-2xl font-extrabold text-[#635bff]">{p.value}</p>
            <p className="text-[11px] text-slate-500">{p.sub}</p>
          </div>
        ))}
      </div>

      {/* Step Controls & Alice <-> Bob Diagram */}
      <div className="clean-card rounded-2xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-slate-100">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={onRunKeygen}
              disabled={loading}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition border ${
                keygenDone
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                  : 'border-indigo-200 bg-indigo-50 text-[#635bff] hover:bg-indigo-100'
              }`}
            >
              1. Bob: Generate Keypair
            </button>
            <ArrowRight className="h-4 w-4 text-slate-400" />
            <button
              onClick={onRunEncapsulate}
              disabled={loading || !keygenDone}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition border disabled:opacity-40 ${
                encapDone
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                  : 'border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100'
              }`}
            >
              2. Alice: Encapsulate
            </button>
            <ArrowRight className="h-4 w-4 text-slate-400" />
            <button
              onClick={onRunDecapsulate}
              disabled={loading || !encapDone}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition border disabled:opacity-40 ${
                decapDone
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                  : 'border-purple-200 bg-purple-50 text-purple-700 hover:bg-purple-100'
              }`}
            >
              3. Bob: Decapsulate
            </button>
          </div>

          {decapDone && (
            <button
              onClick={() => onNavigate('kdf')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500"
            >
              Proceed to HKDF Key Derivation
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Animated Alice <-> Bob Diagram */}
        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-11 lg:items-stretch">
          {/* Alice (Sender) */}
          <div className="lg:col-span-4 rounded-2xl border border-indigo-200 bg-[#f8faff] p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#635bff] text-white">
                    <Send className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-slate-900">Alice (Sender)</h3>
                    <p className="font-mono text-[11px] font-semibold text-[#635bff]">Encapsulator</p>
                  </div>
                </div>
                {encapDone && (
                  <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-700">
                    ENCAP OK
                  </span>
                )}
              </div>

              <div className="mt-4 space-y-2.5 font-mono text-xs">
                <div className="rounded-xl bg-white p-3 border border-slate-200">
                  <p className="text-[11px] text-slate-500">Encapsulation Math</p>
                  <p className="mt-1 font-semibold text-[#4338ca]">u = a·r + e₁ (mod Q)</p>
                  <p className="font-semibold text-[#4338ca]">v = b·r + e₂ + ⌊Q/2⌋·m (mod Q)</p>
                </div>

                {encapDone ? (
                  <div className="rounded-xl bg-white p-3 border border-emerald-200 space-y-1.5">
                    <p className="text-[11px] text-slate-500">Alice Secret (Masked)</p>
                    <p className="font-semibold text-emerald-700">{kem.alice_secret_masked}</p>
                    <p className="text-[10px] text-slate-500">
                      FP: {kem.alice_secret_fingerprint} • {kem.encap_ms} ms
                    </p>
                  </div>
                ) : (
                  <div className="rounded-xl border border-dashed border-slate-300 bg-white/60 p-3 text-slate-500">
                    Waiting for Bob's public key &amp; encapsulation...
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Quantum-Safe Channel */}
          <div className="lg:col-span-3 flex flex-col items-center justify-center gap-4 py-4">
            <div className="w-full space-y-1.5">
              <div className="flex items-center justify-between font-mono text-[10px] font-semibold text-slate-500">
                <span>Bob → Alice</span>
                <span>Public Key (a, b)</span>
              </div>
              <div className="relative h-9 w-full overflow-hidden rounded-full border border-indigo-200 bg-indigo-50/70 flex items-center px-3">
                <motion.div
                  animate={
                    keygenDone || kemAnimatingStep === 'keygen'
                      ? { x: ['175%', '-10%'] }
                      : { x: '0%' }
                  }
                  transition={{ repeat: kemAnimatingStep === 'keygen' ? Infinity : 0, duration: 1.4, ease: 'easeInOut' }}
                  className={`flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-semibold ${
                    keygenDone
                      ? 'bg-[#635bff] text-white shadow-sm'
                      : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  <Sparkles className="h-3 w-3" />
                  PK(a, b)
                </motion.div>
              </div>
            </div>

            <div className="w-full space-y-1.5">
              <div className="flex items-center justify-between font-mono text-[10px] font-semibold text-slate-500">
                <span>Alice → Bob</span>
                <span>KEM Ciphertext (u, v)</span>
              </div>
              <div className="relative h-9 w-full overflow-hidden rounded-full border border-purple-200 bg-purple-50/70 flex items-center px-3">
                <motion.div
                  animate={
                    encapDone || kemAnimatingStep === 'encap'
                      ? { x: ['-10%', '115%'] }
                      : { x: '0%' }
                  }
                  transition={{
                    repeat: kemAnimatingStep === 'encap' ? Infinity : 0,
                    duration: 1.4,
                    ease: 'easeInOut',
                  }}
                  className={`flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-semibold ${
                    encapDone
                      ? 'bg-purple-600 text-white shadow-sm'
                      : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  <Lock className="h-3 w-3" />
                  CT(u, v)
                </motion.div>
              </div>
            </div>

            <div
              className={`w-full rounded-xl border p-3 text-center transition-all ${
                decapDone
                  ? 'border-emerald-300 bg-emerald-50'
                  : 'border-slate-200 bg-slate-50'
              }`}
            >
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                Agreement Status
              </p>
              <p
                className={`mt-1 text-xs font-bold ${
                  decapDone ? 'text-emerald-700' : 'text-slate-600'
                }`}
              >
                {decapDone ? 'Shared Secret Successfully Established.' : 'Awaiting Protocol Completion'}
              </p>
            </div>
          </div>

          {/* Bob (Receiver) */}
          <div className="lg:col-span-4 rounded-2xl border border-purple-200 bg-[#faf8ff] p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-600 text-white">
                    <UserCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-slate-900">Bob (Receiver)</h3>
                    <p className="font-mono text-[11px] font-semibold text-purple-700">KeyGen &amp; Decapsulator</p>
                  </div>
                </div>
                {decapDone && (
                  <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-700">
                    DECAP OK
                  </span>
                )}
              </div>

              <div className="mt-4 space-y-2.5 font-mono text-xs">
                <div className="rounded-xl bg-white p-3 border border-slate-200">
                  <p className="text-[11px] text-slate-500">KeyGen &amp; Decapsulation Math</p>
                  <p className="mt-1 font-semibold text-purple-700">b = a·s + e (mod Q)</p>
                  <p className="font-semibold text-purple-700">w = v − u·s (mod Q) → m</p>
                </div>

                {keygenDone && (
                  <div className="rounded-xl bg-white p-3 border border-slate-200 space-y-1">
                    <p className="text-[11px] text-slate-500">Private Key s (Masked)</p>
                    <p className="font-semibold text-amber-700">{kem.secret_key_masked}</p>
                    <p className="text-[10px] text-slate-500">
                      FP: {kem.secret_key_fingerprint} • {kem.keygen_ms} ms
                    </p>
                  </div>
                )}

                {decapDone && (
                  <div className="rounded-xl bg-white p-3 border border-emerald-200 space-y-1">
                    <p className="text-[11px] text-slate-500">Bob Shared Secret (Masked)</p>
                    <p className="font-semibold text-emerald-700">{kem.bob_secret_masked}</p>
                    <p className="text-[10px] text-slate-500">
                      FP: {kem.bob_secret_fingerprint} • {kem.decap_ms} ms
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Status Banner */}
        {decapDone && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-4"
          >
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-6 w-6 text-emerald-600 shrink-0" />
              <div>
                <p className="font-display text-base font-bold text-emerald-900">
                  {kem.status_message}
                </p>
                <p className="font-mono text-xs text-emerald-700">
                  Alice &amp; Bob derived identical 256-bit shared secrets (Fingerprint: {kem.shared_secret_fingerprint})
                </p>
              </div>
            </div>
            <ShieldCheck className="h-6 w-6 text-emerald-600 hidden sm:block" />
          </motion.div>
        )}
      </div>

      {/* Polynomial Coefficient Previews */}
      {keygenDone && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="clean-card rounded-2xl p-5">
            <h3 className="font-display text-sm font-bold text-slate-900">
              Public Key Polynomial Samples (First 16 of 256 Coefficients)
            </h3>
            <div className="mt-3 space-y-3 font-mono text-xs">
              <div>
                <p className="text-slate-500 mb-1">a(x) mod {kem.q} (FP: {kem.a_fingerprint})</p>
                <div className="rounded-lg bg-[#f8faff] border border-slate-200 p-2.5 text-[#4338ca] overflow-x-auto">
                  [{kem.a_sample.join(', ')}, ...]
                </div>
              </div>
              <div>
                <p className="text-slate-500 mb-1">b(x) = a·s + e mod {kem.q} (FP: {kem.b_fingerprint})</p>
                <div className="rounded-lg bg-[#f8faff] border border-slate-200 p-2.5 text-blue-700 overflow-x-auto">
                  [{kem.b_sample.join(', ')}, ...]
                </div>
              </div>
            </div>
          </div>

          <div className="clean-card rounded-2xl p-5">
            <h3 className="font-display text-sm font-bold text-slate-900">
              KEM Ciphertext Polynomial Samples (u, v)
            </h3>
            {encapDone ? (
              <div className="mt-3 space-y-3 font-mono text-xs">
                <div>
                  <p className="text-slate-500 mb-1">u(x) (FP: {kem.u_fingerprint})</p>
                  <div className="rounded-lg bg-[#f8faff] border border-slate-200 p-2.5 text-purple-700 overflow-x-auto">
                    [{kem.u_sample.join(', ')}, ...]
                  </div>
                </div>
                <div>
                  <p className="text-slate-500 mb-1">v(x) (FP: {kem.v_fingerprint})</p>
                  <div className="rounded-lg bg-[#f8faff] border border-slate-200 p-2.5 text-indigo-700 overflow-x-auto">
                    [{kem.v_sample.join(', ')}, ...]
                  </div>
                </div>
              </div>
            ) : (
              <p className="mt-4 text-xs text-slate-500 font-mono">
                Run KEM Encapsulation to inspect ciphertext polynomials u(x) and v(x).
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
