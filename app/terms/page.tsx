import NavBar from '@/app/components/NavBar';
import Footer from '@/app/components/Footer';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

const sections = [
  {
    title: '1. Use of Service',
    body: 'EvalMind AI is intended for educational evaluation, answer improvement, and learning support. You agree to use the platform responsibly and for lawful academic purposes.',
  },
  {
    title: '2. User Responsibilities',
    body: 'You are responsible for the content you submit, the accuracy of your account information, and keeping your login access secure.',
  },
  {
    title: '3. AI Disclaimer',
    body: 'AI-generated feedback may be imperfect. Treat scores and suggestions as learning assistance, not as an official academic grade or final authority.',
  },
  {
    title: '4. Account Access',
    body: 'You are responsible for all activity under your account. We may restrict access if platform abuse, harmful uploads, or security interference is detected.',
  },
  {
    title: '5. Service Availability',
    body: 'Features may change as the product improves. We may modify, pause, or discontinue parts of the service when needed for maintenance or reliability.',
  },
  {
    title: '6. Limitation of Liability',
    body: 'EvalMind AI is not responsible for decisions made solely from automated feedback, incorrect evaluations, or interruptions outside reasonable operational control.',
  },
];

export default function TermsPage() {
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
          <h1 className="text-4xl font-medium tracking-tight text-zinc-950 dark:text-white md:text-6xl">Terms of Service</h1>
          <p className="mt-4 text-sm text-zinc-500">Effective Date: April 21, 2026</p>
        </header>

        <article className="surface-panel subtle-reveal rounded-2xl p-6 leading-7 text-zinc-700 dark:text-zinc-300 md:p-10">
          <p className="mb-8">
            By using <strong className="text-zinc-950 dark:text-white">EvalMind AI</strong>, you agree to these terms. They are written to keep the learning experience clear, safe, and reliable.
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
            <h2 className="mb-3 text-2xl font-medium tracking-tight text-zinc-950 dark:text-white">7. Contact</h2>
            <p>Questions about these terms can be sent to <a href="mailto:support@evalmind.ai" className="font-semibold text-orange-600 hover:text-orange-500">support@evalmind.ai</a>.</p>
          </section>
        </article>
      </main>
      <Footer />
    </div>
  );
}
