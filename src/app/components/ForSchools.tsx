import React from 'react';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, Award, GraduationCap, LineChart } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';

const schoolFeatures = [
  { icon: ShieldCheck, title: 'NEP 2020 Aligned', desc: 'Directly maps to the National Education Policy\'s push for holistic, India-rooted learning.' },
  { icon: Award, title: 'Life Skills Integration', desc: 'Builds emotional resilience, problem-solving, and cultural awareness across every module.' },
  { icon: GraduationCap, title: 'Teacher Training', desc: 'Comprehensive support for educators to guide students through Knowledge Worlds.' },
  { icon: LineChart, title: 'Progress Insights', desc: 'Clear dashboards for teachers to understand student engagement and growth.' },
];

export default function ForSchools() {
  return (
    <section id="schools" className="w-full py-20 px-4 lg:px-8 xl:px-10 2xl:px-16 bg-muted/40">
      <div className="max-w-screen-2xl mx-auto">
        <Reveal className="text-center mb-12">
          <span className="inline-block bg-secondary/10 text-secondary text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4 border border-secondary/20">
            For Schools
          </span>
          <h2 className="text-hero-md text-indigo-deep mb-4">Bring Bharath JnanaYatra to Your School</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Seamlessly integrate India&apos;s knowledge heritage into your curriculum — fully aligned with NEP 2020&apos;s holistic learning mandate.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {schoolFeatures.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={`school-${item.title}`} delayMs={idx * 80}>
                <div className="h-full bg-card rounded-2xl border border-border p-6 shadow-warm world-card-3d">
                  <div className="w-11 h-11 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center mb-4">
                    <Icon size={22} />
                  </div>
                  <h3 className="font-extrabold text-indigo-deep mb-2">{item.title}</h3>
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
          <p className="mt-4 text-sm text-secondary font-medium">
            Schools will be offered the platform at <span className="font-bold">subsidised prices</span> — making quality, heritage-rooted learning accessible to every student.
          </p>
        </div>
      </div>
    </section>
  );
}
