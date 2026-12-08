import React from 'react';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, Award, GraduationCap, LineChart } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';

const schoolFeatures = [
  { icon: ShieldCheck, title: 'NEP 2020 Aligned', desc: 'Maps directly to holistic, India-rooted learning.' },
  { icon: Award, title: 'Life Skills Focus', desc: 'Builds emotional resilience and ethical thinking.' },
  { icon: GraduationCap, title: 'Teacher Guides', desc: 'Ready-to-use support for educators.' },
  { icon: LineChart, title: 'Progress Insights', desc: 'Clear dashboards without child tracking.' },
];

export default function ForSchools() {
  return (
    <section id="schools" className="w-full py-20 px-4 lg:px-8 xl:px-10 2xl:px-16 bg-muted/40">
      <div className="max-w-screen-2xl mx-auto">
        <Reveal className="text-center mb-12">
          <span className="inline-block bg-secondary/10 text-secondary text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-3 border border-secondary/20">
            For Schools
          </span>
          <h2 className="text-hero-md text-indigo-deep mb-3">Bharath JnanaYatra for Schools</h2>
          <p className="text-muted-foreground max-w-lg mx-auto text-sm sm:text-base">
            NEP 2020 aligned Indian Knowledge Systems at subsidised school pricing.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {schoolFeatures.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={`school-${item.title}`} delayMs={idx * 70}>
                <div className="h-full bg-card rounded-2xl border border-border p-6 shadow-warm world-card-3d">
                  <div className="w-11 h-11 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center mb-4">
                    <Icon size={21} />
                  </div>
                  <h3 className="font-extrabold text-indigo-deep mb-1.5">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="text-center">
          <Link
            href="/waitlist"
            className="inline-flex items-center gap-2 bg-forest-gradient text-white font-bold px-8 py-4 rounded-xl hover:opacity-95 hover:-translate-y-0.5 active:scale-95 transition-all duration-150 shadow-warm"
          >
            Partner with Us
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
