import { Link } from 'react-router-dom';
import React, { useState, useEffect, useRef, useMemo, useCallback, Fragment } from 'react';
export default function Pricing() {
  return (
    <section className="min-h-[70vh] max-w-5xl mx-auto px-6 py-12 space-y-6 text-slate-100">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-sky-400">/pricing</span>
          <h1 className="text-3xl font-extrabold text-white mt-1">Pricing</h1>
        </div>
        <Link to="/" className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white">← Back Home</Link>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[1, 2, 3].map((n) => (
          <div key={n} className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-2">
            <div className="text-xs font-bold text-sky-400">Module 0{n}</div>
            <h2 className="text-base font-bold text-white">Pricing Overview {n}</h2>
            <p className="text-xs text-slate-400">Interactive pricing section ready for customization via Copilot or Surgical Edit.</p>
          </div>
        ))}
      </div>
    </section>
  );
}