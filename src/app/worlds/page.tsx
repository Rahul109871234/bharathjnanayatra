import React from 'react';
import type { Metadata } from 'next';
import { Compass, MapPin } from 'lucide-react';
import AppLayout from '@/components/AppLayout';
import WorldsPreview from '../components/WorldsPreview';
import HowItWorks from '../components/HowItWorks';
import HomeFooter from '../components/HomeFooter';

export const metadata: Metadata = {
  title: 'Knowledge Worlds | Bharath JnanaYatra',
  description:
    'Explore six Indian Knowledge Systems realms inspired by Hanle, Kerala & Western Ghats, Rishikesh, Varanasi & Deccan Courtyards, Mawphlang, and Thanjavur & Hampi.',
};

const regionalRoots = [
  'Hanle, Leh-Ladakh',
  'Kerala & Western Ghats',
  'Rishikesh, Uttarakhand',
  'Varanasi & Deccan Courtyards',
  'Mawphlang Sacred Groves, Meghalaya',
  'Thanjavur & Hampi',
];

export default function WorldsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background lotus-pattern-bg">
      <AppLayout className="!px-0 !py-0 !max-w-none">
        <div className="w-full">
          <section className="w-full bg-[#264653] text-[#FEFAE0] py-10 px-4 lg:px-8 xl:px-10 2xl:px-16 border-b border-[#F4A261]/25">
            <div className="max-w-screen-2xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 bg-white/10 border border-[#F4A261]/40 text-[#F4A261] text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
                <Compass size={14} />
                Cultural Roots Across India
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#FEFAE0] mb-3">
                Journey Through India&apos;s Living Heritage
              </h1>
              <p className="text-sm sm:text-base text-[#FEFAE0]/80 max-w-2xl mx-auto leading-relaxed mb-6">
                Each Knowledge World is inspired by a real Indian region—blending local ecology, science, mindfulness, storytelling, and classical arts for young learners.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2">
                {regionalRoots.map((region) => (
                  <span
                    key={region}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold bg-[#2D6A4F]/60 text-[#FEFAE0] border border-[#F4A261]/30 px-3 py-1 rounded-full"
                  >
                    <MapPin size={12} className="text-[#FF6B35]" />
                    {region}
                  </span>
                ))}
              </div>
            </div>
          </section>
          <WorldsPreview />
          <HowItWorks />
          <HomeFooter />
        </div>
      </AppLayout>
    </div>
  );
}
