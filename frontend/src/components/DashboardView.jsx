import React from 'react';
import { motion } from 'framer-motion';
import {
  KeyRound,
  Cpu,
  Lock,
  Unlock,
  ShieldCheck,
  ShieldAlert,
  ArrowRight,
  Activity,
  Image as ImageIcon,
  CheckCircle2,
  AlertTriangle,
  Clock,
} from 'lucide-react';

export default function DashboardView({ dashboard, onNavigate }) {
  const metrics = dashboard?.metrics || {
    total_encrypted: 0,
    key_agreements: 0,
    successful_decryptions: 0,
    integrity_status: 'PENDING',
  };
  const session = dashboard?.active_session;
  const activities = dashboard?.recent_activities || [];

  const statCards = [
    {
      label: 'Total Images Encrypted',
      value: metrics.total_encrypted,
      icon: Lock,
      badge: 'bg-indigo-50 text-[#635bff] border-indigo-200',
      sub: 'AES-256-GCM Packages',
    },
    {
      label: 'Successful Key Agreements',
      value: metrics.key_agreements,
      icon: KeyRound,
      badge: 'bg-blue-50 text-blue-600 border-blue-200',
      sub: 'Ring-LWE N=256, Q=12289',
    },
    {
      label: 'Successful Decryptions',
      value: metrics.successful_decryptions,
      icon: Unlock,
      badge: 'bg-purple-50 text-purple-600 border-purple-200',
      sub: 'Verified AEAD Recovery',
    },
    {
      label: 'Integrity Verification',
      value: metrics.integrity_status || 'PENDING',
      icon: ShieldCheck,
      badge:
        metrics.integrity_status === 'PASS'
          ? 'bg-emerald-50 text-emerald-600 border-emerald-200'
          : metrics.integrity_status === 'FAIL'
          ? 'bg-rose-50 text-rose-600 border-rose-200'
          : 'bg-slate-100 text-slate-600 border-slate-200',
      sub: 'GCM Auth Tag + SHA-256',
    },
  ];

  const moduleCards = [
    {
      id: 'kem',
      title: 'Ring-LWE Key Exchange',
      desc: 'Post-quantum lattice KEM between Alice and Bob over Z_12289[x]/(x^256 + 1).',
      icon: KeyRound,
      status: session?.kem?.status === 'ESTABLISHED' ? 'Established' : 'Ready',
      iconBg: 'bg-indigo-50 text-[#635bff]',
    },
    {
      id: 'kdf',
      title: 'Key Derivation (HKDF)',
      desc: 'Derives a 256-bit AES session key from the KEM shared secret using HKDF-SHA256.',
      icon: Cpu,
      status: session?.kdf?.status === 'DERIVED' ? 'Key Derived' : 'Waiting KEM',
      iconBg: 'bg-blue-50 text-blue-600',
    },
    {
      id: 'encrypt',
      title: 'Image Encryption (AES-256-GCM)',
      desc: 'Authenticated DEM encryption with 96-bit nonce, AAD binding, and 128-bit GCM tag.',
      icon: Lock,
      status: session?.encryption?.status === 'ENCRYPTED' ? 'Encrypted' : 'Ready',
      iconBg: 'bg-purple-50 text-purple-600',
    },
    {
      id: 'decrypt',
      title: 'Image Decryption',
      desc: 'Receiver-side decapsulation, key derivation, tag verification, and image recovery.',
      icon: Unlock,
      status: session?.decryption?.recovery_status === 'SUCCESS' ? 'Recovered' : 'Standby',
      iconBg: 'bg-emerald-50 text-emerald-600',
    },
    {
      id: 'compare',
      title: 'Integrity Verification',
      desc: 'Pixel-level equality check and SHA-256 digest verification across output images.',
      icon: ShieldCheck,
      status: session?.decryption?.integrity_status === 'PASS' ? 'Verified' : 'Standby',
      iconBg: 'bg-teal-50 text-teal-600',
    },
    {
      id: 'mismatch',
      title: 'One-Bit Key Mismatch Simulation',
      desc: 'Flips 1 bit via XOR to prove AES-GCM InvalidTag rejection and static-noise behavior.',
      icon: ShieldAlert,
      status: session?.mismatch ? 'Simulated' : 'Experimental',
      iconBg: 'bg-fuchsia-50 text-fuchsia-600',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Hero Section matching reference layout with concentric rings & isometric artwork */}
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl border border-indigo-100 bg-gradient-to-br from-[#eef3ff] via-[#f4f7ff] to-[#ebefff] p-6 sm:p-10 shadow-sm"
      >
        {/* Subtle concentric rings on left (just like screenshot) */}
        <svg
          className="pointer-events-none absolute -left-24 top-1/2 -translate-y-1/2 h-80 w-80 opacity-45"
          viewBox="0 0 300 300"
          fill="none"
        >
          <circle cx="150" cy="150" r="45" stroke="#94a3b8" strokeWidth="1" />
          <circle cx="150" cy="150" r="85" stroke="#cbd5e1" strokeWidth="1" />
          <circle cx="150" cy="150" r="125" stroke="#cbd5e1" strokeWidth="1" />
        </svg>

        {/* Subtle white wave strokes on right */}
        <svg
          className="pointer-events-none absolute right-0 top-0 h-full w-1/2 opacity-70"
          viewBox="0 0 500 320"
          fill="none"
        >
          <path
            d="M40 40 C 160 120, 290 10, 480 90"
            stroke="white"
            strokeWidth="2.5"
          />
          <path
            d="M80 180 C 200 260, 320 120, 500 210"
            stroke="white"
            strokeWidth="2"
          />
        </svg>

        <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white px-3.5 py-1 text-xs font-semibold text-[#635bff] shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#635bff]" />
              Post-Quantum Cryptography Research Platform
            </span>

            <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl lg:text-[42px] lg:leading-[1.14]">
              Ring-LWE Key Exchange &amp; Secure Image Encryption.
            </h1>

            <p className="max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Ring-LWE Based Key Exchange Protocol and Secure Image Encryption with One-Bit Key Mismatch Simulation.
              Powered by Python Ring-LWE KEM, HKDF-SHA256, and AES-256-GCM authenticated encryption.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => onNavigate('upload')}
                className="inline-flex items-center gap-2 rounded-xl bg-[#635bff] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-500/25 transition hover:bg-[#5248f5]"
              >
                <ImageIcon className="h-4 w-4" />
                Upload &amp; Encrypt Image
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={() => onNavigate('mismatch')}
                className="inline-flex items-center gap-2 rounded-xl border border-indigo-200 bg-white px-5 py-3 text-sm font-semibold text-[#1e1b4b] shadow-sm transition hover:border-[#635bff]/50 hover:text-[#635bff]"
              >
                <ShieldAlert className="h-4 w-4 text-purple-600" />
                One-Bit Mismatch Demo
              </button>
            </div>
          </div>

          {/* Isometric Vector Illustration matching screenshot palette (purple, pink, blue, mint) */}
          <div className="lg:col-span-5 flex justify-center">
            <svg viewBox="0 0 420 290" className="w-full max-w-md drop-shadow-sm" fill="none">
              {/* Base isometric puzzle tiles */}
              <polygon points="210,130 300,175 210,220 120,175" fill="url(#tilePink)" />
              <polygon points="120,175 210,220 210,242 120,197" fill="#c084fc" />
              <polygon points="210,220 300,175 300,197 210,242" fill="#7c3aed" />

              <polygon points="118,182 195,222 125,258 48,218" fill="url(#tileMint)" />
              <polygon points="48,218 125,258 125,276 48,236" fill="#4ade80" />
              <polygon points="125,258 195,222 195,240 125,276" fill="#22c55e" />

              <polygon points="305,178 380,215 310,252 235,215" fill="url(#tileIndigo)" />
              <polygon points="235,215 310,252 310,268 235,231" fill="#818cf8" />
              <polygon points="310,252 380,215 380,231 310,268" fill="#4f46e5" />

              {/* Laptop / Encryption Engine on Center Tile */}
              <polygon points="212,148 258,171 224,189 178,166" fill="#1e293b" />
              <polygon points="212,102 258,125 258,171 212,148" fill="#312e81" />
              <polygon points="217,110 253,128 253,163 217,145" fill="#38bdf8" opacity="0.85" />
              <path d="M228 134 L235 130 L242 134 V142 C242 146 235 150 235 150 C235 150 228 146 228 142 Z" fill="#ffffff" />

              {/* Stylized Alice figure (left) */}
              <circle cx="96" cy="116" r="14" fill="#fbcfe8" />
              <path d="M84 114 C84 102, 108 100, 108 116 C108 124, 104 130, 96 128 C88 126, 84 122, 84 114Z" fill="#7c2d12" />
              <path d="M78 134 C82 128, 110 128, 114 134 L118 178 L74 178 Z" fill="url(#aliceTop)" />
              <rect x="86" y="178" width="8" height="36" rx="4" fill="#312e81" />
              <rect x="98" y="178" width="8" height="36" rx="4" fill="#312e81" />

              {/* Stylized Bob figure (top-right) */}
              <circle cx="290" cy="66" r="14" fill="#fed7aa" />
              <path d="M278 60 C282 48, 302 50, 303 63 C297 58, 285 58, 278 60Z" fill="#78350f" />
              <path d="M268 84 C272 78, 308 78, 312 84 L318 134 L262 134 Z" fill="#3b82f6" />
              <polygon points="286,84 294,84 292,115 288,115" fill="#1e1b4b" />
              <rect x="275" y="134" width="10" height="36" rx="4" fill="#1e293b" />
              <rect x="294" y="134" width="10" height="36" rx="4" fill="#1e293b" />

              {/* Floating KEM / AEAD Pills */}
              <g>
                <rect x="148" y="48" width="96" height="28" rx="14" fill="#ffffff" stroke="#c7d2fe" strokeWidth="1.5" />
                <circle cx="164" cy="62" r="5" fill="#635bff" />
                <text x="176" y="66" fill="#1e1b4b" fontSize="11" fontWeight="700" fontFamily="monospace">
                  Ring-LWE
                </text>
              </g>
              <g>
                <rect x="304" y="128" width="92" height="28" rx="14" fill="#ffffff" stroke="#c7d2fe" strokeWidth="1.5" />
                <circle cx="320" cy="142" r="5" fill="#10b981" />
                <text x="331" y="146" fill="#1e1b4b" fontSize="11" fontWeight="700" fontFamily="monospace">
                  AES-GCM
                </text>
              </g>

              <defs>
                <linearGradient id="tilePink" x1="120" y1="130" x2="300" y2="220" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#f472b6" />
                  <stop offset="1" stopColor="#a855f7" />
                </linearGradient>
                <linearGradient id="tileMint" x1="48" y1="182" x2="195" y2="258" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#a3e635" />
                  <stop offset="1" stopColor="#34d399" />
                </linearGradient>
                <linearGradient id="tileIndigo" x1="235" y1="178" x2="380" y2="252" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#a78bfa" />
                  <stop offset="1" stopColor="#635bff" />
                </linearGradient>
                <linearGradient id="aliceTop" x1="74" y1="134" x2="118" y2="178" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#c084fc" />
                  <stop offset="1" stopColor="#635bff" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </motion.section>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.04 }}
              className="clean-card clean-card-hover rounded-2xl p-5"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {stat.label}
                  </p>
                  <p className="mt-2 font-display text-3xl font-extrabold text-slate-900">
                    {stat.value}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-slate-500">{stat.sub}</p>
                </div>
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl border ${stat.badge}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* 6 Core Protocol Cards + Recent Activities */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-slate-900">
              Cryptographic Pipeline Modules
            </h2>
            <span className="font-mono text-xs text-slate-500">
              Select a workspace to inspect or execute
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {moduleCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.button
                  key={card.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + idx * 0.04 }}
                  onClick={() => onNavigate(card.id)}
                  className="clean-card clean-card-hover group flex flex-col justify-between rounded-2xl p-5 text-left"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${card.iconBg}`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-600">
                        {card.status}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-base font-bold text-slate-900 group-hover:text-[#635bff] transition-colors">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {card.desc}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-1.5 font-mono text-xs font-semibold text-[#635bff]">
                    Open module <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Recent Activities */}
        <div className="clean-card flex flex-col rounded-2xl p-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-[#635bff]" />
              <h2 className="font-display text-base font-bold text-slate-900">
                Recent Encryption Activities
              </h2>
            </div>
            <button
              onClick={() => onNavigate('logs')}
              className="font-mono text-xs font-semibold text-[#635bff] hover:underline"
            >
              View Logs
            </button>
          </div>

          <div className="mt-4 flex-1 space-y-3 overflow-y-auto max-h-[420px] pr-1">
            {activities.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <Clock className="h-8 w-8 text-slate-300" />
                <p className="mt-3 text-sm font-semibold text-slate-700">
                  No recorded operations yet
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Upload an image and execute the Ring-LWE pipeline to populate real telemetry.
                </p>
              </div>
            ) : (
              activities.map((act) => {
                const isErr = act.status?.includes('FAIL');
                const isPass = act.status?.includes('PASS') || act.status === 'SUCCESS';
                return (
                  <div
                    key={act.id}
                    className="rounded-xl border border-slate-200/80 bg-[#f8faff] p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-2 text-xs font-bold text-slate-800">
                        {isErr ? (
                          <AlertTriangle className="h-3.5 w-3.5 text-rose-500" />
                        ) : isPass ? (
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                        ) : (
                          <Activity className="h-3.5 w-3.5 text-[#635bff]" />
                        )}
                        {act.title}
                      </span>
                      <span
                        className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold ${
                          isErr
                            ? 'bg-rose-50 text-rose-600 border border-rose-200'
                            : isPass
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-indigo-50 text-[#635bff] border border-indigo-200'
                        }`}
                      >
                        {act.status}
                      </span>
                    </div>
                    <p className="mt-1.5 font-mono text-[11px] text-slate-600 truncate">
                      {act.detail}
                    </p>
                    <p className="mt-1 font-mono text-[10px] text-slate-400">
                      {new Date(act.timestamp).toLocaleTimeString()}
                    </p>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
