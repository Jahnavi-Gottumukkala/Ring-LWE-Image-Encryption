import React, { useState } from 'react';
import { Terminal, Trash2, RefreshCw } from 'lucide-react';

export default function LogsView({ logs, onRefresh, onClear }) {
  const [filter, setFilter] = useState('all');

  const filtered = (logs || []).filter((log) =>
    filter === 'all' ? true : log.level === filter
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-slate-900">
            Execution Activity Logs
          </h1>
          <p className="text-sm text-slate-600">
            Real-time backend cryptographic execution console showing KEM, HKDF, AES-GCM, and mismatch verification events.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {['all', 'success', 'error', 'info'].map((lvl) => (
            <button
              key={lvl}
              onClick={() => setFilter(lvl)}
              className={`rounded-lg px-3 py-1.5 font-mono text-xs font-semibold uppercase transition border ${
                filter === lvl
                  ? 'border-[#635bff] bg-[#635bff] text-white'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-[#635bff]/40'
              }`}
            >
              {lvl}
            </button>
          ))}
          <button
            onClick={onRefresh}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:text-[#635bff]"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Refresh
          </button>
          <button
            onClick={onClear}
            className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-100"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear
          </button>
        </div>
      </div>

      {/* Terminal Console */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#0f172a] shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-800 bg-[#1e1b4b] px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-rose-400" />
            <span className="h-3 w-3 rounded-full bg-amber-300" />
            <span className="h-3 w-3 rounded-full bg-emerald-400" />
            <span className="ml-2 flex items-center gap-1.5 font-mono text-xs text-indigo-100">
              <Terminal className="h-3.5 w-3.5 text-indigo-300" />
              ring-lwe-lab@backend:~/crypto-engine
            </span>
          </div>
          <span className="font-mono text-[11px] text-indigo-200">
            {filtered.length} events
          </span>
        </div>

        <div className="max-h-[540px] overflow-y-auto p-4 font-mono text-xs space-y-2">
          {filtered.length === 0 ? (
            <p className="text-slate-400 py-8 text-center">
              No execution events match the selected filter.
            </p>
          ) : (
            filtered.map((entry) => {
              const colorClass =
                entry.level === 'success'
                  ? 'text-emerald-400'
                  : entry.level === 'error'
                  ? 'text-rose-400'
                  : 'text-indigo-300';
              const badgeClass =
                entry.level === 'success'
                  ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                  : entry.level === 'error'
                  ? 'border-rose-500/40 bg-rose-500/15 text-rose-300'
                  : 'border-indigo-400/40 bg-indigo-500/20 text-indigo-200';

              return (
                <div
                  key={entry.id}
                  className="rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-slate-400">
                      [{new Date(entry.timestamp).toLocaleTimeString()}]
                    </span>
                    <span className={`rounded px-1.5 py-0.5 text-[10px] border ${badgeClass}`}>
                      {entry.stage}
                    </span>
                    <span className={colorClass}>{entry.message}</span>
                  </div>
                  {entry.detail && (
                    <div className="mt-1 pl-4 text-[11px] text-slate-400">
                      └─ {entry.detail}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
