'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  Leaf,
  Wind,
  BookOpen,
  Orbit,
  Trees,
  Palette,
  CheckCircle2,
  ArrowRight,
  Compass,
} from 'lucide-react';

interface WorldSlide {
  id: string;
  index: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  name: string;
  sanskrit: string;
  biome: string;
  domain: string;
  ageRange: string;
  themeBg: string;
  accentText: string;
  pillBg: string;
  description: string;
  outcomes: string[];
}

const slides: WorldSlide[] = [
  {
    id: 'world-astronomy',
    index: '01 / 06',
    icon: Orbit,
    name: 'Observatory of Aryabhata',
    sanskrit: 'आर्यभट वेधशाला',
    biome: 'High-Altitude Starry Sky',
    domain: 'Astronomy & Mathematics',
    ageRange: 'Ages 10–16',
    themeBg:
      'bg-[radial-gradient(ellipse_at_top_right,rgba(244,162,97,0.22),transparent_55%),linear-gradient(135deg,#182B36_0%,#264653_55%,#1E3A4C_100%)]',
    accentText: 'text-[#F4A261]',
    pillBg: 'bg-[#F4A261]/15 border-[#F4A261]/40 text-[#F4A261]',
    description:
      'Gaze up at crystal-clear mountain night skies to map Nakshatras, explore classical astronomy, and solve Aryabhata-inspired logic puzzles.',
    outcomes: [
      'Origins of Zero & decimal place-value thinking',
      'Constellation, eclipse & planetary observation',
      'Spatial geometry and logical problem-solving',
    ],
  },
  {
    id: 'world-ayurveda',
    index: '02 / 06',
    icon: Leaf,
    name: 'Forest of Ayurveda',
    sanskrit: 'आयुर्वेद वन',
    biome: 'Tropical Herb Forest',
    domain: 'Health, Routines & Nutrition',
    ageRange: 'Ages 8–14',
    themeBg:
      'bg-[radial-gradient(ellipse_at_top_right,rgba(244,162,97,0.18),transparent_55%),linear-gradient(135deg,#1B4332_0%,#2D6A4F_60%,#264653_100%)]',
    accentText: 'text-emerald-300',
    pillBg: 'bg-emerald-400/15 border-emerald-300/35 text-emerald-200',
    description:
      'Explore lush medicinal herb gardens, build healthy daily Dinacharya routines, and understand natural mind-body balance.',
    outcomes: [
      'Recognize everyday healing plants like Tulsi & Haldi',
      'Build mindful sleep, meal, and seasonal routines',
      'Understand mind-body balance (Tridosha)',
    ],
  },
  {
    id: 'world-yoga',
    index: '03 / 06',
    icon: Wind,
    name: 'Valley of Yoga',
    sanskrit: 'योग घाटी',
    biome: 'Serene River Valley',
    domain: 'Mindfulness & Emotional Regulation',
    ageRange: 'Ages 8–16',
    themeBg:
      'bg-[radial-gradient(ellipse_at_top_right,rgba(255,107,53,0.18),transparent_55%),linear-gradient(135deg,#264653_0%,#2A5C6A_55%,#2D6A4F_100%)]',
    accentText: 'text-[#F4A261]',
    pillBg: 'bg-white/10 border-white/25 text-[#FEFAE0]',
    description:
      'Practice mountain-inspired guided breathing, calm exam anxiety, and cultivate emotional resilience through mindful reflection.',
    outcomes: [
      'Pranayama techniques for focus & calm',
      'Emotional awareness and stress self-regulation',
      'Mindful posture and breath coordination',
    ],
  },
  {
    id: 'world-stories',
    index: '04 / 06',
    icon: BookOpen,
    name: 'Kingdom of Stories',
    sanskrit: 'कथा राज्य',
    biome: 'Heritage Story Courtyard',
    domain: 'Panchatantra & Values',
    ageRange: 'Ages 8–13',
    themeBg:
      'bg-[radial-gradient(ellipse_at_top_right,rgba(255,107,53,0.28),transparent_55%),linear-gradient(135deg,#2B1E1A_0%,#432818_55%,#264653_100%)]',
    accentText: 'text-[#FF6B35]',
    pillBg: 'bg-[#FF6B35]/20 border-[#FF6B35]/40 text-[#FEFAE0]',
    description:
      'Step into timeless Panchatantra and courtyard fables where ethical choices shape outcomes and build lasting character.',
    outcomes: [
      'Critical thinking and ethical decision-making',
      'Empathy, honesty, and collaborative leadership',
      'Appreciation of oral storytelling heritage',
    ],
  },
  {
    id: 'world-ecology',
    index: '05 / 06',
    icon: Trees,
    name: 'Garden of Ecology',
    sanskrit: 'पारिस्थितिकी उद्यान',
    biome: 'Ancient Sacred Grove',
    domain: 'Nature & Environment',
    ageRange: 'Ages 8–15',
    themeBg:
      'bg-[radial-gradient(ellipse_at_top_right,rgba(64,145,108,0.25),transparent_55%),linear-gradient(135deg,#14362B_0%,#2D6A4F_60%,#1D4E4F_100%)]',
    accentText: 'text-emerald-300',
    pillBg: 'bg-emerald-400/15 border-emerald-300/35 text-emerald-200',
    description:
      'Discover ancient sacred groves, native biodiversity, and sustainable living through the five elements (Pancha Bhuta).',
    outcomes: [
      'Native species and ecosystem stewardship',
      'Traditional water and forest conservation',
      'Deep respect for natural interdependence',
    ],
  },
  {
    id: 'world-arts',
    index: '06 / 06',
    icon: Palette,
    name: 'Temple of Arts',
    sanskrit: 'कला मंदिर',
    biome: 'Classical Stone Courtyard',
    domain: 'Music, Dance & Philosophy',
    ageRange: 'Ages 9–16',
    themeBg:
      'bg-[radial-gradient(ellipse_at_top_right,rgba(244,162,97,0.25),transparent_55%),linear-gradient(135deg,#264653_0%,#3D2C2E_55%,#6B3423_100%)]',
    accentText: 'text-[#F4A261]',
    pillBg: 'bg-[#F4A261]/20 border-[#F4A261]/40 text-[#FEFAE0]',
    description:
      'Experience the mathematical rhythm of classical ragas, expressive mudras, and sculpted musical stone heritage.',
    outcomes: [
      'Rhythm, pattern recognition, and creative expression',
      'Literacy in classical music and dance',
      'Reflective and philosophical curiosity',
    ],
  },
];

export default function WorldsPreview() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const current = slides[activeIdx];
  const Icon = current.icon;

  const prev = useCallback(
    () => setActiveIdx((i) => (i === 0 ? slides.length - 1 : i - 1)),
    []
  );
  const next = useCallback(
    () => setActiveIdx((i) => (i === slides.length - 1 ? 0 : i + 1)),
    []
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [prev, next]);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [paused, next]);

  return (
    <section
      id="worlds"
      className="w-full bg-background"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className={`relative w-full min-h-[76vh] flex flex-col justify-between transition-all duration-500 ${current.themeBg} text-white overflow-hidden`}
      >
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, #FEFAE0 1px, transparent 1px), linear-gradient(to bottom, #FEFAE0 1px, transparent 1px)',
            backgroundSize: '72px 72px',
          }}
        />

        <div className="relative z-10 max-w-screen-2xl w-full mx-auto px-4 lg:px-8 xl:px-10 2xl:px-16 pt-12 pb-10 flex-1 flex flex-col justify-between gap-10">
          {/* Slide Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
            <span className="text-xs font-extrabold tracking-widest uppercase text-white/60 font-tabular">
              {current.index}
            </span>
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${current.pillBg}`}>
              <Compass size={12} />
              {current.biome}
            </span>
          </div>

          {/* Slide Main Content */}
          <div
            key={current.id}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center my-auto animate-fade-in-scale"
          >
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center">
                  <Icon size={24} className={current.accentText} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-white/60">
                    {current.domain} · {current.ageRange}
                  </p>
                  <p className={`text-sm italic font-medium ${current.accentText}`}>{current.sanskrit}</p>
                </div>
              </div>

              <h1 className="text-hero-xl text-white tracking-tight">{current.name}</h1>

              <p className="text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed">
                {current.description}
              </p>

              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/waitlist"
                  className="inline-flex items-center gap-2 bg-saffron-gradient text-white font-bold px-7 py-3.5 rounded-xl hover:opacity-95 active:scale-95 transition-all shadow-warm-lg text-sm"
                >
                  Request Early Access
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            {/* Learning Outcomes Panel */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-black/25 backdrop-blur-md border border-white/15 p-6 sm:p-8 space-y-4">
                <div className="text-xs font-bold uppercase tracking-widest text-[#F4A261]">
                  Learning Outcomes
                </div>
                <div className="space-y-3">
                  {current.outcomes.map((outcome) => (
                    <div
                      key={outcome}
                      className="flex items-start gap-3 p-3.5 rounded-xl bg-white/[0.06] border border-white/10 text-sm text-white/90 leading-snug"
                    >
                      <CheckCircle2 size={16} className="text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span>{outcome}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Single Unified Bottom Slide Selector Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 pt-4 border-t border-white/10">
            {slides.map((s, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`text-left px-3.5 py-2.5 rounded-xl border transition-all ${
                    active
                      ? 'bg-white text-[#264653] border-white shadow-warm'
                      : 'bg-white/[0.05] text-white/75 border-white/10 hover:bg-white/[0.12]'
                  }`}
                >
                  <div className={`text-[10px] font-bold uppercase tracking-wider ${active ? 'text-[#FF6B35]' : 'text-white/50'}`}>
                    {s.index.split('/')[0].trim()}
                  </div>
                  <div className="text-xs font-extrabold truncate">{s.name}</div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
