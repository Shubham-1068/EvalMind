'use client';

import Link from 'next/link';
import NavBar from '@/app/components/NavBar';
import {
  Sparkles,
  CheckCircle2,
  Zap,
  BookOpen,
  BarChart3,
  Shield,
  ArrowUpRight,
} from 'lucide-react';

const features = [
  {
    icon: Sparkles,
    title: 'Concept-Based AI Scoring',
    desc: 'EvalMind evaluates answers against semantic checkpoints and learning outcomes, not just keywords. Students get rewarded for true understanding.',
  },
  {
    icon: BookOpen,
    title: 'Multi-Format Answer Support',
    desc: 'Accept typed responses, PDF answer sheets, scanned documents, and handwritten text. Our AI handles all input formats intelligently.',
  },
  {
    icon: CheckCircle2,
    title: 'Detailed Feedback',
    desc: 'Get concept-level feedback highlighting strengths, gaps, and specific areas for improvement with actionable suggestions.',
  },
  {
    icon: BarChart3,
    title: 'Analytics & Insights',
    desc: 'Track learning progress with detailed analytics showing concept mastery, common misconceptions, and performance trends.',
  },
  {
    icon: Zap,
    title: 'Instant Evaluation',
    desc: 'Get evaluation results in seconds, not hours. Perfect for quick self-checks and fast feedback loops.',
  },
  {
    icon: Shield,
    title: 'Privacy & Security',
    desc: 'Your data is encrypted and secure. All evaluations are stored locally on your browser with optional cloud sync.',
  },
];

const benefits = [
  {
    title: 'For Students',
    items: [
      'Understand what you know and what you don\'t',
      'Get specific improvement suggestions',
      'Practice with instant feedback',
      'Track learning progress over time',
    ],
  },
  {
    title: 'For Educators',
    items: [
      'Grade faster with AI assistance',
      'Maintain consistency across evaluations',
      'Identify student misconceptions quickly',
      'Generate detailed reports for parents',
    ],
  },
  {
    title: 'For Institutions',
    items: [
      'Reduce evaluation workload',
      'Maintain academic standards',
      'Generate comprehensive analytics',
      'Scale assessments effortlessly',
    ],
  },
];

export default function FeaturesPage() {
  return (
    <main className="relative z-[1] min-h-screen bg-transparent text-zinc-900 antialiased dark:text-zinc-100">
      <NavBar />

      {/* Hero Section */}
      <section className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 py-16 sm:py-24 md:py-32">
        <div className="text-center">
          <h1 className="mb-6 text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-zinc-950 text-balance lg:text-6xl dark:text-white">
            Powerful Features for <br />
            <span className="text-gradient">Smart Evaluation</span>
          </h1>
          <p className="mx-auto max-w-2xl text-base sm:text-lg md:text-xl text-zinc-600 dark:text-zinc-400">
            Discover how EvalMind transforms subjective grading with AI-powered insights and actionable feedback.
          </p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 py-12 sm:py-16 md:py-20">
        <div className="grid gap-4 sm:gap-6 md:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group rounded-lg sm:rounded-2xl border border-zinc-200 bg-white/50 p-4 sm:p-6 md:p-8 transition-all duration-300 hover:border-orange-500/50 hover:bg-white/80 hover:shadow-lg dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
              >
                <div className="mb-4 inline-flex rounded-lg bg-orange-100 p-2 sm:p-3 transition-colors dark:bg-orange-950">
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6 text-orange-600 dark:text-orange-400" />
                </div>
                <h3 className="mb-2 text-base sm:text-lg font-semibold text-zinc-950 dark:text-white">
                  {feature.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">{feature.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 py-12 sm:py-16 md:py-20">
        <h2 className="mb-8 sm:mb-12 text-center text-3xl sm:text-4xl font-medium tracking-tight text-zinc-950 dark:text-white">
          Who Benefits?
        </h2>
        <div className="grid gap-4 sm:gap-6 md:gap-8 grid-cols-1 md:grid-cols-3">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="rounded-lg sm:rounded-2xl border border-zinc-200 bg-gradient-to-br from-white/50 to-white/30 p-4 sm:p-6 md:p-8 dark:border-white/10 dark:from-white/5 dark:to-transparent"
            >
              <h3 className="mb-6 text-lg sm:text-2xl font-semibold text-zinc-950 dark:text-white">
                {benefit.title}
              </h3>
              <ul className="space-y-3 sm:space-y-4">
                {benefit.items.map((item, i) => (
                  <li key={i} className="flex gap-3 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                    <CheckCircle2 className="h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0 text-orange-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 py-12 sm:py-16 md:py-20">
        <div className="rounded-2xl sm:rounded-3xl border border-zinc-200 bg-gradient-to-r from-orange-50 to-red-50 p-6 sm:p-8 md:p-12 text-center dark:border-white/10 dark:from-orange-950/20 dark:to-red-950/20">
          <h2 className="mb-4 text-2xl sm:text-3xl font-semibold text-zinc-950 dark:text-white">
            Ready to Transform Your Evaluation?
          </h2>
          <p className="mb-8 text-zinc-600 dark:text-zinc-400">
            Start evaluating answers with AI-powered feedback today.
          </p>
          <Link
            href="/evaluate"
            className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-8 py-3 font-medium text-white transition-all hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            Try Evaluation Now
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
