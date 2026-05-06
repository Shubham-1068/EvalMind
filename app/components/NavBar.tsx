'use client';

import Link from 'next/link';
import Image from 'next/image';
import { createPortal } from 'react-dom';
import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';
import {
  BarChart3,
  BookOpenCheck,
  ChevronDown,
  FileText,
  GraduationCap,
  History,
  LogIn,
  Menu,
  MessageSquareText,
  Moon,
  Shield,
  Sparkles,
  SunMedium,
  UserRound,
  X,
  type LucideIcon,
} from 'lucide-react';

type LinkItem = {
  title: string;
  href: string;
  icon: LucideIcon;
  description?: string;
};

const productLinks: LinkItem[] = [
  {
    title: 'Evaluate',
    href: '/evaluate',
    icon: MessageSquareText,
    description: 'Score subjective answers with detailed feedback.',
  },
  {
    title: 'PDF Review',
    href: '/evaluate',
    icon: FileText,
    description: 'Upload answer sheets for structured analysis.',
  },
  {
    title: 'History',
    href: '/history',
    icon: History,
    description: 'Review locally saved evaluation sessions.',
  },
  {
    title: 'Insights',
    href: '/#stories',
    icon: BarChart3,
    description: 'Track gaps, clarity, and concept coverage.',
  },
];

const resourceLinks: LinkItem[] = [
  {
    title: 'Features',
    href: '/features',
    icon: Sparkles,
    description: 'Explore all evaluation features.',
  },
  {
    title: 'About',
    href: '/about',
    icon: BookOpenCheck,
    description: 'Learn our mission and story.',
  },
  {
    title: 'Profile',
    href: '/profile',
    icon: UserRound,
    description: 'Manage account settings and plan details.',
  },
  {
    title: 'Privacy',
    href: '/privacy',
    icon: Shield,
    description: 'How EvalMind handles your submitted data.',
  },
  {
    title: 'Terms',
    href: '/terms',
    icon: BookOpenCheck,
    description: 'Usage terms for the evaluation platform.',
  },
];

const avatarMap: Record<string, string> = {
  smile: '😀',
  cat: '😺',
  dog: '🐶',
  octopus: '🐙',
  lion: '🦁',
  bot: '🤖',
  ghost: '👻',
  sparkles: '✨',
};

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}

function useScroll(threshold: number) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);

  return scrolled;
}

function NavCard({ title, description, icon: Icon, href, onClick }: LinkItem & { onClick?: () => void }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="group flex gap-3 rounded-xl p-3 text-left transition-colors hover:bg-zinc-100 dark:hover:bg-white/5"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-900 shadow-sm transition-colors group-hover:text-orange-600 dark:border-white/10 dark:bg-zinc-900 dark:text-white dark:group-hover:text-orange-400">
        <Icon className="h-5 w-5" />
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-semibold text-zinc-950 dark:text-white">{title}</span>
        {description && <span className="mt-1 block text-xs leading-5 text-zinc-500 dark:text-zinc-400">{description}</span>}
      </span>
    </Link>
  );
}

function Dropdown({ label, items, align = 'left' }: { label: string; items: LinkItem[]; align?: 'left' | 'right' }) {
  return (
    <div className="group relative">
      <button className="flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-white/5 dark:hover:text-white">
        {label}
        <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />
      </button>
      <div
        className={cn(
          'invisible absolute top-full z-50 mt-3 w-[520px] rounded-2xl border border-zinc-200 bg-white/95 p-2 opacity-0 shadow-2xl shadow-zinc-900/10 backdrop-blur-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 dark:border-white/10 dark:bg-zinc-950/95 dark:shadow-black/40',
          align === 'right' ? 'right-0' : 'left-0',
        )}
      >
        <div className="grid grid-cols-2 gap-1">
          {items.map((item) => <NavCard key={item.title} {...item} />)}
        </div>
      </div>
    </div>
  );
}

function MobileMenu({ open, children }: { open: boolean; children: ReactNode }) {
  if (!open || typeof window === 'undefined') return null;

  return createPortal(
    <div className="fixed inset-0 z-40 bg-zinc-950/20 backdrop-blur-sm md:hidden">
      <div className="fixed left-3 right-3 top-20 max-h-[calc(100vh-6rem)] overflow-y-auto rounded-2xl border border-zinc-200 bg-white/95 p-4 shadow-2xl backdrop-blur-xl animate-in fade-in zoom-in-95 dark:border-white/10 dark:bg-zinc-950/95">
        {children}
      </div>
    </div>,
    document.body,
  );
}

export default function NavBar() {
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [showWelcome, setShowWelcome] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const scrolled = useScroll(10);

  useEffect(() => {
    const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
    const shouldUseDark = document.documentElement.classList.contains('dark') || prefersDark;
    setDarkMode(shouldUseDark);
    document.documentElement.classList.toggle('dark', shouldUseDark);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const toggleTheme = () => {
    setDarkMode((mode) => {
      const next = !mode;
      document.documentElement.classList.toggle('dark', next);
      return next;
    });
  };

  useEffect(() => {
    let mounted = true;

    const loadInitialSession = async () => {
      try {
        const { data: { session }, error } = await supabase.auth.getSession();
        if (error) throw error;
        if (mounted) {
          setUser(session?.user || null);
          setLoading(false);
        }
      } catch (err: any) {
        if (err.message?.includes('Refresh Token') || err.status === 400) {
          await supabase.auth.signOut();
          router.push('/login');
        }
        if (mounted) setLoading(false);
      }
    };

    loadInitialSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event: string, session: any) => {
      if (!mounted) return;
      if (event === 'SIGNED_IN') {
        setShowWelcome(true);
        setTimeout(() => mounted && setShowWelcome(false), 4000);
      }
      setUser(session?.user || null);
      setLoading(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [router]);

  useEffect(() => {
    const fetchNavProfile = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      const { data } = await supabase.from('users').select('*').eq('id', session.user.id).single();
      if (data) setProfile(data);
    };

    fetchNavProfile();
    window.addEventListener('profile-updated', fetchNavProfile);
    window.addEventListener('payment-success', fetchNavProfile);
    return () => {
      window.removeEventListener('profile-updated', fetchNavProfile);
      window.removeEventListener('payment-success', fetchNavProfile);
    };
  }, []);

  const avatar = profile?.avatar ? avatarMap[profile.avatar] : null;

  return (
    <>
      <header className="fixed left-0 right-0 top-0 z-50 px-2 pt-2 sm:px-3 sm:pt-3 md:px-4">
        <nav
          className={cn(
            'mx-auto flex h-12 sm:h-14 w-full max-w-5xl items-center justify-between rounded-xl sm:rounded-2xl border px-2 sm:px-3 transition-all duration-300',
            scrolled
              ? 'border-zinc-200 bg-white/80 shadow-lg shadow-zinc-900/5 backdrop-blur-xl dark:border-white/10 dark:bg-zinc-950/75 dark:shadow-black/30'
              : 'border-zinc-200/70 bg-white/55 backdrop-blur-md dark:border-white/10 dark:bg-zinc-950/45',
          )}
        >
          <div className="flex items-center gap-3 md:gap-5">
            <Link href="/" className="flex items-center gap-2 rounded-full px-2 py-1.5 text-sm font-semibold tracking-tight text-zinc-950 transition-colors hover:bg-zinc-100 dark:text-white dark:hover:bg-white/5">
              <Image 
                src="/logo.jpeg" 
                alt="EvalMind AI" 
                width={32} 
                height={32} 
                className="h-8 w-8 rounded-full object-cover"
              />
              <span className="hidden sm:inline">EvalMind</span>
            </Link>

            <div className="hidden items-center gap-1 md:flex">
              <Dropdown label="Product" items={productLinks} />
              <Dropdown label="Resources" items={resourceLinks} />
              <Link href="/#features" className="rounded-full px-3 py-2 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-white/5 dark:hover:text-white">
                Features
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 bg-white/40 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white"
              aria-label="Toggle theme"
            >
              {darkMode ? <SunMedium className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <div className="hidden items-center gap-2 md:flex">
              {loading ? (
                <div className="h-9 w-20 animate-pulse rounded-full bg-zinc-200 dark:bg-zinc-800" />
              ) : user ? (
                <>
                  <Link href="/profile" className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-zinc-200 bg-white text-sm font-semibold text-zinc-900 transition-colors hover:border-orange-500/50 dark:border-white/10 dark:bg-white/5 dark:text-white">
                    {avatar || user.email?.[0]?.toUpperCase() || 'U'}
                  </Link>
                  <Link href="/evaluate" className="rounded-full bg-zinc-950 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200">
                    Evaluate
                  </Link>
                </>
              ) : (
                <>
                  <Link href="/login" className="rounded-full border border-zinc-200 px-4 py-2 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-white/5">
                    Sign In
                  </Link>
                  <Link href="/signup" className="rounded-full bg-zinc-950 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200">
                    Get Started
                  </Link>
                </>
              )}
            </div>

            <button
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 bg-white/40 text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:bg-white/10 md:hidden"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      <MobileMenu open={mobileMenuOpen}>
        <div id="mobile-menu" className="flex flex-col gap-5">
          <div>
            <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">Product</p>
            <div className="space-y-1">
              {productLinks.map((item) => <NavCard key={item.title} {...item} onClick={() => setMobileMenuOpen(false)} />)}
            </div>
          </div>

          <div>
            <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">Resources</p>
            <div className="space-y-1">
              {resourceLinks.map((item) => <NavCard key={item.title} {...item} onClick={() => setMobileMenuOpen(false)} />)}
            </div>
          </div>

          <div className="grid gap-2 border-t border-zinc-200 pt-4 dark:border-white/10">
            {user ? (
              <>
                <Link href="/profile" className="flex items-center justify-center gap-2 rounded-full border border-zinc-200 px-4 py-3 text-sm font-semibold text-zinc-700 dark:border-white/10 dark:text-zinc-300">
                  <UserRound className="h-4 w-4" />
                  Profile
                </Link>
                <Link href="/evaluate" className="rounded-full bg-zinc-950 px-4 py-3 text-center text-sm font-semibold text-white dark:bg-white dark:text-zinc-950">
                  Evaluate Now
                </Link>
              </>
            ) : (
              <>
                <Link href="/login" className="flex items-center justify-center gap-2 rounded-full border border-zinc-200 px-4 py-3 text-sm font-semibold text-zinc-700 dark:border-white/10 dark:text-zinc-300">
                  <LogIn className="h-4 w-4" />
                  Sign In
                </Link>
                <Link href="/signup" className="rounded-full bg-zinc-950 px-4 py-3 text-center text-sm font-semibold text-white dark:bg-white dark:text-zinc-950">
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </MobileMenu>

      {showWelcome && user && (
        <div className="fixed right-6 top-24 z-[60] animate-in fade-in slide-in-from-right-10 duration-500">
          <div className="flex items-center gap-3 rounded-2xl border border-orange-500/20 bg-white/90 p-4 pr-6 shadow-2xl shadow-orange-500/10 backdrop-blur-xl dark:bg-zinc-950/90">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500 text-white">
              <Sparkles className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-zinc-950 dark:text-white">Welcome back</p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">Ready for another precision evaluation?</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
