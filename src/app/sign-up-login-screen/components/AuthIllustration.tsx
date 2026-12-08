import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';

export default function AuthIllustration() {
  return (
    <div className="relative w-full h-full flex flex-col justify-between overflow-hidden bg-indigo-deep">
      {/* Full-bleed background image */}
      <Image
        src="/assets/images/hero-yatra.jpg"
        alt="Bharath JnanaYatra — Indian Knowledge Systems heritage artwork"
        fill
        className="object-cover"
        priority
        sizes="45vw"
      />

      {/* Glossy depth & sheen overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#131F38]/75 via-[#1B2A4A]/35 to-[#131F38]/95" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.16),transparent_45%)] pointer-events-none" />

      {/* Top Logo */}
      <div className="relative z-10 p-10">
        <Link href="/" className="inline-flex items-center gap-3">
          <AppLogo size={40} />
          <div>
            <span className="font-extrabold text-white text-lg block leading-tight">Bharath JnanaYatra</span>
            <span className="text-white/60 text-xs">भारत ज्ञानयात्रा</span>
          </div>
        </Link>
      </div>

      {/* Bottom Glossy Frosted Card */}
      <div className="relative z-10 p-10">
        <div className="rounded-3xl bg-white/[0.10] backdrop-blur-xl border border-white/25 p-7 shadow-2xl">
          <h2 className="text-2xl xl:text-3xl font-extrabold text-white mb-3 leading-tight">
            India&apos;s timeless wisdom,{' '}
            <span className="gradient-text-saffron">built for young minds.</span>
          </h2>
          <p className="text-white/80 text-sm leading-relaxed mb-5">
            Ayurveda, Yoga, Astronomy, Ecology, and Panchatantra — structured for ages 8–16.
          </p>
          <blockquote className="border-l-2 border-[#F59E0B] pl-4">
            <p className="text-white/75 text-xs italic leading-relaxed">
              &ldquo;The knowledge that once helped me heal should be something every child grows up with.&rdquo;
            </p>
            <footer className="text-[#FBBF24] text-[11px] font-bold mt-1.5">— Harshitha Saladi, Founder</footer>
          </blockquote>
        </div>
      </div>
    </div>
  );
}
