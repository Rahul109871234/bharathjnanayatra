'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { Sparkles, Loader2, ShieldCheck } from 'lucide-react';

interface WaitlistForm {
  name: string;
  email: string;
}

type RespondentRole = 'parent' | 'school' | 'adult_for_self';

const roles: { key: RespondentRole; label: string }[] = [
  { key: 'parent', label: 'Parent' },
  { key: 'school', label: 'School / Educator' },
  { key: 'adult_for_self', label: 'Self-Learner' },
];

export default function WaitlistSignup() {
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState<RespondentRole>('parent');
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<WaitlistForm>();

  const onSubmit = async (data: WaitlistForm) => {
    setLoading(true);
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: data.name, email: data.email, role }),
      });
      const json = await res.json();
      if (!res.ok) {
        toast.error(json?.error || 'Could not join waitlist. Please try again.');
        return;
      }
      reset();
      toast.success(`Welcome, ${data.name}! You're on the Bharath JnanaYatra waitlist.`);
    } catch {
      toast.error('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="waitlist" className="w-full py-20 px-4 lg:px-8 xl:px-10 2xl:px-16 bg-background">
      <div className="max-w-screen-2xl mx-auto">
        <div className="max-w-2xl mx-auto rounded-3xl border border-border bg-card p-8 sm:p-10 shadow-warm text-center">
          <span className="inline-block bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5 border border-primary/20">
            Early Access
          </span>
          <h2 className="text-hero-md text-indigo-deep mb-3">Be the First to Embark</h2>
          <p className="text-muted-foreground text-sm sm:text-base mb-6">
            Reserve early access for your family or school and receive launch invitations with subsidised pricing.
          </p>

          {/* Role Selector */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
            {roles.map((r) => (
              <button
                key={r.key}
                type="button"
                onClick={() => setRole(r.key)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                  role === r.key
                    ? 'bg-indigo-deep text-white shadow-sm'
                    : 'bg-muted text-foreground/75 border border-border hover:border-primary/40'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1">
              <input
                type="text"
                placeholder="Your name"
                {...register('name', { required: 'Name is required', minLength: { value: 2, message: 'At least 2 characters' } })}
                className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
              />
              {errors.name && <p className="text-red-600 text-xs mt-1 text-left">{errors.name.message}</p>}
            </div>
            <div className="flex-1">
              <input
                type="email"
                placeholder="your@email.com"
                {...register('email', {
                  required: 'Email is required',
                  pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email' },
                })}
                className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
              />
              {errors.email && <p className="text-red-600 text-xs mt-1 text-left">{errors.email.message}</p>}
            </div>
            <button
              type="submit"
              disabled={loading}
              className="flex items-center justify-center gap-2 bg-saffron-gradient text-white font-bold px-6 py-3 rounded-xl hover:opacity-95 active:scale-95 disabled:opacity-60 transition-all duration-150 whitespace-nowrap min-w-[160px]"
            >
              {loading ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
              {loading ? 'Joining...' : 'Join Waitlist'}
            </button>
          </form>

          <p className="mt-5 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            <ShieldCheck size={14} className="text-secondary" />
            <span>Minimal data only · No spam · DPDP Act 2023 aligned</span>
          </p>
        </div>
      </div>
    </section>
  );
}
