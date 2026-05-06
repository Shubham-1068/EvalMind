'use client';

import NavBar from '@/app/components/NavBar';
import Footer from '@/app/components/Footer';
import { supabase } from '@/lib/supabaseClient';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Bot,
  CheckCircle2,
  ChevronDown,
  Clock3,
  FileText,
  Lock,
  MessageSquareText,
  Paperclip,
  RefreshCcw,
  SearchCheck,
  Send,
  Sparkles,
  Upload,
} from 'lucide-react';

const PREDEFINED_QUESTIONS = [
  'Explain the role of photosynthesis in maintaining atmospheric oxygen levels and supporting life on Earth.',
  'Describe the partition of 1947 and its impact on the Indian subcontinent.',
  'What are the fundamental principles of the Indian Constitution?',
  'Explain the process of mitosis and its significance in cell division.',
  'How does the monsoon system affect agriculture and economy in India?',
];

const MARK_OPTIONS = [2, 5, 10];
const FREE_LIMIT = 10;

const INPUT_MODES = [
  { id: 'manual', label: 'Manual', icon: MessageSquareText },
  { id: 'pdf', label: 'PDF', icon: Paperclip },
] as const;

function scoreTone(score: number, max: number) {
  const ratio = max ? score / max : 0;
  if (ratio >= 0.75) return 'text-emerald-500';
  if (ratio >= 0.45) return 'text-orange-500';
  return 'text-rose-500';
}

export default function EvaluatePage() {
  const [inputMode, setInputMode] = useState<'manual' | 'pdf'>('manual');
  const [selectedQuestion, setSelectedQuestion] = useState(PREDEFINED_QUESTIONS[0]);
  const [customQuestion, setCustomQuestion] = useState('');
  const [userAnswer, setUserAnswer] = useState('');
  const [isCustom, setIsCustom] = useState(false);
  const [marks, setMarks] = useState(5);
  const [language, setLanguage] = useState('en');
  const [pdfType, setPdfType] = useState<'answer_sheet' | 'combined'>('answer_sheet');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);
  const [summary, setSummary] = useState<any>(null);
  const [evaluations, setEvaluations] = useState<any[] | null>(null);
  const [activeTab, setActiveTab] = useState<'feedback' | 'improved' | 'gaps'>('feedback');
  const [user, setUser] = useState<any>(null);
  const [usageCount, setUsageCount] = useState(0);
  const [userPlan, setUserPlan] = useState<'free' | 'premium'>('free');
  const [isImproving, setIsImproving] = useState(false);
  const [hasImproved, setHasImproved] = useState(false);

  const finalQuestion = useMemo(() => (isCustom ? customQuestion : selectedQuestion).trim(), [customQuestion, isCustom, selectedQuestion]);
  const isLoggedIn = !!user;
  const isPremium = userPlan === 'premium';
  const isLimitReached = usageCount >= FREE_LIMIT;
  const canUseAdvanced = isLoggedIn && (isPremium || !isLimitReached);

  useEffect(() => {
    const browserLang = navigator.language;
    if (browserLang.includes('hi')) setLanguage('hi');
    else if (browserLang.includes('bn')) setLanguage('bn');
  }, []);

  useEffect(() => {
    const checkInitialSession = async () => {
      try {
        const { data: { session }, error } = await supabase.auth.getSession();
        if (error) throw error;
        const currentUser = session?.user || null;
        setUser(currentUser);

        if (currentUser) {
          const { data: profile } = await supabase
            .from('profiles')
            .select('plan,tier,usage_count')
            .eq('id', currentUser.id)
            .single();

          if (profile) {
            setUserPlan(profile.plan || profile.tier || 'free');
            setUsageCount(profile.usage_count || 0);
          }
        }
      } catch (err: any) {
        if (err.message?.includes('Refresh Token') || err.status === 400) {
          await supabase.auth.signOut();
          window.location.href = '/login';
        }
      }
    };

    checkInitialSession();
  }, []);

  const handleFileChange = (file?: File) => {
    if (!file) return;
    if (file.type !== 'application/pdf') {
      setError('Only PDF files are allowed.');
      setSelectedFile(null);
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError('File is too large. Max 10MB allowed.');
      setSelectedFile(null);
      return;
    }
    setSelectedFile(file);
    setError(null);
  };

  const saveHistory = (payload: any) => {
    try {
      const item = {
        id: crypto.randomUUID(),
        created_at: new Date().toISOString(),
        mode: inputMode,
        question: payload.question || finalQuestion || 'Combined PDF evaluation',
        answer: payload.answer || userAnswer || selectedFile?.name || '',
        marks,
        score: payload.result?.score,
        max_score: payload.result?.max_score || marks,
        label: payload.result?.result_label,
        feedback: payload.result?.feedback_simple || payload.result?.feedback,
        missing_points: payload.result?.missing_points || [],
      };
      const existing = JSON.parse(localStorage.getItem('evalmind.history') || '[]');
      localStorage.setItem('evalmind.history', JSON.stringify([item, ...existing].slice(0, 50)));
    } catch {
      // local history is best-effort only
    }
  };

  const processResponse = async (res: Response) => {
    if (!res.ok) {
      const data = await res.json();
      throw new Error(data.detail || 'Server error');
    }

    const data = await res.json();
    const firstResult = data.evaluations ? data.evaluations[0].result : data;
    setEvaluations(data.evaluations || null);
    setSummary(data.evaluations ? {
      total_score: data.total_score,
      total_max_score: data.total_max_score,
      count: data.count,
      preview: data.extracted_text_preview,
    } : { preview: data.extracted_text_preview });
    setResult(firstResult);
    saveHistory({ question: finalQuestion, answer: userAnswer, result: firstResult });
  };

  const handleEvaluate = async () => {
    try {
      setError(null);

      if (inputMode === 'manual') {
        if (!finalQuestion || finalQuestion.length < 5) throw new Error('Question must be at least 5 characters.');
        if (!userAnswer || userAnswer.trim().length < 5) throw new Error('Answer must be at least 5 characters.');

        const words = userAnswer.trim().split(/\s+/);
        const meaningfulWords = words.filter((word) => /[a-zA-Z]{3,}/.test(word)).length;
        if (meaningfulWords === 0 || meaningfulWords / words.length < 0.3) {
          throw new Error('Please enter a more meaningful answer.');
        }
      } else if (!selectedFile) {
        throw new Error('Please upload a PDF file.');
      }

      const apiUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
      if (!apiUrl) throw new Error('Backend URL not configured.');

      const { data: { session } } = await supabase.auth.getSession();
      if (inputMode !== 'manual' && !session) {
        throw new Error('Please login to use PDF evaluation.');
      }

      setLoading(true);
      setResult(null);
      setEvaluations(null);
      setSummary(null);
      setHasImproved(false);
      setActiveTab('feedback');

      if (inputMode === 'manual') {
        const res = await fetch(`${apiUrl}/evaluate`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${session?.access_token}`,
          },
          body: JSON.stringify({
            question: finalQuestion,
            answer: userAnswer.trim(),
            marks,
            language,
            eval_type: 'manual',
          }),
        });
        await processResponse(res);
      } else {
        const formData = new FormData();
        formData.append('file', selectedFile!);
        formData.append('marks', marks.toString());
        formData.append('mode', pdfType);
        formData.append('language', language);
        if (pdfType === 'answer_sheet') formData.append('question', finalQuestion);

        const res = await fetch(`${apiUrl}/evaluate-pdf`, {
          method: 'POST',
          body: formData,
          headers: { ...(session?.access_token && { Authorization: `Bearer ${session.access_token}` }) },
        });
        await processResponse(res);
      }
    } catch (err: any) {
      setError(err.message || 'Evaluation failed.');
    } finally {
      setLoading(false);
    }
  };

  const fetchImprovement = async () => {
    if (!result || hasImproved || isImproving) return;
    setIsImproving(true);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/ai`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(session?.access_token && { Authorization: `Bearer ${session.access_token}` }),
        },
        body: JSON.stringify({
          question: finalQuestion,
          answer: userAnswer || result.extracted_text_preview || '',
          mode: 'improve',
          language,
          marks,
        }),
      });
      const data = await response.json();
      setResult((prev: any) => ({ ...prev, improved_answer: data.improved_answer }));
      setHasImproved(true);
    } finally {
      setIsImproving(false);
    }
  };

  const canSubmit = !loading && (inputMode === 'manual' ? userAnswer.trim().length > 4 : !!selectedFile);

  return (
    <div className="app-shell font-body antialiased">
      <NavBar />
      <main className="relative z-10 mx-auto grid max-w-[1440px] gap-4 sm:gap-6 px-4 pb-12 sm:pb-16 pt-20 sm:pt-24 md:pt-28 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-6">
        <aside className="surface-panel subtle-reveal h-fit rounded-lg sm:rounded-2xl p-3 sm:p-4 lg:sticky lg:top-24">
          <div className="mb-5 flex items-start justify-between gap-4">
            <div>
              <p className="mb-2 text-[10px] sm:text-xs font-medium uppercase tracking-[0.22em] text-zinc-500">Workspace</p>
              <h1 className="text-xl sm:text-2xl font-medium tracking-tight text-zinc-950 dark:text-white">Evaluate Answer</h1>
            </div>
            <Link href="/history" className="rounded-full border border-zinc-200 p-2 text-zinc-500 hover:text-orange-500 dark:border-white/10 dark:text-zinc-400">
              <Clock3 className="h-4 w-4" />
            </Link>
          </div>

          <div className="mb-5 grid grid-cols-2 gap-2 rounded-xl bg-zinc-100 p-1 dark:bg-zinc-900">
            {INPUT_MODES.map((mode) => {
              const Icon = mode.icon;
              const disabled = mode.id !== 'manual' && !canUseAdvanced;
              return (
                <button
                  key={mode.id}
                  onClick={() => {
                    if (disabled) {
                      setError(isLoggedIn ? 'Monthly limit reached. Upgrade to continue.' : 'Please login to use PDF evaluation.');
                      return;
                    }
                    setInputMode(mode.id);
                  }}
                  className={`flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition-all ${inputMode === mode.id ? 'bg-white text-orange-600 shadow-sm dark:bg-zinc-800 dark:text-orange-400' : disabled ? 'text-zinc-400' : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'}`}
                >
                  <Icon className="h-4 w-4" />
                  {mode.label}
                  {disabled && <Lock className="h-3 w-3" />}
                </button>
              );
            })}
          </div>

          <div className="space-y-4">
            {(inputMode === 'manual' || (inputMode === 'pdf' && pdfType === 'answer_sheet')) && (
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">Question</label>
                  <button onClick={() => setIsCustom((value) => !value)} className="text-xs font-semibold text-orange-600 dark:text-orange-400">
                    {isCustom ? 'Use sample' : 'Custom'}
                  </button>
                </div>
                {isCustom ? (
                  <input className="quiet-input text-sm" value={customQuestion} onChange={(event) => setCustomQuestion(event.target.value)} placeholder="Enter your question..." />
                ) : (
                  <div className="relative">
                    <select className="quiet-input appearance-none pr-10 text-sm" value={selectedQuestion} onChange={(event) => setSelectedQuestion(event.target.value)}>
                      {PREDEFINED_QUESTIONS.map((question) => <option key={question} value={question}>{question}</option>)}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                  </div>
                )}
              </div>
            )}

            {inputMode === 'pdf' && (
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">PDF Type</label>
                <div className="relative">
                  <select className="quiet-input appearance-none pr-10 text-sm" value={pdfType} onChange={(event) => setPdfType(event.target.value as 'answer_sheet' | 'combined')}>
                    <option value="answer_sheet">Answer Sheet Only</option>
                    <option value="combined">Combined Question + Answer</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">Marks</label>
                <div className="relative">
                  <select className="quiet-input appearance-none pr-10 text-sm" value={marks} onChange={(event) => setMarks(Number(event.target.value))}>
                    {MARK_OPTIONS.map((option) => <option key={option} value={option}>{option} marks</option>)}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                </div>
              </div>
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">Language</label>
                <div className="relative">
                  <select className="quiet-input appearance-none pr-10 text-sm" value={language} onChange={(event) => setLanguage(event.target.value)}>
                    <option value="en">English</option>
                    <option value="hi">Hindi</option>
                    <option value="bn">Bengali</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                </div>
              </div>
            </div>

            {!isPremium && isLoggedIn && (
              <div className="rounded-xl border border-zinc-200 bg-white/50 p-3 dark:border-white/10 dark:bg-white/5">
                <div className="mb-2 flex justify-between text-xs text-zinc-500">
                  <span>Free PDF usage</span>
                  <span>{usageCount}/{FREE_LIMIT}</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                  <div className="h-full rounded-full bg-orange-500" style={{ width: `${Math.min((usageCount / FREE_LIMIT) * 100, 100)}%` }} />
                </div>
              </div>
            )}
          </div>
        </aside>

        <section className="surface-panel subtle-reveal flex min-h-[calc(100vh-8rem)] flex-col overflow-hidden rounded-2xl">
          <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3 dark:border-white/10 sm:px-6">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-900 text-white dark:bg-white dark:text-zinc-950">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-zinc-950 dark:text-white">EvalMind Assistant</p>
                <p className="text-xs text-zinc-500">Concept scoring, gaps, and improved answer guidance</p>
              </div>
            </div>
            <Link href="/history" className="hidden items-center gap-2 rounded-full border border-zinc-200 px-4 py-2 text-sm font-semibold text-zinc-600 hover:text-orange-600 dark:border-white/10 dark:text-zinc-400 sm:flex">
              History
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="flex-1 space-y-6 overflow-y-auto px-4 py-6 sm:px-6">
            <div className="flex gap-3">
              <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-white dark:bg-white dark:text-zinc-950">
                <Sparkles className="h-4 w-4" />
              </div>
              <div className="max-w-3xl rounded-2xl rounded-tl-sm border border-zinc-200 bg-white/80 p-4 text-sm leading-relaxed text-zinc-700 dark:border-white/10 dark:bg-zinc-900/80 dark:text-zinc-300">
                Share a subjective answer or upload a PDF. I will return a score, the reasoning behind it, missing concepts, and a tighter version of the answer.
              </div>
            </div>

            {(userAnswer || selectedFile) && (
              <div className="flex justify-end">
                <div className="max-w-3xl rounded-2xl rounded-tr-sm bg-zinc-900 p-4 text-sm leading-relaxed text-white dark:bg-white dark:text-zinc-950">
                  <p className="mb-2 text-xs uppercase tracking-[0.18em] opacity-60">{inputMode === 'manual' ? 'Answer Draft' : 'Uploaded File'}</p>
                  {inputMode === 'manual' ? userAnswer : selectedFile?.name}
                </div>
              </div>
            )}

            {loading && (
              <div className="flex gap-3">
                <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-white dark:bg-white dark:text-zinc-950">
                  <RefreshCcw className="h-4 w-4 animate-spin" />
                </div>
                <div className="rounded-2xl rounded-tl-sm border border-zinc-200 bg-white/80 p-4 dark:border-white/10 dark:bg-zinc-900/80">
                  <div className="flex gap-1.5">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-zinc-400" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-zinc-400 delay-100" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-zinc-400 delay-200" />
                  </div>
                </div>
              </div>
            )}

            {error && (
              <div className="rounded-xl border border-rose-500/20 bg-rose-500/10 p-4 text-sm font-medium text-rose-600 dark:text-rose-300">
                {error}
              </div>
            )}

            {result && !loading && (
              <div className="flex gap-3 subtle-reveal">
                <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-white dark:bg-white dark:text-zinc-950">
                  <CheckCircle2 className="h-4 w-4" />
                </div>
                <div className="w-full max-w-4xl overflow-hidden rounded-2xl rounded-tl-sm border border-zinc-200 bg-white/80 dark:border-white/10 dark:bg-zinc-900/80">
                  <div className="grid gap-4 border-b border-zinc-200 p-5 dark:border-white/10 sm:grid-cols-[180px_1fr]">
                    <div>
                      <p className="mb-1 text-xs uppercase tracking-[0.2em] text-zinc-500">Final Score</p>
                      <p className={`text-5xl font-semibold tracking-tight ${scoreTone(result.score, result.max_score || marks)}`}>
                        {result.score}<span className="text-xl text-zinc-400">/{result.max_score || marks}</span>
                      </p>
                    </div>
                    <div className="space-y-2">
                      <p className="text-lg font-semibold text-zinc-950 dark:text-white">{result.result_label}</p>
                      <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">{result.summary}</p>
                      {summary?.count && <p className="text-xs text-zinc-500">{summary.count} answers detected in this PDF.</p>}
                    </div>
                  </div>

                  <div className="flex border-b border-zinc-200 bg-zinc-50/70 dark:border-white/10 dark:bg-black/20">
                    {(['feedback', 'improved', 'gaps'] as const).map((tab) => (
                      <button
                        key={tab}
                        onClick={() => {
                          setActiveTab(tab);
                          if (tab === 'improved') fetchImprovement();
                        }}
                        className={`flex-1 px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${activeTab === tab ? 'text-orange-600 dark:text-orange-400' : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'}`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>

                  <div className="p-5">
                    {activeTab === 'feedback' && (
                      <div className="space-y-4">
                        <p className="text-sm leading-7 text-zinc-700 dark:text-zinc-300">{result.feedback_simple || result.feedback}</p>
                        <div className="grid gap-3 sm:grid-cols-3">
                          {result.breakdown?.map((item: any) => (
                            <div key={item.concept} className="rounded-xl border border-zinc-200 bg-zinc-50 p-3 dark:border-white/10 dark:bg-white/5">
                              <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">{item.concept}</p>
                              <p className="mt-1 text-xl font-semibold text-zinc-950 dark:text-white">{item.score}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {activeTab === 'improved' && (
                      <div className="rounded-xl border border-orange-500/15 bg-orange-500/5 p-4">
                        {isImproving ? (
                          <div className="flex items-center gap-3 text-sm font-semibold text-orange-600">
                            <RefreshCcw className="h-4 w-4 animate-spin" />
                            Refining your answer...
                          </div>
                        ) : (
                          <p className="whitespace-pre-wrap text-sm leading-7 text-zinc-700 dark:text-zinc-300">{result.improved_answer || 'No improved answer generated yet.'}</p>
                        )}
                      </div>
                    )}

                    {activeTab === 'gaps' && (
                      <div className="grid gap-3 sm:grid-cols-2">
                        {(result.missing_points?.length ? result.missing_points : ['No critical gaps detected.']).map((point: string, index: number) => (
                          <div key={`${point}-${index}`} className="flex gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-sm text-zinc-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300">
                            <SearchCheck className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" />
                            {point}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-zinc-200 p-4 dark:border-white/10">
            {inputMode === 'manual' ? (
              <div className="flex items-end gap-3 rounded-2xl border border-zinc-200 bg-white p-2 shadow-sm dark:border-white/10 dark:bg-zinc-900">
                <textarea
                  className="max-h-48 min-h-24 flex-1 resize-none bg-transparent px-3 py-3 text-sm text-zinc-900 outline-none placeholder:text-zinc-400 dark:text-white"
                  value={userAnswer}
                  onChange={(event) => setUserAnswer(event.target.value)}
                  placeholder="Write or paste the student's answer..."
                />
                <button onClick={handleEvaluate} disabled={!canSubmit} className="primary-action mb-1 flex h-11 w-11 items-center justify-center disabled:cursor-not-allowed disabled:opacity-40">
                  <Send className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <div
                onDragOver={(event) => { event.preventDefault(); setIsDragging(true); }}
                onDragLeave={(event) => { event.preventDefault(); setIsDragging(false); }}
                onDrop={(event) => { event.preventDefault(); setIsDragging(false); handleFileChange(event.dataTransfer.files?.[0]); }}
                className={`flex flex-col gap-4 rounded-2xl border border-dashed p-5 transition-colors sm:flex-row sm:items-center sm:justify-between ${isDragging ? 'border-orange-500 bg-orange-500/5' : 'border-zinc-300 bg-white/60 dark:border-white/10 dark:bg-zinc-900/60'}`}
              >
                <label className="flex cursor-pointer items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-zinc-900 text-white dark:bg-white dark:text-zinc-950">
                    {selectedFile ? <FileText className="h-5 w-5" /> : <Upload className="h-5 w-5" />}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-zinc-950 dark:text-white">{selectedFile ? selectedFile.name : 'Upload answer PDF'}</span>
                    <span className="text-xs text-zinc-500">Drag and drop or browse, max 10MB</span>
                  </span>
                  <input type="file" accept="application/pdf" className="hidden" onChange={(event) => handleFileChange(event.target.files?.[0])} />
                </label>
                <button onClick={handleEvaluate} disabled={!canSubmit} className="primary-action inline-flex items-center justify-center gap-2 px-5 py-3 text-sm disabled:cursor-not-allowed disabled:opacity-40">
                  Evaluate PDF
                  <Send className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
