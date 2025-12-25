export default function PublicNavbar() {
  return (
    <header className="sticky top-0 z-30 bg-white/70 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-4xl mx-auto px-6 h-12 flex items-center justify-between">

        {/* Brand */}
        <a
          href="/"
          className="flex items-center gap-2 hover:opacity-90 transition-opacity"
        >
          <img src="/logo.png" alt="LifeSorted" className="h-10 w-10" />
          <span className="font-semibold tracking-tight text-slate-900">
            LifeSorted
          </span>
        </a>

        {/* Actions */}
        <nav className="flex items-center gap-6 text-sm text-slate-500">
          <a href="/about" className="hover:text-slate-900 transition-colors">
            About
          </a>
          <a href="/privacy" className="hover:text-slate-900 transition-colors">
            Privacy
          </a>

          <a
            href="/login"
            className="text-blue-600 hover:text-blue-700 transition-colors"
          >
            Log in
          </a>

          <a
            href="/signup"
            className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg text-sm font-medium"
          >
            Get started
          </a>
        </nav>
      </div>
    </header>
  );
}
