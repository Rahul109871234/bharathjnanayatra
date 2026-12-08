import React from 'react';
import type { Metadata } from 'next';
import AppLayout from '@/components/AppLayout';
import WorldsPreview from '../components/WorldsPreview';
import HowItWorks from '../components/HowItWorks';
import HomeFooter from '../components/HomeFooter';

export const metadata: Metadata = {
  title: 'Knowledge Worlds | Bharath JnanaYatra',
  description:
    'Explore six Indian Knowledge Systems realms across Ayurveda, Yoga, Astronomy, Ecology, Stories, and Arts.',
};

export default function WorldsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background lotus-pattern-bg">
      <AppLayout className="!px-0 !py-0 !max-w-none">
        <div className="w-full">
          <WorldsPreview />
          <HowItWorks />
          <HomeFooter />
        </div>
      </AppLayout>
    </div>
  );
}
