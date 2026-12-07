import React from 'react';
import Link from 'next/link';
import AppLayout from '@/components/AppLayout';
import HeroSection from './components/HeroSection';
import StatsBar from './components/StatsBar';
import ProblemSolution from './components/ProblemSolution';
import HomeFooter from './components/HomeFooter';
import { ArrowRight, Compass, School, Sparkles } from 'lucide-react';

const quickSections = [
  {
    icon: Compass,
    title: '6 Knowledge Worlds',
    desc: 'Explore Ayurveda, Yoga, Panchatantra, Aryabhata Astronomy, Ecology, and Classical Arts.',
    href: '/worlds',
    cta: 'Explore Curriculum',
    accent: 'border-primary/25 hover:border-primary/60',
    iconBg: 'bg-saffron-gradient text-white',
  },
  {
    icon: School,
    title: 'For Schools & Educators',
    desc: 'NEP 2020 aligned modules with teacher guides and subsidised institutional access.',
    href: '/schools',
    cta: 'School Partnership',
    accent: 'border-secondary/25 hover:border-secondary/60',
    iconBg: 'bg-forest-gradient text-white',
  },
  {
    icon: Sparkles,
    title: 'Founding Early Access',
    desc: 'Reserve early access for your family or school with launch benefits and priority onboarding.',
    href: '/waitlist',
    cta: 'Join Waitlist',
    accent: 'border-gold/40 hover:border-gold',
    iconBg: 'bg-indigo-gradient text-white',
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-background lotus-pattern-bg">
      <AppLayout className="!px-0 !py-0 !max-w-none">
        <div className="w-full">
          <HeroSection />
          <StatsBar />
          <ProblemSolution />

          {/* Clean Multi-Page Navigation Hub */}
          <section className="w-full py-16 px-4 lg:px-8 xl:px-10 2xl:px-16 bg-muted/40 border-t border-border">
            <div className="max-w-screen-2xl mx-auto">
              <div className="text-center max-w-2xl mx-auto mb-10">
                <span className="inline-block bg-indigo-deep/10 text-indigo-deep text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-3 border border-indigo-deep/15">
                  Explore Bharath JnanaYatra
                </span>
                <h2 className="text-hero-md text-indigo-deep">Built for Families, Schools &amp; Curious Minds</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                {quickSections.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`group flex flex-col rounded-2xl border ${item.accent} bg-card p-6 shadow-warm world-card-3d`}
                    >
                      <div className={`w-12 h-12 rounded-xl ${item.iconBg} flex items-center justify-center mb-4`}>
                        <Icon size={22} />
                      </div>
                      <h3 className="text-lg font-extrabold text-indigo-deep mb-2">{item.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-5">{item.desc}</p>
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-primary">
                        {item.cta}
                        <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>

          <HomeFooter />
        </div>
      </AppLayout>
    </div>
  );
}
