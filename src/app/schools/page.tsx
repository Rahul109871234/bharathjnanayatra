import React from 'react';
import AppLayout from '@/components/AppLayout';
import ForSchools from '../components/ForSchools';
import HomeFooter from '../components/HomeFooter';

export default function SchoolsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background lotus-pattern-bg">
      <AppLayout className="!px-0 !py-0 !max-w-none">
        <div className="w-full">
          <ForSchools />
          <HomeFooter />
        </div>
      </AppLayout>
    </div>
  );
}
