import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />

      <main className="flex-1">
        <div className="max-w-3xl mx-auto px-6 pt-16 pb-24 space-y-8">
          <h1 className="text-2xl font-semibold tracking-tight">
            About LifeSorted
          </h1>

          <p className="text-sm text-slate-600 leading-relaxed">
            LifeSorted was created to help people keep track of everyday
            responsibilities without feeling overwhelmed.
          </p>

          <p className="text-sm text-slate-600 leading-relaxed">
            Many tools focus on productivity, deadlines, and constant reminders.
            LifeSorted takes a different approach. Instead of pushing you to do
            more, it helps you see what actually matters right now — calmly and
            without pressure.
          </p>

          <section className="space-y-3">
            <h2 className="font-medium">Why LifeSorted exists</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Modern life comes with many small responsibilities — bills,
              renewals, health tasks, documents, and personal reminders. Keeping
              all of these in your head can be stressful.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              LifeSorted exists to reduce that mental load. It gives you one
              place to store responsibilities and gently highlights what
              deserves your attention today.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-medium">What makes it different</h2>
            <ul className="list-disc pl-5 text-sm text-slate-600 space-y-2">
              <li>No constant notifications or alarms</li>
              <li>No pressure to “complete everything”</li>
              <li>A focus on clarity, not productivity metrics</li>
              <li>A calm, distraction-free experience</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-medium">Who it’s for</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              LifeSorted is for anyone who wants a calmer way to manage life’s
              responsibilities — whether that’s personal tasks, work-related
              reminders, or important things they don’t want to forget.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-medium">Built with care</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              LifeSorted is independently built and thoughtfully designed with
              privacy, simplicity, and trust in mind. Your data belongs to you,
              and the app is designed to respect your attention.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
