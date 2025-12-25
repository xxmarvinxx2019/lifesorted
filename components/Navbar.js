"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function AppNavbar({ user }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  async function logout() {
    await supabase.auth.signOut();
    router.push("/login");
  }

  return (
    <header className="sticky top-0 z-30 bg-white/70 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-4xl mx-auto px-6 h-12 flex items-center justify-between">

        {/* Brand */}
        <a href="/dashboard" className="flex items-center gap-2">
          <img src="/logo.png" alt="LifeSorted" className="h-15 w-15" />
          <span className="font-semibold tracking-tight text-slate-900">
            LifeSorted
          </span>
        </a>

        {/* Desktop */}
        <nav className="hidden md:flex items-center gap-6 text-sm text-slate-500">
          <span className="text-slate-400">{user?.email}</span>
          <button
            onClick={logout}
            className="text-blue-600 hover:text-blue-700"
          >
            Log out
          </button>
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
          <div className="px-6 py-4 flex flex-col gap-4 text-sm">
            <span className="text-slate-500 break-all">
              {user?.email}
            </span>
            <button
              onClick={logout}
              className="text-blue-600 text-left"
            >
              Log out
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
