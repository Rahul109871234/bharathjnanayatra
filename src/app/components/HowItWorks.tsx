import React from 'react';
import { Compass, BookOpen, Award } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';

const steps = [
  {
    id: 'step-choose',
    step: '01',
    icon: Compass,
    title: 'Explore a Knowledge World',
    description: 'Children pick from six immersive Indian Knowledge realms — from Ayurveda forests to Aryabhata\'s observatory.',
    color: 'border-primary/25 hover:border-primary/60',
    badgeBg: 'bg-saffron-gradient text-white',
    iconBg: 'bg-primary/10 text-primary',
  },
  {
    id: 'step-quest',
    step: '02',
    icon: BookOpen,
    title: 'Learn Through Stories',
    description: 'Story-driven missions build mindfulness, ethical reasoning, plant science, and cosmic curiosity without rote memorisation.',
    color: 'border-secondary/25 hover:border-secondary/60',
    badgeBg: 'bg-forest-gradient text-white',
    iconBg: 'bg-secondary/10 text-secondary',
  },
  {
    id: 'step-level',
    step: '03',
    icon: Award,
    title: 'Grow Real Life Skills',
    description: 'Learners earn domain milestones (Vaidya, Yogi, Astronomer) while parents and schools track meaningful growth.',
    color: 'border-gold/40 hover:border-gold',
    badgeBg: 'bg-indigo-gradient text-white',
    iconBg: 'bg-indigo-deep/10 text-indigo-deep',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="w-full py-20 px-4 lg:px-8 xl:px-10 2xl:px-16 bg-muted/60">
      <div className="max-w-screen-2xl mx-auto">
        <Reveal className="text-center mb-14">
          <span className="inline-block bg-secondary/10 text-secondary text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4 border border-secondary/20">
            How It Works
          </span>
          <h2 className="text-hero-md text-indigo-deep mb-3">A Thoughtful Learning Journey</h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            From curious learner to confident thinker — every step is adventurous, calm, and deeply rooted in India&apos;s wisdom.
          </p>
        </Reveal>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.id} delayMs={i * 110}>
                <div className={`relative h-full rounded-2xl border ${s.color} p-8 bg-card shadow-warm world-card-3d`}>
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-12 h-12 rounded-xl ${s.iconBg} flex items-center justify-center`}>
                      <Icon size={22} />
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest ${s.badgeBg}`}>
                      Step {s.step}
                    </span>
                  </div>
                  <h3 className="text-xl font-extrabold text-indigo-deep mb-3">{s.title}</h3>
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
