import React from 'react';
import { Compass, Clock, Brain, Sparkles } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';

const solutionItems = [
  {
    num: '01',
    icon: Compass,
    title: 'Story-Driven Worlds',
    text: 'Six regional realms turning Indian wisdom into structured discovery.',
    iconBg: 'bg-saffron-gradient text-white',
  },
  {
    num: '02',
    icon: Clock,
    title: 'Productive Screen Time',
    text: 'Purposeful challenges and moral reasoning instead of passive scrolling.',
    iconBg: 'bg-forest-gradient text-white',
  },
  {
    num: '03',
    icon: Brain,
    title: 'Evidence-Informed Pedagogy',
    text: 'Rooted in child psychology, IKS research, and NEP 2020.',
    iconBg: 'bg-indigo-gradient text-white',
  },
  {
    num: '04',
    icon: Sparkles,
    title: 'Child-Paced Learning',
    text: 'Adaptive paths tailored for ages 8–16 without exam pressure.',
    iconBg: 'bg-gradient-to-br from-amber-500 to-orange-500 text-white',
  },
];

export default function ProblemSolution() {
  return (
    <section className="w-full py-16 px-4 lg:px-8 xl:px-10 2xl:px-16 bg-background">
      <div className="max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <Reveal className="lg:col-span-4 lg:sticky lg:top-24">
            <span className="inline-block bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest px-3.5 py-1 rounded-full mb-3 border border-primary/20">
              Our Approach
            </span>
            <h2 className="text-hero-md text-indigo-deep mb-3">
              Bridging Wisdom &amp; Life Skills
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              Building emotional resilience and cultural roots for ages 8–16.
            </p>
          </Reveal>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {solutionItems.map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <Reveal key={`sol-${item.title}`} delayMs={idx * 70}>
                  <div className="h-full flex flex-col rounded-2xl p-6 border border-border bg-card shadow-warm world-card-3d">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-10 h-10 rounded-xl ${item.iconBg} flex items-center justify-center`}>
                        <IconComponent size={19} />
                      </div>
                      <span className="text-xs font-extrabold text-muted-foreground/50 font-tabular">
                        {item.num}
                      </span>
                    </div>
                    <h3 className="text-base font-extrabold text-indigo-deep mb-1.5">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
