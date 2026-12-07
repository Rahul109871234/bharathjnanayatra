import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ShieldCheck, BookOpen, Layers } from 'lucide-react';

const pillars = [
  { label: 'Curriculum', value: '6 IKS Realms' },
  { label: 'Audience', value: 'Ages 8–16 & Schools' },
  { label: 'Privacy', value: 'DPDP Act 2023 Safe' },
];

export default function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-indigo-deep border-b border-white/10">
      {/* Subtle architectural grid & warm radial glow */}
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, #F4A261 1px, transparent 1px), linear-gradient(to bottom, #F4A261 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,107,53,0.18),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(45,106,79,0.22),transparent_55%)] pointer-events-none" />

      <div className="relative z-10 w-full max-w-screen-2xl mx-auto px-4 lg:px-8 xl:px-10 2xl:px-16 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Editorial Copy */}
          <div className="lg:col-span-7 text-center lg:text-left animate-reveal-up">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/15 mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-[11px] font-bold text-gold uppercase tracking-widest">
                NEP 2020 Aligned · Indian Knowledge Systems
              </span>
            </div>

            <h1 className="text-hero-xl text-white tracking-tight mb-6">
              Ancient Indian Wisdom,{' '}
              <span className="gradient-text-saffron">Structured for Young Minds</span>
            </h1>

            <p className="text-base sm:text-lg text-white/75 font-normal mb-9 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Bharath JnanaYatra transforms Ayurveda, Yoga, Astronomy, Ecology, and Panchatantra into story-driven learning realms that build emotional resilience, clarity, and real-world life skills.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-10">
              <Link
                href="/waitlist"
                className="inline-flex items-center gap-2.5 bg-saffron-gradient text-white font-bold px-7 py-3.5 rounded-xl hover:opacity-95 hover:-translate-y-0.5 active:scale-95 transition-all duration-150 shadow-warm-lg text-sm sm:text-base"
              >
                Join Early Access
                <ArrowRight size={17} />
              </Link>
              <Link
                href="/worlds"
                className="inline-flex items-center gap-2.5 bg-white/[0.07] border border-white/20 text-white font-semibold px-7 py-3.5 rounded-xl hover:bg-white/[0.14] hover:-translate-y-0.5 active:scale-95 transition-all duration-150 text-sm sm:text-base"
              >
                Explore 6 Worlds
              </Link>
            </div>

            {/* Clean Trust Strip */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs text-white/65 font-medium pt-4 border-t border-white/10">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-emerald-400" />
                Zero Ads · Zero Tracking
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BookOpen size={14} className="text-gold" />
                Evidence-Informed Pedagogy
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Layers size={14} className="text-primary" />
                Built for Homes &amp; Schools
              </span>
            </div>
          </div>

          {/* Right: Clean Official Emblem Showcase Card */}
          <div className="lg:col-span-5 animate-reveal-up" style={{ animationDelay: '120ms' }}>
            <div className="rounded-3xl bg-white/[0.04] border border-white/15 backdrop-blur-md p-6 sm:p-8 shadow-warm-lg">
              <div className="relative w-full aspect-square max-w-[300px] mx-auto mb-6">
                <div className="absolute inset-4 rounded-full bg-saffron-gradient blur-3xl opacity-20" />
                <Image
                  src="/assets/images/BJY_Logo-1788517325077.png"
                  alt="Bharath JnanaYatra — An Adventure into Indian Knowledge Systems"
                  fill
                  className="object-contain drop-shadow-2xl"
                  priority
                />
              </div>

              <div className="grid grid-cols-3 gap-3 pt-5 border-t border-white/10">
                {pillars.map((p) => (
                  <div key={p.label} className="text-center">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-white/50 mb-0.5">
                      {p.label}
                    </div>
                    <div className="text-xs font-bold text-white">{p.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
