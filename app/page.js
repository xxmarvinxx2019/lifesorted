import Navbar from "@/components/PublicNavbar";
import Footer from "@/components/Footer";

export default function LandingPage() {
  return (
    <div className="bg-slate-50 min-h-screen">
      <Navbar />

      {/* HERO */}
      <main className="max-w-4xl mx-auto px-6 pt-24 pb-24 text-center">
        <div className="flex justify-center mb-6">
          <img
            src="/logo.png"
            alt="LifeSorted"
            className="h-40 w-40"
          />
        </div>

        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-4">
          A calmer way to keep track of life.
        </h1>

        <p className="text-slate-600 max-w-xl mx-auto mb-8 leading-relaxed">
          LifeSorted helps you organize responsibilities and gently surface
          what deserves your attention — without reminders, pressure, or noise.
        </p>

        <div className="flex justify-center gap-4">
          <a
            href="/signup"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl text-sm font-medium"
          >
            Get started
          </a>

          <a
            href="/login"
            className="text-blue-600 hover:underline text-sm flex items-center"
          >
            Log in
          </a>
        </div>
      </main>

      {/* VALUE PROPS */}
      <section className="max-w-4xl mx-auto px-6 pb-20 grid gap-8 sm:grid-cols-3">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          <h3 className="font-medium mb-2">
            Less mental clutter
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Keep everything in one place so nothing stays in your head.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          <h3 className="font-medium mb-2">
            Clear daily focus
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            See what matters today without scanning long lists.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          <h3 className="font-medium mb-2">
            No pressure
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            No alarms, streaks, or guilt — just quiet clarity.
          </p>
        </div>
      </section>

      {/* TRUST SECTION */}
      <section className="max-w-3xl mx-auto px-6 pb-24 text-center">
        <p className="text-sm text-slate-500 leading-relaxed">
          LifeSorted is designed to respect your attention.
          Your data stays private. No spam. No noise.
        </p>
      </section>

      <Footer />
    </div>
  );
}
