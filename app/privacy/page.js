import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />

      <main className="flex-1">
        <div className="max-w-3xl mx-auto px-6 pt-16 pb-24 space-y-8">
          <h1 className="text-2xl font-semibold tracking-tight">
            Privacy Policy
          </h1>

          <p className="text-sm text-slate-600 leading-relaxed">
            LifeSorted is designed to help you manage responsibilities calmly
            and with confidence. We respect your privacy and are committed to
            being transparent about how your data is handled.
          </p>

          <section className="space-y-3">
            <h2 className="font-medium">Information we collect</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              When you create an account, we collect your email address for
              authentication purposes. Any responsibilities or information you
              add to the app are stored securely and are only visible to you.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-medium">How we use your information</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Your information is used solely to provide and improve the
              LifeSorted experience. We do not sell or rent your personal data
              to third parties.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-medium">Cookies and advertising</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              LifeSorted uses third-party advertising services, including Google
              AdSense. These services may use cookies or similar technologies to
              show ads that are relevant to you.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Google may use the DoubleClick cookie to serve ads based on your
              visits to this and other websites. You can learn more about how
              Google manages data in its advertising products by visiting
              Google’s Privacy & Terms page.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-medium">Data security</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              We take reasonable measures to protect your information, but no
              system is completely secure. We continuously improve our security
              practices to safeguard your data.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-medium">Your choices</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              You can access, update, or delete your information at any time by
              logging into your account. If you have questions about your data,
              you may contact us.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-medium">Changes to this policy</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              We may update this Privacy Policy from time to time. Any changes
              will be reflected on this page with an updated effective date.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-medium">Contact</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              If you have questions or concerns about this Privacy Policy, you
              can contact us at:
            </p>
            <p className="text-sm text-slate-600">
              📧 support@lifesorted.app
            </p>
          </section>

          <p className="text-xs text-slate-500 pt-8">
            Effective date: {new Date().toLocaleDateString()}
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
