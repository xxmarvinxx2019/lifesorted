"use client";

import { useState } from "react";

export default function PublicNavbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-white/70 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-4xl mx-auto px-6 h-12 flex items-center justify-between">

        {/* Brand */}
        <a href="/" className="flex items-center gap-2">
          <img src="/logo.png" alt="LifeSorted" className="h-15 w-15" />
          <span className="font-semibold tracking-tight text-slate-900">
            LifeSorted
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm text-slate-500">
          <a href="/about" className="hover:text-slate-900">About</a>
          <a href="/privacy" className="hover:text-slate-900">Privacy</a>
          <a href="/login" className="text-blue-600">Log in</a>
          <a
            href="/signup"
            className="bg-blue-600 text-white px-3 py-1.5 rounded-lg"
          >
            Get started
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-slate-600"
          aria-label="Toggle menu"
        >
          ☰
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-slate-100">
          <nav className="px-6 py-4 flex flex-col gap-4 text-sm text-slate-700">
            <a href="/about">About</a>
            <a href="/privacy">Privacy</a>
            <a href="/login" className="text-blue-600">Log in</a>
            <a
              href="/signup"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg text-center"
            >
              Get started
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
