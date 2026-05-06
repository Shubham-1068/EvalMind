import './globals.css';
import type { Metadata } from 'next';
import Script from "next/script";
import PaymentListener from '@/app/components/PaymentListener';
import BackgroundPaths from '@/app/components/BackgroundPaths';

export const metadata: Metadata = {
  title: 'EvalMind AI | Intelligent Academic Assessment',
  description: 'AI-powered academic evaluation platform for students and educators. Get instant, concept-based scoring and detailed feedback.',
  icons: {
    icon: '/logo.jpeg',
    shortcut: '/logo.jpeg',
    apple: '/logo.jpeg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth dark">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
        <script src="https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js" defer></script>

        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-X6KYR46TNZ"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', 'G-X6KYR46TNZ');
          `}
        </Script>

        {/* Theme Color Meta Tag */}
        <meta name="theme-color" content="#ffffff" />
        <meta name="dark-mode-theme-color" content="#0a0a0a" />
      </head>
      <body className="bg-transparent text-zinc-900 dark:text-zinc-100 antialiased overflow-x-hidden selection:bg-orange-500/30 selection:text-orange-900 dark:selection:text-orange-100 transition-colors duration-300">

        {/* SVG Filters for Fluid Effect */}
        <svg style={{ position: 'absolute', width: 0, height: 0 }}>
          <filter id="goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" result="goo" />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </svg>

        <BackgroundPaths />
        <PaymentListener />
        {children}
      </body>
    </html>
  );
}
