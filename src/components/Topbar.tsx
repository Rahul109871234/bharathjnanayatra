'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AppLogo from '@/components/ui/AppLogo';
import { Menu, X, Sparkles } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Knowledge Worlds', href: '/worlds' },
  { label: 'For Schools', href: '/schools' },
  { label: 'About', href: '/about' },
];

export default function Topbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur-md shadow-warm">
      <div className="max-w-screen-2xl mx-auto px-4 lg:px-8 xl:px-10 2xl:px-16 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <AppLogo size={36} />
          <div className="hidden sm:flex flex-col leading-tight">
            <span className="font-extrabold text-base text-indigo-deep tracking-tight group-hover:text-primary transition-colors duration-200">
              Bharath JnanaYatra
            </span>
            <span className="text-[10px] font-medium text-muted-foreground tracking-widest uppercase">
              भारत ज्ञानयात्रा
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={`nav-${link.label}`}
                href={link.href}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-primary/10 text-primary'
                    : 'text-foreground/75 hover:text-primary hover:bg-muted'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Showcase CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/sign-up-login-screen"
            className="px-4 py-2 rounded-xl text-sm font-semibold text-foreground/80 hover:text-primary hover:bg-muted transition-all duration-150"
          >
            Sign In
          </Link>
          <Link
            href="/waitlist"
            className="flex items-center gap-2 bg-saffron-gradient text-white text-sm font-bold px-5 py-2.5 rounded-xl hover:opacity-95 hover:-translate-y-0.5 active:scale-95 transition-all duration-150 shadow-warm"
          >
            <Sparkles size={15} />
            Join Early Access
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle mobile menu"
        >
          {mobileOpen ? <X size={22} className="text-foreground" /> : <Menu size={22} className="text-foreground" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-card animate-fade-in-scale">
          <nav className="flex flex-col gap-1 p-4">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={`mobile-nav-${link.label}`}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    isActive ? 'bg-primary/10 text-primary' : 'text-foreground hover:bg-muted'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="pt-3 border-t border-border mt-2 flex flex-col gap-2">
              <Link
                href="/sign-up-login-screen"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center border border-border bg-card text-foreground text-sm font-bold px-5 py-3 rounded-xl w-full"
              >
                Sign In / Sign Up
              </Link>
              <Link
                href="/waitlist"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 bg-saffron-gradient text-white text-sm font-bold px-5 py-3 rounded-xl w-full"
              >
                <Sparkles size={15} />
                Join Early Access
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
