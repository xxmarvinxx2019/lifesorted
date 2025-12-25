export default function Footer() {
  return (
    <footer className="pt-12 pb-6 text-sm text-slate-400">
      <div className="max-w-3xl mx-auto px-6 text-center space-y-2">
        <p>
          LifeSorted — calm daily focus for real life.
        </p>
        <p className="text-xs">
          © {new Date().getFullYear()} LifeSorted. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
