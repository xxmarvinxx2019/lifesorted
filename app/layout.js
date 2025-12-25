import "./globals.css";

export const metadata = {
  title: "LifeSorted",
  description: "Calm daily focus for life responsibilities",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
