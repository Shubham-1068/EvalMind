'use client';

import Link from 'next/link';
import NavBar from '@/app/components/NavBar';
import Footer from '@/app/components/Footer';
import {
  Heart,
  Zap,
  Users,
  Award,
  ArrowUpRight,
  BookOpen,
  Lightbulb,
} from 'lucide-react';

const values = [
  {
    icon: Heart,
    title: 'Student-First Design',
    desc: 'Every feature is built with the learner experience at its core.',
  },
  {
    icon: Zap,
    title: 'Speed & Efficiency',
    desc: 'Get instant feedback without waiting hours for manual grading.',
  },
  {
    icon: Users,
    title: 'Educator Focused',
    desc: 'Tools that actually save time and improve teaching effectiveness.',
  },
  {
    icon: Award,
    title: 'Academic Integrity',
    desc: 'Rigorous, concept-based evaluation that maintains high standards.',
  },
];

const timeline = [
  {
    year: '2024',
    title: 'EvalMind AI Launched',
    desc: 'Started with a vision to make fair evaluation accessible to every student and educator in India.',
  },
  {
    year: '2024',
    title: 'Beta with 500+ Users',
    desc: 'Expanded to coaching labs, schools, and independent learners across India.',
  },
  {
    year: '2025',
    title: 'Multi-Language Support',
    desc: 'Building support for regional Indian languages and localized rubrics.',
  },
  {
    year: '2025+',
    title: 'Global Expansion',
    desc: 'Bringing concept-based evaluation to students worldwide.',
  },
];

export default function AboutPage() {
  return (
    <main className="relative z-[1] min-h-screen bg-transparent text-zinc-900 antialiased dark:text-zinc-100">
      <NavBar />

      {/* Hero Section */}
      <section className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 py-16 sm:py-24 md:py-32">
        <div className="text-center">
          <p className="mb-4 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-orange-500">About EvalMind</p>
          <h1 className="mb-6 text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-zinc-950 text-balance lg:text-6xl dark:text-white">
            Fair Evaluation. <br />
            <span className="text-gradient">Real Learning.</span>
          </h1>
          <p className="mx-auto max-w-2xl text-base sm:text-lg md:text-xl text-zinc-600 dark:text-zinc-400">
            We're on a mission to transform how subjective answers are evaluated using AI that understands concepts, not just keywords.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 py-12 sm:py-16 md:py-20">
        <div className="rounded-lg sm:rounded-xl border border-zinc-200 bg-gradient-to-br from-white/50 to-white/30 p-6 sm:p-8 md:p-12 dark:border-white/10 dark:from-white/5 dark:to-transparent">
          <h2 className="mb-4 text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white">
            Our Mission
          </h2>
          <p className="max-w-3xl text-base sm:text-lg text-zinc-600 dark:text-zinc-400">
            India's education system evaluates millions of subjective answers every year. Too often, grading is inconsistent, slow, and doesn't provide the detailed feedback students need to improve. EvalMind AI changes this by using semantic intelligence to score answers fairly, instantly, and in depth—helping students learn better and teachers teach smarter.
          </p>
        </div>
      </section>

      {/* Values Section */}
      <section className="relative z-10 mx-auto max-w-[1440px] px-6 py-20">
        <h2 className="mb-12 text-center text-4xl font-medium tracking-tight text-zinc-950 dark:text-white">
          Our Values
        </h2>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <div
                key={index}
                className="rounded-xl border border-zinc-200 bg-white/50 p-8 transition-all duration-300 hover:border-orange-500/50 hover:bg-white/80 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
              >
                <div className="mb-4 inline-flex rounded-lg bg-orange-100 p-3 dark:bg-orange-950">
                  <Icon className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-zinc-950 dark:text-white">
                  {value.title}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">{value.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Timeline Section */}
      <section className="relative z-10 mx-auto max-w-[1440px] px-6 py-20">
        <h2 className="mb-12 text-center text-4xl font-medium tracking-tight text-zinc-950 dark:text-white">
          Our Journey
        </h2>
        <div className="space-y-8">
          {timeline.map((item, index) => (
            <div key={index} className="grid gap-4 md:grid-cols-[200px_1fr]">
              <div className="text-3xl font-bold text-orange-500">{item.year}</div>
              <div className="rounded-xl border border-zinc-200 bg-white/50 p-6 dark:border-white/10 dark:bg-white/5">
                <h3 className="mb-2 text-lg font-semibold text-zinc-950 dark:text-white">
                  {item.title}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section className="relative z-10 mx-auto max-w-[1440px] px-6 py-20">
        <h2 className="mb-12 text-center text-4xl font-medium tracking-tight text-zinc-950 dark:text-white">
          Why We're Different
        </h2>
        <div className="grid gap-8 md:grid-cols-3">
          {[
            {
              icon: Lightbulb,
              title: 'Concept-Aware AI',
              desc: 'Our AI understands semantic meaning, not just keywords or patterns. It evaluates true understanding.',
            },
            {
              icon: BookOpen,
              title: 'Made for India',
              desc: 'Built specifically for Indian curricula, exam patterns, and education standards.',
            },
            {
              icon: Award,
              title: 'Educator-Validated',
              desc: 'Every rubric and feedback model is validated by experienced educators and subject experts.',
            },
          ].map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="rounded-xl border border-zinc-200 bg-gradient-to-br from-white/50 to-white/30 p-8 dark:border-white/10 dark:from-white/5 dark:to-transparent"
              >
                <div className="mb-4 inline-flex rounded-lg bg-orange-100 p-3 dark:bg-orange-950">
                  <Icon className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-zinc-950 dark:text-white">
                  {item.title}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 mx-auto max-w-[1440px] px-6 py-20">
        <div className="rounded-2xl border border-zinc-200 bg-gradient-to-r from-orange-50 to-red-50 p-12 text-center dark:border-white/10 dark:from-orange-950/20 dark:to-red-950/20">
          <h2 className="mb-4 text-3xl font-semibold text-zinc-950 dark:text-white">
            Join Us in Transforming Education
          </h2>
          <p className="mb-8 text-zinc-600 dark:text-zinc-400">
            Be part of the movement towards fairer, faster, and smarter evaluation.
          </p>
          <Link
            href="/evaluate"
            className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-8 py-3 font-medium text-white transition-all hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            Start Evaluating Now
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
