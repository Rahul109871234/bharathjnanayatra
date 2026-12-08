import React from 'react';
import { Compass, BookOpen, Award } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';

const steps = [
  {
    id: 'step-choose',
    step: '01',
    icon: Compass,
    title: 'Choose a World',
    description: 'Pick from six immersive Indian Knowledge realms — from Ayurveda forests to Aryabhata’s observatory.',
    color: 'border-primary/25 hover:border-primary/60',
    badgeBg: 'bg-saffron-gradient text-white',
    iconBg: 'bg-primary/10 text-primary',
  },
  {
    id: 'step-quest',
    step: '02',
    icon: BookOpen,
    title: 'Learn Through Stories',
    description: 'Explore story-driven missions that build mindfulness, ethical reasoning, and scientific curiosity without rote memorisation.',
    color: 'border-secondary/25 hover:border-secondary/60',
    badgeBg: 'bg-forest-gradient text-white',
    iconBg: 'bg-secondary/10 text-secondary',
  },
  {
    id: 'step-level',
    step: '03',
    icon: Award,
    title: 'Build Life Skills',
    description: 'Earn domain milestones like Vaidya, Yogi, and Astronomer while parents and schools track meaningful growth.',
    color: 'border-gold/40 hover:border-gold',
    badgeBg: 'bg-indigo-gradient text-white',
    iconBg: 'bg-indigo-deep/10 text-indigo-deep',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="w-full py-16 px-4 lg:px-8 xl:px-10 2xl:px-16 bg-muted/60">
      <div className="max-w-screen-2xl mx-auto">
        <Reveal className="text-center mb-10">
          <span className="inline-block bg-secondary/10 text-secondary text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-3 border border-secondary/20">
            How It Works
          </span>
          <h2 className="text-hero-md text-indigo-deep">Three Steps to Deeper Learning</h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.id} delayMs={i * 90}>
                <div className={`h-full rounded-2xl border ${s.color} p-7 bg-card shadow-warm world-card-3d`}>
                  <div className="flex items-center justify-between mb-5">
                    <div className={`w-11 h-11 rounded-xl ${s.iconBg} flex items-center justify-center`}>
                      <Icon size={20} />
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest ${s.badgeBg}`}>
                      Step {s.step}
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold text-indigo-deep mb-2">{s.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{s.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
