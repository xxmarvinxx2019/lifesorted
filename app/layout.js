import Script from "next/script";
import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <Script
          async
          strategy="afterInteractive"
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3824097166080016"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-screen bg-slate-50 flex flex-col">
        {children}
      </body>
    </html>
  );
}
