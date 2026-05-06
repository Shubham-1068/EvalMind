'use client';

import NavBar from '@/app/components/NavBar';
import Footer from '@/app/components/Footer';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Clock3, FileText, Search, Trash2 } from 'lucide-react';

type HistoryItem = {
  id: string;
  created_at: string;
  mode: 'manual' | 'pdf';
  question: string;
  answer: string;
  marks: number;
  score?: number;
  max_score?: number;
  label?: string;
  feedback?: string;
  missing_points?: string[];
};

export default function HistoryPage() {
  const [items, setItems] = useState<HistoryItem[]>([]);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<HistoryItem | null>(null);

  useEffect(() => {
    try {
      const data = JSON.parse(localStorage.getItem('evalmind.history') || '[]');
      setItems(data);
      setSelected(data[0] || null);
    } catch {
      setItems([]);
    }
  }, []);

  const filtered = useMemo(() => {
    const needle = query.toLowerCase().trim();
    if (!needle) return items;
    return items.filter((item) => (
      item.question?.toLowerCase().includes(needle) ||
      item.answer?.toLowerCase().includes(needle) ||
      item.feedback?.toLowerCase().includes(needle)
    ));
  }, [items, query]);

  const clearHistory = () => {
    localStorage.removeItem('evalmind.history');
    setItems([]);
    setSelected(null);
  };

  return (
    <div className="app-shell font-body antialiased">
      <NavBar />
      <main className="relative z-10 mx-auto max-w-[1440px] px-4 pb-12 sm:pb-16 pt-20 sm:pt-24 md:pt-32 sm:px-6">
        <header className="mb-6 sm:mb-8 flex flex-col justify-between gap-4 sm:gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-orange-500">Evaluation archive</p>
            <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-zinc-950 dark:text-white md:text-6xl">History</h1>
            <p className="mt-3 max-w-2xl text-xs sm:text-base text-zinc-500 dark:text-zinc-400">Recent evaluations saved locally on this browser for quick review and comparison.</p>
          </div>
          <Link href="/evaluate" className="primary-action inline-flex items-center justify-center gap-2 px-5 py-3 text-sm">
            New Evaluation
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </header>

        <section className="grid gap-4 sm:gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
          <aside className="surface-panel subtle-reveal overflow-hidden rounded-lg sm:rounded-xl">
            <div className="border-b border-zinc-200 p-4 dark:border-white/10">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  className="quiet-input pl-10 text-sm"
                  placeholder="Search history..."
                />
              </div>
            </div>

            <div className="max-h-[640px] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="p-8 text-center">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-zinc-100 text-zinc-500 dark:bg-zinc-900">
                    <Clock3 className="h-5 w-5" />
                  </div>
                  <p className="font-medium text-zinc-950 dark:text-white">No saved evaluations yet</p>
                  <p className="mt-2 text-sm text-zinc-500">Run an evaluation and it will appear here.</p>
                </div>
              ) : filtered.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setSelected(item)}
                  className={`w-full rounded-lg p-4 text-left transition-colors ${selected?.id === item.id ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950' : 'hover:bg-zinc-100 dark:hover:bg-white/5'}`}
                >
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] opacity-70">
                      <FileText className="h-3.5 w-3.5" />
                      {item.mode}
                    </span>
                    <span className="text-xs opacity-60">{new Date(item.created_at).toLocaleDateString()}</span>
                  </div>
                  <p className="line-clamp-2 text-sm font-semibold">{item.question}</p>
                  <p className="mt-2 line-clamp-2 text-xs opacity-65">{item.feedback || item.answer}</p>
                </button>
              ))}
            </div>

            {items.length > 0 && (
              <div className="border-t border-zinc-200 p-4 dark:border-white/10">
                <button onClick={clearHistory} className="flex w-full items-center justify-center gap-2 rounded-full border border-zinc-200 px-4 py-2 text-sm font-semibold text-zinc-500 hover:border-rose-500/30 hover:bg-rose-500/10 hover:text-rose-600 dark:border-white/10">
                  <Trash2 className="h-4 w-4" />
                  Clear local history
                </button>
              </div>
            )}
          </aside>

          <article className="surface-panel subtle-reveal min-h-[520px] rounded-xl p-6 md:p-8">
            {selected ? (
              <div className="space-y-8">
                <div className="flex flex-col justify-between gap-4 border-b border-zinc-200 pb-6 dark:border-white/10 md:flex-row md:items-start">
                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">{new Date(selected.created_at).toLocaleString()}</p>
                    <h2 className="text-2xl font-medium tracking-tight text-zinc-950 dark:text-white md:text-3xl">{selected.question}</h2>
                  </div>
                  <div className="shrink-0 rounded-lg bg-zinc-950 px-5 py-4 text-white dark:bg-white dark:text-zinc-950">
                    <p className="text-xs uppercase tracking-[0.2em] opacity-60">Score</p>
                    <p className="mt-1 text-3xl font-semibold">{selected.score ?? '-'}<span className="text-base opacity-50">/{selected.max_score || selected.marks}</span></p>
                  </div>
                </div>

                <section>
                  <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-zinc-500">Feedback</h3>
                  <p className="rounded-xl border border-zinc-200 bg-white/70 p-5 text-sm leading-7 text-zinc-700 dark:border-white/10 dark:bg-zinc-900/70 dark:text-zinc-300">{selected.feedback || 'No feedback saved for this evaluation.'}</p>
                </section>

                <section className="grid gap-4 md:grid-cols-2">
                  <div>
                    <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-zinc-500">Answer Snapshot</h3>
                    <p className="max-h-72 overflow-y-auto rounded-xl border border-zinc-200 bg-white/70 p-5 text-sm leading-7 text-zinc-700 dark:border-white/10 dark:bg-zinc-900/70 dark:text-zinc-300">{selected.answer || 'PDF upload'}</p>
                  </div>
                  <div>
                    <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-zinc-500">Missing Points</h3>
                    <div className="space-y-2">
                      {(selected.missing_points?.length ? selected.missing_points : ['No missing points saved.']).map((point, index) => (
                        <p key={`${point}-${index}`} className="rounded-xl border border-zinc-200 bg-white/70 p-3 text-sm text-zinc-700 dark:border-white/10 dark:bg-zinc-900/70 dark:text-zinc-300">{point}</p>
                      ))}
                    </div>
                  </div>
                </section>
              </div>
            ) : (
              <div className="flex h-full min-h-[460px] flex-col items-center justify-center text-center">
                <Clock3 className="mb-4 h-10 w-10 text-zinc-400" />
                <h2 className="text-2xl font-medium tracking-tight text-zinc-950 dark:text-white">No evaluation selected</h2>
                <p className="mt-2 max-w-sm text-sm text-zinc-500">Your local archive will appear after you run an evaluation.</p>
              </div>
            )}
          </article>
        </section>
      </main>
      <Footer />
    </div>
  );
}
