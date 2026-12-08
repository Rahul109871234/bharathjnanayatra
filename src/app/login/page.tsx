import React from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import AppLogo from '@/components/ui/AppLogo';
import AuthFormContainer from '../sign-up-login-screen/components/AuthFormContainer';

export default function LoginPage() {
  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center px-4 py-12 overflow-hidden bg-indigo-deep">
      {/* Full-screen twilight temple background */}
      <div className="absolute inset-0">
        <AppImage
          src="https://images.unsplash.com/photo-1726586909813-bc148754f022"
          alt="Ancient Indian temple at twilight with stars emerging in the sky"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Glossy indigo overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#131F38]/65 via-[#1B2A4A]/45 to-[#131F38]/85" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_center,rgba(255,255,255,0.12),transparent_50%)] pointer-events-none" />

      {/* Top brand header */}
      <div className="relative z-10 mb-6">
        <Link href="/" className="inline-flex items-center gap-3">
          <AppLogo size={42} />
          <div>
            <span className="font-extrabold text-white text-lg block leading-tight">Bharath JnanaYatra</span>
            <span className="text-white/70 text-xs">भारत ज्ञानयात्रा</span>
          </div>
        </Link>
      </div>

      {/* Centered glossy card */}
      <div className="relative z-10 w-full max-w-md rounded-3xl bg-card/95 backdrop-blur-xl border border-white/25 p-7 sm:p-9 shadow-2xl">
        <AuthFormContainer />
      </div>
    </div>
  );
}
