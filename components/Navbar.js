"use client";

import { supabase } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function Navbar({ user }) {
  const router = useRouter();

  async function logout() {
    await supabase.auth.signOut();
    router.push("/login");
  }

  return (
    <header className="sticky top-0 z-30 bg-white/70 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-4xl mx-auto px-6 h-12 flex items-center justify-between">

        {/* Brand */}
        <div
  onClick={() => router.push("/dashboard")}
  className="flex items-center gap-2 cursor-pointer"
>
  <img
    src="/logo.png"
    alt="LifeSorted logo"
    className="h-10 w-10"
  />
  <span className="font-semibold tracking-tight text-slate-900">
    LifeSorted
  </span>
</div>


        {/* Nav */}
        <nav className="flex items-center gap-6 text-sm text-slate-500">
          <a
            href="/about"
            className="hover:text-slate-900 transition-colors"
          >
            About
          </a>
          <a
            href="/privacy"
            className="hover:text-slate-900 transition-colors"
          >
            Privacy
          </a>

          <span className="text-slate-300">•</span>

          <span className="hidden sm:block text-slate-400">
            {user?.email}
          </span>

          <button
            onClick={logout}
            className="text-blue-600 hover:text-blue-700 transition-colors"
          >
            Log out
          </button>
        </nav>
      </div>
    </header>
  );
}
