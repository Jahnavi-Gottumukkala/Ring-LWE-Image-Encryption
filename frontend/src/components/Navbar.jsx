import React, { useState } from 'react';
import {
  LayoutDashboard,
  ImagePlus,
  KeyRound,
  Cpu,
  Lock,
  Unlock,
  ShieldAlert,
  GitCompare,
  Terminal,
  BookOpen,
  ShieldCheck,
  ChevronDown,
  Menu,
  X,
  Activity,
  Server,
} from 'lucide-react';

export const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'upload', label: 'Image Upload', icon: ImagePlus },
  { id: 'kem', label: 'Ring-LWE KEM', icon: KeyRound },
  { id: 'kdf', label: 'Key Derivation', icon: Cpu },
  { id: 'encrypt', label: 'Image Encryption', icon: Lock },
  { id: 'decrypt', label: 'Image Decryption', icon: Unlock },
  { id: 'mismatch', label: 'Mismatch Simulation', icon: ShieldAlert },
  { id: 'compare', label: 'Image Comparison', icon: GitCompare },
  { id: 'logs', label: 'Execution Logs', icon: Terminal },
  { id: 'about', label: 'About Project', icon: BookOpen },
];

export default function Navbar({ activeTab, setActiveTab, session }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [protocolsOpen, setProtocolsOpen] = useState(false);

  const stepStatus = {
    upload: Boolean(session),
    kem: session?.kem?.status === 'ESTABLISHED',
    kdf: session?.kdf?.status === 'DERIVED',
    encrypt: session?.encryption?.status === 'ENCRYPTED',
    decrypt: session?.decryption?.recovery_status === 'SUCCESS',
    mismatch: Boolean(session?.mismatch),
    compare: session?.decryption?.recovery_status === 'SUCCESS',
  };

  const protocolTabs = ['kem', 'kdf', 'encrypt', 'decrypt'];
  const isProtocolActive = protocolTabs.includes(activeTab);

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top Indigo/Purple Utility Strip matching reference */}
      <div className="bg-[#635bff] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-[11px] sm:px-6">
          <div className="flex flex-wrap items-center gap-4 font-medium">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-indigo-100" />
              Ring-LWE Post-Quantum Research Lab (N=256, Q=12289, η=2)
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 text-indigo-100">
              <Server className="h-3.5 w-3.5" />
              HKDF-SHA256 • AES-256-GCM AEAD
            </span>
          </div>
          <div className="flex items-center gap-4 font-mono">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-300 animate-pulse" />
              FastAPI Crypto Engine: Online
            </span>
            {session && (
              <span className="hidden sm:inline-flex rounded-full bg-white/15 px-2.5 py-0.5 text-[10px]">
                Session: {session.session_id} ({session.width}×{session.height})
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Main White Navigation Bar */}
      <div className="border-b border-slate-200/80 bg-white/95 backdrop-blur-md shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          {/* Brand Logo (styled like reference left logo) */}
          <button
            onClick={() => setActiveTab('dashboard')}
            className="flex items-center gap-3 text-left group"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#635bff] via-purple-600 to-fuchsia-600 text-white shadow-md shadow-indigo-500/25 transition-transform group-hover:scale-105">
              <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none">
                <path
                  d="M18 5L30 27H23.5L18 16.5L12.5 27H6L18 5Z"
                  stroke="white"
                  strokeWidth="2.6"
                  strokeLinejoin="round"
                />
                <circle cx="18" cy="24" r="3" fill="white" />
              </svg>
            </div>
            <div>
              <span className="font-display text-lg font-extrabold tracking-tight text-[#1e1b4b] block leading-none">
                RingLWE
              </span>
              <span className="text-[10px] font-semibold tracking-wide text-[#635bff]">
                Encrypt. Verify. Protect.
              </span>
            </div>
          </button>

          {/* Desktop Horizontal Navigation */}
          <nav className="hidden xl:flex items-center gap-6 text-[13px] font-semibold tracking-wide text-slate-800">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`transition-colors hover:text-[#635bff] ${
                activeTab === 'dashboard' ? 'text-[#635bff]' : ''
              }`}
            >
              DASHBOARD
            </button>

            <button
              onClick={() => setActiveTab('upload')}
              className={`transition-colors hover:text-[#635bff] ${
                activeTab === 'upload' ? 'text-[#635bff]' : ''
              }`}
            >
              IMAGE UPLOAD
            </button>

            {/* Protocols Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setProtocolsOpen(true)}
              onMouseLeave={() => setProtocolsOpen(false)}
            >
              <button
                onClick={() => setProtocolsOpen((v) => !v)}
                className={`inline-flex items-center gap-1 py-1 transition-colors hover:text-[#635bff] ${
                  isProtocolActive ? 'text-[#635bff]' : ''
                }`}
              >
                PROTOCOLS
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
              {protocolsOpen && (
                <div className="absolute left-0 top-full w-60 rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
                  {[
                    { id: 'kem', label: 'Ring-LWE KEM', icon: KeyRound },
                    { id: 'kdf', label: 'Key Derivation (HKDF)', icon: Cpu },
                    { id: 'encrypt', label: 'Image Encryption (AES-GCM)', icon: Lock },
                    { id: 'decrypt', label: 'Image Decryption', icon: Unlock },
                  ].map((sub) => {
                    const Icon = sub.icon;
                    return (
                      <button
                        key={sub.id}
                        onClick={() => {
                          setActiveTab(sub.id);
                          setProtocolsOpen(false);
                        }}
                        className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-semibold transition ${
                          activeTab === sub.id
                            ? 'bg-indigo-50 text-[#635bff]'
                            : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <Icon className="h-4 w-4 text-[#635bff]" />
                        {sub.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <button
              onClick={() => setActiveTab('mismatch')}
              className={`transition-colors hover:text-[#635bff] ${
                activeTab === 'mismatch' ? 'text-[#635bff]' : ''
              }`}
            >
              MISMATCH SIM
            </button>

            <button
              onClick={() => setActiveTab('compare')}
              className={`transition-colors hover:text-[#635bff] ${
                activeTab === 'compare' ? 'text-[#635bff]' : ''
              }`}
            >
              COMPARISON
            </button>

            <button
              onClick={() => setActiveTab('logs')}
              className={`transition-colors hover:text-[#635bff] ${
                activeTab === 'logs' ? 'text-[#635bff]' : ''
              }`}
            >
              EXECUTION LOGS
            </button>

            <button
              onClick={() => setActiveTab('about')}
              className={`transition-colors hover:text-[#635bff] ${
                activeTab === 'about' ? 'text-[#635bff]' : ''
              }`}
            >
              ABOUT
            </button>
          </nav>

          {/* Right Badge (inspired by reference's right-side certification badge) */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2.5 rounded-lg border border-indigo-200 bg-gradient-to-b from-[#1e1b4b] to-[#312e81] px-3 py-1.5 text-white shadow-sm">
              <Activity className="h-4 w-4 text-emerald-300" />
              <div className="leading-tight">
                <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-200">
                  M.Tech Cyber
                </p>
                <p className="text-[11px] font-extrabold text-white">PQC Verified</p>
              </div>
            </div>

            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="rounded-lg border border-slate-200 bg-slate-50 p-2 text-slate-700 hover:bg-slate-100 xl:hidden"
              aria-label="Toggle navigation"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* All 10 Modules Quick-Switch Strip (Always 1-click accessible) */}
        <div className="border-t border-slate-100 bg-[#f8faff]">
          <div className="mx-auto flex max-w-7xl items-center gap-1.5 overflow-x-auto px-4 py-2 sm:px-6">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              const done = stepStatus[item.id];
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-[#635bff] text-white shadow-sm shadow-indigo-500/30'
                      : 'bg-white text-slate-600 border border-slate-200/80 hover:border-[#635bff]/40 hover:text-[#635bff]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{item.label}</span>
                  {done && (
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isActive ? 'bg-emerald-300' : 'bg-emerald-500'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileOpen && (
        <div className="border-b border-slate-200 bg-white px-4 py-3 shadow-lg xl:hidden">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileOpen(false);
                  }}
                  className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold ${
                    isActive
                      ? 'bg-[#635bff] text-white'
                      : 'bg-slate-50 text-slate-700 hover:bg-indigo-50'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
