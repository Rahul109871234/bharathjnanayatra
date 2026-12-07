'use client';

import React, { useEffect, useRef, useState } from 'react';
import { BookOpen, Building2, Compass, HeartHandshake } from 'lucide-react';

interface StatDef {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  target: number;
  prefix?: string;
  suffix: string;
  decimals?: number;
  label: string;
  accent: string;
}

const stats: StatDef[] = [
  { icon: BookOpen, target: 12, suffix: '%', label: 'Teacher training programs cover IKS', accent: 'text-primary' },
  { icon: Building2, target: 5, prefix: '<', suffix: '%', label: 'Of school curricula reflect it', accent: 'text-gold' },
  { icon: Compass, target: 68, suffix: '%', label: 'Of students still want to learn it', accent: 'text-emerald-400' },
  { icon: HeartHandshake, target: 44.5, decimals: 1, suffix: '%', label: 'Parents see weak emotional management', accent: 'text-lotus' },
];

export default function StatsBar() {
  const sectionRef = useRef<HTMLElement>(null);
  const [started, setStarted] = useState(false);
  const [counts, setCounts] = useState<number[]>(stats.map(() => 0));

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    const duration = 850;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setCounts(stats.map((s) => s.target * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started]);

  return (
    <section ref={sectionRef} className="w-full bg-indigo-deep py-10 px-4 lg:px-8 xl:px-10 2xl:px-16 border-b border-white/10">
      <div className="max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10 rounded-2xl border border-white/10 bg-white/[0.03]">
          {stats.map((s, idx) => {
            const Icon = s.icon;
            const val = s.decimals
              ? counts[idx].toFixed(s.decimals)
              : Math.round(counts[idx]).toString();
            return (
              <div key={`stat-${s.label}`} className="p-6 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-3xl sm:text-4xl font-extrabold text-white font-tabular tracking-tight">
                    {s.prefix ?? ''}
                    {val}
                    {s.suffix}
                  </span>
                  <Icon size={20} className={s.accent} />
                </div>
                <p className="text-xs sm:text-sm text-white/65 font-medium leading-snug">{s.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
