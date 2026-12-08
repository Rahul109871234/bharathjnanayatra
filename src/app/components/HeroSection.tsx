import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

const pillars = [
  { label: 'Realms', value: '6 IKS Worlds' },
  { label: 'Ages', value: '8–16 Years' },
  { label: 'Safety', value: 'Ad-Free · DPDP' },
];

export default function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-indigo-deep border-b border-white/10">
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
          {/* Left */}
          <div className="lg:col-span-7 text-center lg:text-left animate-reveal-up">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/15 mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-[11px] font-bold text-gold uppercase tracking-widest">
                NEP 2020 Aligned · IKS
              </span>
            </div>

            <h1 className="text-hero-xl text-white tracking-tight mb-5">
              Ancient Indian Wisdom,{' '}
              <span className="gradient-text-saffron">Structured for Young Minds</span>
            </h1>

            <p className="text-base sm:text-lg text-white/75 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Story-driven learning across Ayurveda, Yoga, Astronomy, Ecology, and Panchatantra.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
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
          </div>

          {/* Right: Editorial Heritage Artwork */}
          <div className="lg:col-span-5 animate-reveal-up" style={{ animationDelay: '120ms' }}>
            <div className="rounded-3xl bg-white/[0.04] border border-white/15 backdrop-blur-md p-4 sm:p-5 shadow-warm-lg">
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden border border-[#F4A261]/25 mb-5">
                <Image
                  src="/assets/images/hero-yatra.jpg"
                  alt="Bharath JnanaYatra — Indian Knowledge Systems heritage illustration"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 480px"
                />
              </div>

              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/10">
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
