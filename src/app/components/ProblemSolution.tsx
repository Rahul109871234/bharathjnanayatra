import React from 'react';
import { Compass, Clock, Brain, Sparkles } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';

const solutionItems = [
  {
    num: '01',
    icon: Compass,
    title: 'Story-Driven Knowledge Worlds',
    tag: 'Immersive Architecture',
    text: 'Six vivid realms — from the Forest of Ayurveda to the Observatory of Aryabhata — turn ancient Indian wisdom into structured discovery.',
    iconBg: 'bg-saffron-gradient text-white',
  },
  {
    num: '02',
    icon: Clock,
    title: 'Productive Screen Time',
    tag: 'Active Engagement',
    text: 'Replace passive scrolling with purposeful challenges, moral reasoning, and cultural curiosity rooted in India\'s heritage.',
    iconBg: 'bg-forest-gradient text-white',
  },
  {
    num: '03',
    icon: Brain,
    title: 'Evidence-Informed Pedagogy',
    tag: 'NEP 2020 & Psychology',
    text: 'Built on child psychology, IKS research, and NEP 2020 principles to nurture emotional resilience and real-world life skills.',
    iconBg: 'bg-indigo-gradient text-white',
  },
  {
    num: '04',
    icon: Sparkles,
    title: 'Adaptive Personalisation',
    tag: 'Child-Paced',
    text: 'Guided learning paths tailored by domain experts ensure every learner progresses at their own pace without pressure.',
    iconBg: 'bg-gradient-to-br from-amber-500 to-orange-500 text-white',
  },
];

export default function ProblemSolution() {
  return (
    <section className="w-full py-20 px-4 lg:px-8 xl:px-10 2xl:px-16 bg-background">
      <div className="max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Editorial Column */}
          <Reveal className="lg:col-span-4 lg:sticky lg:top-24">
            <span className="inline-block bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest px-3.5 py-1 rounded-full mb-4 border border-primary/20">
              Our Architecture
            </span>
            <h2 className="text-hero-md text-indigo-deep mb-4">
              Bharath JnanaYatra Bridges the Gap
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              Modern schooling optimizes for exams while leaving emotional resilience and cultural roots behind. We bridge that divide for ages 8–16 and curious learners everywhere.
            </p>
          </Reveal>

          {/* Right 2x2 Architectural Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {solutionItems.map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <Reveal key={`sol-${item.title}`} delayMs={idx * 80}>
                  <div className="group h-full flex flex-col rounded-2xl p-6 border border-border bg-card shadow-warm world-card-3d">
                    <div className="flex items-center justify-between mb-5">
                      <div className={`w-11 h-11 rounded-xl ${item.iconBg} flex items-center justify-center shadow-sm`}>
                        <IconComponent size={20} />
                      </div>
                      <span className="text-xs font-extrabold text-muted-foreground/60 font-tabular">
                        {item.num}
                      </span>
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-primary mb-1.5">
                      {item.tag}
                    </span>
                    <h3 className="text-lg font-extrabold text-indigo-deep mb-2">{item.title}</h3>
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
