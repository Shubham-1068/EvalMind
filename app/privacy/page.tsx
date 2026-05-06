import NavBar from '@/app/components/NavBar';
import Footer from '@/app/components/Footer';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

const sections = [
  {
    title: '1. Information We Collect',
    body: 'We collect account details, submitted answers or uploaded PDFs, and basic usage data needed to provide scoring, feedback, and product reliability.',
  },
  {
    title: '2. How We Use Your Data',
    body: 'Your data is used to generate AI-based evaluation, improve system performance, support your account, and maintain platform safety. We do not sell your data or use it for advertising resale.',
  },
  {
    title: '3. Data Storage & Security',
    body: 'Data is stored with trusted infrastructure providers such as Supabase, Vercel, and Render. We use reasonable technical safeguards, while recognizing that no system can be guaranteed perfectly secure.',
  },
  {
    title: '4. Third-Party Services',
    body: 'Google OAuth and Supabase may process authentication and account data under their own policies. Uploaded academic content is processed only to provide the requested evaluation.',
  },
  {
    title: '5. Your Rights',
    body: 'You can request access, correction, or deletion of account data by contacting support. We will respond in a reasonable timeframe.',
  },
];

export default function PrivacyPage() {
  return (
    <div className="app-shell font-body">
      <NavBar />
      <main className="relative z-10 mx-auto max-w-4xl px-6 py-24 md:py-32">
        <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-zinc-500 transition-colors hover:text-orange-600">
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        <header className="mb-10">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-orange-500">Legal</p>
          <h1 className="text-4xl font-medium tracking-tight text-zinc-950 dark:text-white md:text-6xl">Privacy Policy</h1>
          <p className="mt-4 text-sm text-zinc-500">Effective Date: April 21, 2026</p>
        </header>

        <article className="surface-panel subtle-reveal rounded-2xl p-6 leading-7 text-zinc-700 dark:text-zinc-300 md:p-10">
          <p className="mb-8">
            Welcome to <strong className="text-zinc-950 dark:text-white">EvalMind AI</strong>. We protect your privacy by collecting only what is necessary to deliver academic evaluation and account support.
          </p>

          <div className="space-y-8">
            {sections.map((section) => (
              <section key={section.title}>
                <h2 className="mb-3 text-2xl font-medium tracking-tight text-zinc-950 dark:text-white">{section.title}</h2>
                <p>{section.body}</p>
              </section>
            ))}
          </div>

          <section className="mt-10 border-t border-zinc-200 pt-8 dark:border-white/10">
            <h2 className="mb-3 text-2xl font-medium tracking-tight text-zinc-950 dark:text-white">6. Contact</h2>
            <p>For questions or privacy requests, contact <a href="mailto:support@evalmind.ai" className="font-semibold text-orange-600 hover:text-orange-500">support@evalmind.ai</a>.</p>
          </section>
        </article>
      </main>
      <Footer />
    </div>
  );
}
