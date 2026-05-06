'use client';

import NavBar from '@/app/components/NavBar';
import Footer from '@/app/components/Footer';
import { supabase } from '@/lib/supabaseClient';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { PageSkeleton } from '@/app/components/skeletons/PageSkeleton';
import ProfileForm from '@/app/components/profile/ProfileForm';
import SupportForm from '@/app/components/support/SupportForm';
import AvatarSelector from '@/app/components/profile/AvatarSelector';
import { CreditCard, LogOut, Pencil, ShieldCheck, UserRound } from 'lucide-react';

const avatarGlyph = (avatar: string) => {
  const map: Record<string, string> = {
    smile: '😀',
    cat: '😺',
    dog: '🐶',
    octopus: '🐙',
    lion: '🦁',
    bot: '🤖',
    ghost: '👻',
    sparkles: '✨',
  };
  return map[avatar] || '👤';
};

export default function ProfilePage() {
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [profileLoading, setProfileLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'profile' | 'support'>('profile');
  const [avatar, setAvatar] = useState('smile');
  const [showDropdown, setShowDropdown] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const router = useRouter();

  const fetchProfile = async (userId: string) => {
    try {
      const { data, error } = await supabase.from('users').select('*').eq('id', userId).single();
      if (!error && data) {
        setProfile(data);
        setAvatar(data.avatar || 'smile');
        return data;
      }

      const { data: fallback } = await supabase.from('profiles').select('*').eq('id', userId).single();
      if (fallback) {
        setProfile(fallback);
        setAvatar(fallback.avatar || 'smile');
        return fallback;
      }
    } finally {
      setProfileLoading(false);
    }
    return null;
  };

  useEffect(() => {
    let mounted = true;

    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!mounted) return;
      if (session) {
        setUser(session.user);
        setLoading(false);
        fetchProfile(session.user.id);
      } else {
        router.push('/login');
      }
    };

    checkSession();
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event: string, session: any) => {
      if (!mounted) return;
      if (event === 'SIGNED_OUT') {
        router.push('/login');
        return;
      }
      if (session) {
        setUser(session.user);
        setLoading(false);
        fetchProfile(session.user.id);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [router]);

  useEffect(() => {
    const handler = () => {
      if (user) fetchProfile(user.id);
    };
    window.addEventListener('profile-updated', handler);
    window.addEventListener('payment-success', handler);
    return () => {
      window.removeEventListener('profile-updated', handler);
      window.removeEventListener('payment-success', handler);
    };
  }, [user]);

  useEffect(() => {
    if (!showDropdown) return;
    const handleClick = () => setShowDropdown(false);
    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, [showDropdown]);

  const loadRazorpay = () => new Promise((resolve) => {
    if ((window as any).Razorpay) return resolve(true);
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    document.body.appendChild(script);
  });

  const handleUpgrade = async () => {
    try {
      await loadRazorpay();
      if (!user) {
        router.push('/login');
        return;
      }

      const res = await fetch('/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: 9900 }),
      });
      const order = JSON.parse(await res.text());
      if (!res.ok || !order?.id) throw new Error(order?.error || 'Order creation failed');

      const rzp = new (window as any).Razorpay({
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: 'EvalMind AI',
        description: 'Upgrade to Pro',
        order_id: order.id,
        handler: async (response: any) => {
          const verifyRes = await fetch('/api/verify-payment', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(response),
            credentials: 'include',
          });
          const data = await verifyRes.json();
          if (data.success) {
            await fetchProfile(user.id);
            window.dispatchEvent(new Event('payment-success'));
          } else {
            alert('Verification failed: ' + (data.error || 'Unknown error'));
          }
        },
        theme: { color: '#f97316' },
      });
      rzp.open();
    } catch {
      alert('Payment failed');
    }
  };

  const handleSignOut = async () => {
    if (isSigningOut) return;
    setIsSigningOut(true);
    try {
      await supabase.auth.signOut();
      router.push('/');
    } finally {
      setIsSigningOut(false);
    }
  };

  if (loading && !user) {
    return (
      <div className="app-shell">
        <NavBar />
        <PageSkeleton type="profile" />
      </div>
    );
  }

  const tier = profile?.tier || profile?.plan || 'free';

  return (
    <div className="app-shell font-body antialiased">
      <NavBar />
      <main className="relative z-10 mx-auto max-w-6xl px-4 pb-12 sm:pb-16 pt-20 sm:pt-24 md:pt-32 sm:px-6">
        <section className="subtle-reveal mb-6 sm:mb-8 grid gap-4 sm:gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
          <aside className="surface-panel h-fit rounded-lg sm:rounded-xl p-4 sm:p-6 text-center">
            <div className="relative mx-auto mb-5 w-fit">
              <button
                onClick={(event) => {
                  event.stopPropagation();
                  setShowDropdown((value) => !value);
                }}
                className="group flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border border-zinc-200 bg-white text-5xl shadow-lg shadow-zinc-900/5 transition-transform hover:scale-105 dark:border-white/10 dark:bg-zinc-900"
              >
                {profileLoading ? <div className="h-full w-full animate-pulse bg-zinc-100 dark:bg-zinc-800" /> : avatarGlyph(avatar)}
                <span className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition-opacity group-hover:opacity-100">
                  <Pencil className="h-5 w-5 text-white" />
                </span>
              </button>

              {showDropdown && (
                <div onClick={(event) => event.stopPropagation()} className="absolute left-1/2 top-full z-50 mt-4 w-64 -translate-x-1/2 rounded-xl border border-zinc-200 bg-white p-4 shadow-2xl dark:border-white/10 dark:bg-zinc-900">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">Avatar</span>
                    <button onClick={() => setShowDropdown(false)} className="text-zinc-400 hover:text-zinc-700 dark:hover:text-white">Close</button>
                  </div>
                  <AvatarSelector selectedId={avatar} onSelect={(value) => {
                    setAvatar(value);
                    setShowDropdown(false);
                  }} />
                </div>
              )}
            </div>

            <h1 className="text-xl sm:text-2xl font-medium tracking-tight text-zinc-950 dark:text-white">{profile?.full_name ?? user?.user_metadata?.full_name ?? 'User'}</h1>
            <p className="mt-1 break-all text-xs sm:text-sm text-zinc-500">{user?.email}</p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-zinc-200 px-3 py-1.5 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-zinc-600 dark:border-white/10 dark:text-zinc-300">
              <ShieldCheck className="h-4 w-4 text-orange-500" />
              {tier} plan
            </div>

            {tier !== 'premium' && !profileLoading && (
              <button onClick={handleUpgrade} className="primary-action mt-6 inline-flex w-full items-center justify-center gap-2 px-5 py-3">
                <CreditCard className="h-4 w-4" />
                Upgrade to Pro
              </button>
            )}

            <button onClick={handleSignOut} className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border border-zinc-200 px-5 py-3 text-sm font-semibold text-zinc-600 transition-colors hover:border-rose-500/30 hover:bg-rose-500/10 hover:text-rose-600 dark:border-white/10 dark:text-zinc-300">
              <LogOut className="h-4 w-4" />
              {isSigningOut ? 'Signing out...' : 'Sign out'}
            </button>
          </aside>

          <section>
            <div className="mb-4 grid grid-cols-2 gap-2 rounded-xl bg-zinc-100 p-1 dark:bg-zinc-900">
              {[
                { id: 'profile', label: 'Personal Info', icon: UserRound },
                { id: 'support', label: 'Support', icon: ShieldCheck },
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as 'profile' | 'support')}
                    className={`flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-all ${activeTab === tab.id ? 'bg-white text-orange-600 shadow-sm dark:bg-zinc-800 dark:text-orange-400' : 'text-zinc-500 hover:text-zinc-950 dark:hover:text-white'}`}
                  >
                    <Icon className="h-4 w-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {activeTab === 'profile' && <ProfileForm selectedAvatar={avatar} onUpdate={() => fetchProfile(user.id)} />}
            {activeTab === 'support' && <SupportForm />}
          </section>
        </section>
      </main>
      <Footer />
    </div>
  );
}
