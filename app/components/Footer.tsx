import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-zinc-900 py-12 md:py-16 text-white dark:bg-black">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <div className="grid gap-10 border-b border-white/10 pb-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="mb-6 flex items-center gap-3 text-xl font-semibold tracking-tight">
              <Image 
                src="/logo.jpeg" 
                alt="EvalMind AI" 
                width={32} 
                height={32} 
                className="h-8 w-8 rounded-full object-cover"
              />
              EvalMind
            </Link>
            <h2 className="max-w-xl text-4xl font-medium tracking-tight md:text-5xl">Academic evaluation that feels precise, calm, and useful.</h2>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">Platform</p>
            <ul className="space-y-3 text-sm text-zinc-400">
              <li><Link href="/evaluate" className="transition-colors hover:text-white">Evaluate</Link></li>
              <li><Link href="/history" className="transition-colors hover:text-white">History</Link></li>
              <li><Link href="/profile" className="transition-colors hover:text-white">Profile</Link></li>
              <li><Link href="/login" className="transition-colors hover:text-white">Login</Link></li>
            </ul>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">Legal</p>
            <ul className="space-y-3 text-sm text-zinc-400">
              <li><Link href="/privacy" className="transition-colors hover:text-white">Privacy Policy</Link></li>
              <li><Link href="/terms" className="transition-colors hover:text-white">Terms of Service</Link></li>
              <li><a href="mailto:support@evalmind.ai" className="transition-colors hover:text-white">Support</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 pt-8 text-xs text-zinc-500 md:flex-row md:items-center">
          <p>&copy; {new Date().getFullYear()} EvalMind AI. All rights reserved.</p>
          <p>Built for students, educators, and focused review sessions.</p>
        </div>
      </div>
    </footer>
  );
}
