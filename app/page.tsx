'use client';

import Link from 'next/link';
import NavBar from '@/app/components/NavBar';
import {
  ArrowUpRight,
  Bot,
  BrainCircuit,
  CheckCircle2,
  FileText,
  GraduationCap,
  Minus,
  PlusCircle,
  Route,
  SearchCheck,
  Sparkles,
  Star,
  UploadCloud,
} from 'lucide-react';

const services = [
  {
    number: '01',
    title: 'Concept-Based AI Scoring',
    desc: 'EvalMind reads subjective answers against semantic checkpoints, rewarding real understanding instead of keyword stuffing.',
  },
  {
    number: '02',
    title: 'PDF Answer Sheet Analysis',
    desc: 'Upload typed or scanned answer sheets and convert messy submissions into structured, marks-aware evaluation reports.',
  },
  {
    number: '03',
    title: 'Actionable Feedback Loops',
    desc: 'Students get precise improvement notes, missing concept flags, and cleaner ways to rebuild weak answers.',
  },
  {
    number: '04',
    title: 'Teacher-Ready Consistency',
    desc: 'Rubric-driven checks help educators grade faster while keeping feedback consistent across large batches of responses.',
  },
];

const work = [
  {
    label: 'PROJECT 01',
    category: 'STUDENT SELF-EVALUATION',
    title: 'Instant Answer Review',
    desc: 'A guided workflow for submitting subjective answers and receiving concept-level scoring in seconds.',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
  },
  {
    label: 'PROJECT 02',
    category: 'TEACHER ASSESSMENT FLOW',
    title: 'Rubric Intelligence',
    desc: 'Marks-aware feedback that highlights what the answer understood, missed, and should improve next.',
    images: [
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80',
    ],
  },
];

const partners = ['Universities', 'Coaching Labs', 'Teachers', 'Learners'];

export default function LandingPage() {

  return (
    <main className="relative z-[1] min-h-screen bg-transparent text-zinc-900 antialiased dark:text-zinc-100">
      <NavBar />

      <section id="platform" className="relative z-10 mx-auto grid min-h-[calc(100vh-5rem)] max-w-[1440px] items-center gap-x-8 gap-y-8 px-4 sm:px-6 pb-12 sm:pb-16 md:pb-20 pt-20 sm:pt-28 md:pt-32 lg:grid-cols-2 lg:gap-20">
        <div className="max-w-2xl subtle-reveal">
          <h1 className="mb-8 text-3xl sm:text-5xl font-medium leading-[0.95] tracking-tight text-zinc-950 text-balance transition-colors dark:text-white md:text-7xl lg:text-[5rem]">
            Fair academic <br />
            <span className="text-gradient">evaluation</span> <br />
            that improves answers.
          </h1>

          <p className="mb-10 max-w-lg text-base sm:text-lg md:text-xl font-light leading-relaxed text-zinc-700 text-balance transition-colors dark:text-zinc-300">
            EvalMind AI grades subjective responses with concept-based scoring, detailed feedback, and instant learning insights for students and educators.
          </p>

          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <Link href="/evaluate" className="group flex w-full items-center justify-between gap-3 rounded-full bg-zinc-900 py-2 pl-8 pr-2 text-lg font-medium text-white shadow-xl shadow-zinc-200 transition-all hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:shadow-zinc-900/50 dark:hover:bg-zinc-200 sm:w-auto sm:justify-start">
              Try Evaluation
              <span className="flex items-center justify-center rounded-full bg-white p-2 text-black transition-transform duration-300 group-hover:rotate-45 dark:bg-black dark:text-white">
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </Link>
            <p className="px-4 text-sm text-zinc-500 transition-colors dark:text-zinc-500">Built for marks-aware feedback.</p>
          </div>
        </div>

        <div className="relative h-[300px] sm:h-[420px] md:h-[520px] w-full overflow-hidden rounded-xl sm:rounded-2xl border border-zinc-200 bg-white/55 shadow-2xl backdrop-blur-md transition-all duration-300 dark:border-white/10 dark:bg-zinc-900/45 dark:shadow-black/50">
          <div className="absolute inset-0 flex flex-col items-center justify-center p-8 transition-opacity duration-700 ease-in-out opacity-100">
            <div className="absolute inset-0 z-0 opacity-[0.03] transition-opacity dark:opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)', backgroundSize: '20px 20px', color: 'inherit' }} />
            <div className="relative z-10 flex h-full w-full max-w-md flex-col justify-between py-8">
              <div className="flex justify-center gap-8 md:gap-12">
                {[
                  { icon: UploadCloud, label: 'PDF', className: 'from-purple-500 to-pink-500 shadow-purple-500/20' },
                  { icon: FileText, label: 'TXT', className: 'from-zinc-900 to-zinc-700 shadow-zinc-500/20 dark:from-white dark:to-zinc-300 dark:text-black' },
                  { icon: GraduationCap, label: 'CLS', className: 'from-blue-600 to-cyan-500 shadow-blue-500/20' },
                ].map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="flex animate-bounce flex-col items-center gap-2" style={{ animationDuration: `${3 + index * 0.25}s`, animationDelay: `${index * 0.1}s` }}>
                      <div className={`flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-tr text-white shadow-lg ${item.className}`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 dark:text-zinc-400">{item.label}</span>
                    </div>
                  );
                })}
              </div>

              <div className="relative my-4 w-full flex-1">
                <svg className="absolute inset-0 h-full w-full text-zinc-300 transition-colors dark:text-zinc-700" preserveAspectRatio="none">
                  <path d="M80,0 C80,50 220,50 220,100" fill="none" stroke="currentColor" strokeWidth="2" className="flow-line" style={{ animationDuration: '1.5s' }} />
                  <path d="M220,0 C220,50 220,50 220,100" fill="none" stroke="currentColor" strokeWidth="2" className="flow-line" style={{ animationDuration: '1.2s' }} />
                  <path d="M360,0 C360,50 220,50 220,100" fill="none" stroke="currentColor" strokeWidth="2" className="flow-line" style={{ animationDuration: '1.8s' }} />
                </svg>
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-orange-500 px-2 py-0.5 text-[10px] font-medium text-white shadow-lg shadow-orange-500/50">
                  RUBRIC
                </div>
              </div>

              <div className="relative flex h-40 w-full items-end justify-center gap-4">
                <div className="group relative h-40 w-64 transition-transform duration-500 hover:scale-105">
                  <div className="absolute left-1/2 top-4 h-36 w-56 -translate-x-1/2 overflow-hidden rounded-t-xl border-x border-t border-zinc-700 bg-zinc-800 shadow-xl">
                    <div className="absolute left-1/2 top-2 z-20 h-4 w-24 -translate-x-1/2 rounded-b-lg bg-zinc-900" />
                    <div className="flex h-full w-full flex-col gap-2 bg-zinc-900 p-4 pt-8 opacity-90">
                      <div className="relative flex h-24 w-full items-center justify-center rounded bg-zinc-800">
                        <div className="absolute h-8 w-8 animate-ping rounded-full bg-orange-500 opacity-20" />
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-orange-400 to-red-500 text-xs font-bold text-white">AI</div>
                      </div>
                      <div className="h-2 w-full animate-pulse rounded-full bg-zinc-800" />
                      <div className="delay-100 h-2 w-2/3 animate-pulse rounded-full bg-zinc-800" />
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-1/2 h-3 w-64 -translate-x-1/2 rounded-b-lg bg-zinc-300 shadow-2xl transition-colors dark:bg-zinc-700">
                    <div className="absolute left-1/2 top-0 h-1 w-8 -translate-x-1/2 rounded-b-sm bg-zinc-400/50" />
                  </div>
                </div>

                <div className="absolute bottom-0 right-4 h-32 w-16 overflow-hidden rounded-2xl border-[3px] border-zinc-700 bg-zinc-900 shadow-xl transition-transform delay-100 duration-500 hover:scale-105">
                  <div className="absolute left-1/2 top-2 z-20 h-1.5 w-5 -translate-x-1/2 rounded-full bg-black" />
                  <div className="flex h-full w-full flex-col gap-1.5 bg-zinc-800 p-2 pt-6">
                    <div className="flex aspect-square w-full items-center justify-center rounded-lg bg-zinc-700">
                      <CheckCircle2 className="h-5 w-5 text-orange-500" />
                    </div>
                    <div className="h-1 w-full rounded-full bg-zinc-700" />
                    <div className="h-1 w-full rounded-full bg-zinc-700" />
                    <div className="mt-auto flex h-6 w-full items-center justify-center rounded-lg bg-orange-600">
                      <span className="text-[10px] font-bold text-white">92</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      <section className="relative z-10 border-y border-zinc-200 bg-white/50 backdrop-blur-sm transition-colors dark:border-white/5 dark:bg-white/5">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-6 sm:gap-12 px-4 sm:px-6 py-8 sm:py-12 md:grid-cols-3 md:py-16">
          <div className="reveal-up">
            <h3 className="mb-2 text-4xl sm:text-6xl font-medium tracking-tighter text-zinc-900 transition-colors dark:text-white md:text-7xl">92%</h3>
            <div className="flex items-start gap-2 text-zinc-500 transition-colors dark:text-zinc-400">
              <Bot className="mt-1 h-5 w-5 text-orange-600" />
              <p className="max-w-[180px] text-sm font-medium leading-snug">Average scoring consistency across repeated rubric checks.</p>
            </div>
          </div>

          <div className="reveal-up delay-100 flex flex-col justify-center md:col-span-2">
            <div className="grid grid-cols-2 gap-8 text-zinc-900 opacity-60 grayscale transition-all duration-500 hover:grayscale-0 dark:text-white md:grid-cols-4">
              {partners.map((partner, index) => (
                <div key={partner} className="flex items-center gap-2 text-xl font-bold tracking-tighter">
                  <div className={`h-4 w-4 ${index === 2 ? 'rounded-full border-2 border-current bg-transparent' : 'rounded-sm bg-current'}`} />
                  {partner}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="relative z-10 bg-white py-16 sm:py-20 md:py-24 transition-colors dark:bg-zinc-950/80">
        <div className="mx-auto grid max-w-[1440px] gap-8 sm:gap-12 md:gap-16 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className="mb-6 text-2xl sm:text-3xl font-medium tracking-tight text-zinc-900 transition-colors dark:text-white md:text-4xl">
              EvalMind does not grade from templates. Every review <span className="text-zinc-400">starts with meaning and ends with improvement.</span>
            </h3>
            <p className="mb-8 text-base sm:text-lg text-zinc-500 transition-colors dark:text-zinc-400">
              Combine AI scoring, rubric logic, and feedback clarity into one focused academic evaluation workflow.
            </p>

            <div className="group relative aspect-square w-full overflow-hidden rounded-lg border border-zinc-100 bg-white p-8 shadow-2xl transition-colors dark:border-white/10 dark:bg-zinc-900">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/5 transition-colors dark:to-white/5" />
              <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded bg-zinc-100 transition-colors dark:bg-zinc-800">
                <img
                  src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1200&q=80"
                  alt="Student reviewing academic notes"
                  className="absolute inset-0 h-full w-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex items-center gap-3 rounded-full border border-white/20 bg-white/90 px-6 py-3 shadow-lg backdrop-blur transition-colors dark:bg-black/80">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
                    <span className="text-sm font-semibold tracking-tight text-zinc-900 transition-colors dark:text-white">Feedback clarity +230%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-7">
            {services.map((service, index) => (
              <details key={service.number} className={`group border-t border-zinc-200 transition-colors dark:border-white/10 ${index === services.length - 1 ? 'border-b' : ''}`} open={index === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between py-6 sm:py-8 transition-colors hover:text-orange-600 dark:hover:text-orange-400">
                  <div className="flex items-center gap-4 sm:gap-6">
                    <span className="font-mono text-xs text-zinc-400">({service.number})</span>
                    <span className="text-lg sm:text-2xl font-medium tracking-tight text-zinc-900 transition-colors group-hover:text-orange-600 dark:text-white dark:group-hover:text-orange-400">{service.title}</span>
                  </div>
                  <Minus className="hidden h-5 w-5 text-zinc-400 group-open:block" />
                  <PlusCircle className="block h-5 w-5 text-zinc-400 group-open:hidden" />
                </summary>
                <div className="pb-6 sm:pb-8 pl-10 sm:pl-14 pr-4 sm:pr-8">
                  <p className="mb-4 text-base sm:text-lg text-zinc-600 transition-colors dark:text-zinc-400">{service.desc}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 py-16 sm:py-20 md:py-24">
        <div className="mb-12 sm:mb-16 flex items-end justify-between">
          <h2 className="max-w-xs text-3xl sm:text-4xl md:text-5xl font-medium leading-none tracking-tight text-zinc-900 transition-colors dark:text-white">Selected<br />Workflows</h2>
          <div className="hidden text-right md:block">
            <p className="mb-1 text-sm font-medium text-zinc-400">PRODUCT ARCHIVE</p>
            <p className="text-3xl font-medium text-zinc-300 transition-colors dark:text-zinc-600">2025 - 2026</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-16 lg:gap-24">
          <div className="group cursor-pointer">
            <div className="mb-4 flex items-center justify-between border-b border-zinc-200 pb-2 text-xs font-medium text-zinc-500 transition-colors dark:border-white/10 dark:text-zinc-400">
              <span>{work[0].label}</span>
              <span>{work[0].category}</span>
            </div>
            <div className="relative mb-6 overflow-hidden rounded-lg">
              <img src={work[0].image} alt={work[0].title} className="aspect-[4/3] w-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-100" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className="rounded-full border border-white/20 bg-white/10 px-6 py-3 font-medium text-white backdrop-blur-md">Open Evaluation</div>
              </div>
            </div>
            <h3 className="mb-2 text-xl sm:text-2xl font-medium text-zinc-900 transition-colors group-hover:text-orange-600 dark:text-white dark:group-hover:text-orange-400">{work[0].title}</h3>
            <p className="text-base sm:text-lg text-zinc-500 transition-colors dark:text-zinc-400">{work[0].desc}</p>
          </div>

          <div className="group cursor-pointer md:mt-32">
            <div className="mb-4 flex items-center justify-between border-b border-zinc-200 pb-2 text-xs font-medium text-zinc-500 transition-colors dark:border-white/10 dark:text-zinc-400">
              <span>{work[1].label}</span>
              <span>{work[1].category}</span>
            </div>
            <div className="mb-6 grid grid-cols-2 gap-4">
              {work[1].images?.map((image) => (
                <div key={image} className="overflow-hidden rounded-lg">
                  <img src={image} alt={work[1].title} className="aspect-square w-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-100" />
                </div>
              ))}
            </div>
            <h3 className="mb-2 text-xl sm:text-2xl font-medium text-zinc-900 transition-colors group-hover:text-orange-600 dark:text-white dark:group-hover:text-orange-400">{work[1].title}</h3>
            <p className="text-base sm:text-lg text-zinc-500 transition-colors dark:text-zinc-400">{work[1].desc}</p>
          </div>
        </div>
      </section>

      <section id="stories" className="relative z-10 border-t border-zinc-200 bg-zinc-50 py-16 sm:py-20 md:py-24 transition-colors dark:border-white/5 dark:bg-white/5">
        <div className="mx-auto grid max-w-[1440px] gap-4 sm:gap-6 md:gap-8 px-4 sm:px-6 lg:grid-cols-3">
          <div className="group relative h-[300px] sm:h-[400px] md:h-[500px] overflow-hidden rounded-lg sm:rounded-xl shadow-lg">
            <img src="https://images.unsplash.com/photo-1491841550275-ad7854e35ca6?auto=format&fit=crop&w=1200&q=80" alt="Student success story" className="absolute inset-0 h-full w-full object-cover grayscale transition-transform duration-700 group-hover:scale-105 group-hover:grayscale-0" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-10 shadow-lg transition-colors dark:border-white/10 dark:bg-zinc-900 dark:shadow-none">
            <div>
              <div className="mb-6 flex items-center gap-3">
                <div className="flex -space-x-3">
                  {[1, 2, 3].map((img) => (
                    <img key={img} className="h-10 w-10 rounded-full border-2 border-white dark:border-zinc-800" src={`https://i.pravatar.cc/100?img=${img}`} alt="" />
                  ))}
                </div>
                <span className="text-sm font-medium text-zinc-500 transition-colors dark:text-zinc-400">Trusted by active learners</span>
              </div>

              <div className="mb-4 flex gap-1 text-orange-500">
                {[1, 2, 3, 4, 5].map((rating) => (
                  <Star key={rating} className="h-4 w-4 fill-current" />
                ))}
              </div>

              <p className="text-base sm:text-lg leading-relaxed text-zinc-600 transition-colors dark:text-zinc-300">
                "EvalMind showed exactly where my answer lost marks. The feedback was specific enough that I could rewrite the same response and understand the concept better."
              </p>
            </div>

            <div className="mt-8 flex items-center gap-4 border-t border-zinc-100 pt-8 transition-colors dark:border-white/10">
              <img src="https://i.pravatar.cc/100?img=5" className="h-12 w-12 rounded-full" alt="" />
              <div>
                <p className="font-medium text-zinc-900 transition-colors dark:text-white">Sarah Johnson</p>
                <p className="text-sm text-zinc-500 transition-colors dark:text-zinc-400">University Student</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center rounded-lg sm:rounded-xl border border-transparent bg-zinc-100 p-6 sm:p-8 md:p-10 shadow-inner transition-colors dark:border-white/5 dark:bg-zinc-800/50">
            <h3 className="mb-2 text-2xl sm:text-3xl font-medium text-zinc-900 transition-colors dark:text-white">Learning Outcomes</h3>
            <p className="mb-8 sm:mb-12 text-sm sm:text-base text-zinc-500 transition-colors dark:text-zinc-400">Real gains from clearer evaluation.</p>

            <div className="grid grid-cols-2 gap-6 sm:gap-8">
              <div>
                <p className="mb-1 text-3xl sm:text-4xl font-medium tracking-tight text-zinc-900 transition-colors dark:text-white">3x</p>
                <p className="text-[10px] sm:text-xs font-medium uppercase tracking-wider text-zinc-500 transition-colors dark:text-zinc-400">Faster Review</p>
              </div>
              <div>
                <p className="mb-1 text-4xl font-medium tracking-tight text-zinc-900 transition-colors dark:text-white">24/7</p>
                <p className="text-xs font-medium uppercase tracking-wider text-zinc-500 transition-colors dark:text-zinc-400">AI Feedback</p>
              </div>
            </div>

            <div className="mt-auto pt-10">
              <p className="text-xs text-zinc-400">Case Study: Subjective answer improvement</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/10 bg-zinc-900 py-12 sm:py-16 md:py-20 text-white transition-colors dark:bg-black">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
          <div className="mb-20 grid gap-12 border-b border-white/10 pb-20 md:grid-cols-4">
            <div className="col-span-2">
              <h2 className="mb-8 text-5xl font-medium tracking-tight md:text-7xl">Start improving<br />your answers.</h2>
              <Link href="/signup" className="inline-flex rounded-full bg-white px-8 py-4 text-lg font-medium text-black shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-colors hover:bg-orange-500 hover:text-white hover:shadow-[0_0_30px_rgba(249,115,22,0.5)]">
                Get Started Free
              </Link>
            </div>
            <div className="md:col-start-4">
              <div className="grid grid-cols-2 gap-8 text-sm text-zinc-400">
                <ul className="space-y-4">
                  <li><a href="#platform" className="transition-colors hover:text-white">Home</a></li>
                  <li><a href="#features" className="transition-colors hover:text-white">Features</a></li>
                  <li><Link href="/evaluate" className="transition-colors hover:text-white">Evaluate</Link></li>
                  <li><Link href="/profile" className="transition-colors hover:text-white">Profile</Link></li>
                </ul>
                <ul className="space-y-4">
                  <li><Link href="/login" className="transition-colors hover:text-white">Login</Link></li>
                  <li><Link href="/signup" className="transition-colors hover:text-white">Signup</Link></li>
                  <li><Link href="/privacy" className="transition-colors hover:text-white">Privacy</Link></li>
                  <li><Link href="/terms" className="transition-colors hover:text-white">Terms</Link></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-center justify-between text-xs text-zinc-500 md:flex-row">
            <p>&copy; {new Date().getFullYear()} EvalMind AI. All rights reserved.</p>
            <div className="mt-4 flex gap-6 md:mt-0">
              <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-white">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
