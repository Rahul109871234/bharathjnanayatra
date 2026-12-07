import React from 'react';
import Link from 'next/link';
import { Sparkles, Zap, ArrowRight } from 'lucide-react';

export default function WorldsHubHeader() {
  return (
    <div className="relative rounded-3xl overflow-hidden bg-indigo-gradient p-8 sm:p-10 shadow-warm-lg border border-white/10">
      {/* Radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,107,53,0.22),transparent_55%)] pointer-events-none" />

      {/* Decorative rotating mandala */}
      <div className="absolute -right-8 -top-8 opacity-15 w-56 h-56 pointer-events-none">
        <svg viewBox="0 0 200 200" className="w-full h-full text-gold animate-mandala-slow">
          <circle cx="100" cy="100" r="90" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="100" cy="100" r="65" fill="none" stroke="currentColor" strokeWidth="0.7" />
          <circle cx="100" cy="100" r="40" fill="none" stroke="currentColor" strokeWidth="0.5" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
            <line
              key={`hub-mandala-${i}`}
              x1="100"
              y1="10"
              x2="100"
              y2="190"
              stroke="currentColor"
              strokeWidth="0.5"
              transform={`rotate(${angle} 100 100)`}
            />
          ))}
        </svg>
      </div>

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div>
          <span className="inline-flex items-center gap-1.5 bg-primary/20 border border-primary/40 text-gold text-xs font-bold uppercase tracking-widest px-3.5 py-1 rounded-full mb-3">
            <Sparkles size={12} className="text-primary" />
            Knowledge Worlds Hub · भारत ज्ञानयात्रा
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-2 tracking-tight">
            Welcome back, Young Explorer!
          </h1>
          <p className="text-white/75 text-sm sm:text-base max-w-xl leading-relaxed">
            Six realms of India&apos;s ancient wisdom await you. Choose a Knowledge World to continue your quest and earn domain badges.
          </p>
        </div>

        <Link
          href="/knowledge-world-adventure"
          className="group flex-shrink-0 flex flex-col gap-1.5 bg-white/10 hover:bg-white/15 backdrop-blur-md border border-gold/30 rounded-2xl px-5 py-4 transition-all duration-200"
        >
          <span className="inline-flex items-center gap-1.5 text-gold text-xs font-bold uppercase tracking-wider">
            <Zap size={13} />
            Continue Active Quest
          </span>
          <span className="text-white font-extrabold text-base">Forest of Ayurveda</span>
          <span className="inline-flex items-center gap-1 text-primary text-xs font-bold">
            Quest 4: The Tridosha Mystery
            <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
          </span>
        </Link>
      </div>
    </div>
  );
}
