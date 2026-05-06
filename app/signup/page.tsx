'use client';

import { supabase } from '@/lib/supabaseClient';
import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Eye, EyeOff, Loader2 } from 'lucide-react';

function SignupForm() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const searchParams = useSearchParams();

  useEffect(() => {
    if (searchParams.get('error')) setError('Signup failed. Please try again.');
  }, [searchParams]);

  const handleSignup = async (event: React.FormEvent) => {
    event.preventDefault();

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    setError(null);
    setSuccessMessage(null);

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: typeof window !== 'undefined' ? window.location.origin : '',
        data: { full_name: fullName },
      },
    });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    if (data?.user && !data?.session) {
      setSuccessMessage('Verification email sent. Please check your inbox or spam folder.');
      setLoading(false);
      setEmail('');
      setPassword('');
      setConfirmPassword('');
      setFullName('');
      return;
    }

    await supabase.auth.getSession();
    window.location.href = '/evaluate';
  };

  const handleGoogleLogin = async () => {
    if (googleLoading) return;
    setGoogleLoading(true);
    const redirectUrl = process.env.NODE_ENV === 'production'
      ? 'https://eval-mind-ai.vercel.app/auth/callback'
      : 'http://localhost:3000/auth/callback';

    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: redirectUrl },
    });
  };

  return (
    <div className="app-shell flex min-h-screen items-center justify-center px-3 sm:px-4 py-16 sm:py-24 font-body">
      <Link href="/" className="fixed left-3 sm:left-6 top-4 sm:top-5 z-50 flex items-center gap-2 text-base sm:text-lg font-semibold tracking-tight text-zinc-950 dark:text-white">
        <span className="h-4 w-4 sm:h-5 sm:w-5 rounded-full bg-zinc-900 dark:bg-white" />
        EvalMind
      </Link>

      <main className="grid w-full max-w-5xl overflow-hidden rounded-lg sm:rounded-2xl border border-zinc-200 bg-white/70 shadow-2xl shadow-zinc-900/10 backdrop-blur-xl dark:border-white/10 dark:bg-zinc-900/60 dark:shadow-black/30 lg:grid-cols-[1fr_440px]">
        <section className="hidden min-h-[680px] flex-col justify-between bg-zinc-950 p-8 sm:p-10 text-white lg:flex">
          <div>
            <p className="mb-6 text-[10px] sm:text-xs font-medium uppercase tracking-[0.24em] text-orange-400">Create workspace</p>
            <h1 className="max-w-md text-4xl sm:text-5xl font-medium leading-tight tracking-tight">Build better answers with every evaluation.</h1>
          </div>
          <div className="space-y-4">
            {['Manual answer checks', 'PDF answer sheets', 'Saved local history'].map((item) => (
              <div key={item} className="flex items-center justify-between border-t border-white/10 py-4">
                <span className="text-zinc-300">{item}</span>
                <ArrowRight className="h-4 w-4 text-orange-400" />
              </div>
            ))}
          </div>
        </section>

        <section className="p-4 sm:p-6 md:p-10">
          <div className="mb-8">
            <p className="mb-2 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-zinc-500">Sign up</p>
            <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-zinc-950 dark:text-white">Create an account</h2>
            <p className="mt-2 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">Start evaluating with a focused academic assistant.</p>
          </div>

          <button
            type="button"
            disabled={googleLoading}
            onClick={handleGoogleLogin}
            className="mb-6 flex w-full items-center justify-center gap-3 rounded-xl border border-zinc-200 bg-white px-5 py-3 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-50 disabled:opacity-60 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
          >
            {googleLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <span className="text-base font-bold">G</span>}
            Sign up with Google
          </button>

          <div className="mb-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-zinc-200 dark:bg-white/10" />
            <span className="text-xs uppercase tracking-[0.2em] text-zinc-400">or</span>
            <div className="h-px flex-1 bg-zinc-200 dark:bg-white/10" />
          </div>

          <form className="space-y-4" onSubmit={handleSignup}>
            {successMessage && <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-3 text-sm font-medium text-emerald-600">{successMessage}</div>}

            <label className="block">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">Full Name</span>
              <input className="quiet-input" type="text" value={fullName} onChange={(event) => setFullName(event.target.value)} placeholder="Your name" required />
            </label>

            <label className="block">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">Email</span>
              <input className="quiet-input" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="name@domain.com" required />
            </label>

            <label className="block">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">Password</span>
              <span className="relative block">
                <input className="quiet-input pr-12" type={showPassword ? 'text' : 'password'} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="At least 6 characters" required minLength={6} />
                <button type="button" onClick={() => setShowPassword((value) => !value)} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700 dark:hover:text-white">
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </span>
            </label>

            <label className="block">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">Confirm Password</span>
              <input className="quiet-input" type={showPassword ? 'text' : 'password'} value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} placeholder="Repeat password" required minLength={6} />
            </label>

            {error && <div className="rounded-xl border border-rose-500/20 bg-rose-500/10 p-3 text-sm font-medium text-rose-600">{error}</div>}

            <button disabled={loading} className="primary-action flex w-full items-center justify-center gap-2 px-5 py-3 disabled:opacity-60" type="submit">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              {loading ? 'Creating account...' : 'Create account'}
            </button>
          </form>

          <p className="mt-6 text-center text-xs leading-6 text-zinc-500">
            By continuing, you agree to our <Link href="/terms" className="font-semibold text-zinc-950 hover:text-orange-600 dark:text-white">Terms</Link> and <Link href="/privacy" className="font-semibold text-zinc-950 hover:text-orange-600 dark:text-white">Privacy Policy</Link>.
          </p>
          <p className="mt-4 text-center text-sm text-zinc-500">
            Already have an account? <Link href="/login" className="font-semibold text-zinc-950 hover:text-orange-600 dark:text-white dark:hover:text-orange-400">Log in</Link>
          </p>
        </section>
      </main>
    </div>
  );
}

export default function SignupPage() {
  return (
    <Suspense fallback={<div className="app-shell flex min-h-screen items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-orange-500" /></div>}>
      <SignupForm />
    </Suspense>
  );
}
