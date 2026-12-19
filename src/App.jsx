import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import React, { useState, useEffect, useRef, useMemo, useCallback, Fragment } from 'react';
import Home from './pages/Home';
import Pricing from './pages/Pricing';

export default function App() {
  return (
    <BrowserRouter>
      <nav className="bg-slate-900 border-b border-slate-800 px-6 py-2.5 flex items-center gap-4 text-xs">
        <Link to="/" className="text-slate-200 hover:text-sky-400 font-semibold">Home</Link>
        <Link to="/pricing" className="text-sky-400 hover:text-sky-300 font-semibold">Pricing</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pricing" element={<Pricing />} />
      </Routes>
    </BrowserRouter>
  );
}