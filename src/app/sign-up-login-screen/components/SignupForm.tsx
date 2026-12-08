'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { Eye, EyeOff, Loader2, User, GraduationCap, BookOpen, ShieldCheck, ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';

type UserRole = 'child' | 'parent' | 'teacher';

interface SignupFormData {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  age?: string;
  parentEmail?: string;
  parentalConsent?: boolean;
  terms: boolean;
}

interface SignupFormProps {
  onSwitchTab: () => void;
}

const roles: { id: UserRole; label: string; desc: string; Icon: React.ElementType }[] = [
  { id: 'child', label: 'Young Explorer', desc: 'Age 8–16', Icon: User },
  { id: 'parent', label: 'Parent / Guardian', desc: 'Manage child', Icon: GraduationCap },
  { id: 'teacher', label: 'Educator', desc: 'School / Class', Icon: BookOpen },
];

export default function SignupForm({ onSwitchTab }: SignupFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedRole, setSelectedRole] = useState<UserRole>('parent');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<SignupFormData>();

  const passwordValue = watch('password');

  const onSubmit = async (data: SignupFormData) => {
    setLoading(true);
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: data.fullName,
          email: data.email,
          password: data.password,
          role: selectedRole,
          age: data.age,
          parentEmail: data.parentEmail,
          parentalConsent: data.parentalConsent,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        toast.error(json?.error || 'Could not create account.');
        return;
      }
      toast.success(`Welcome, ${data.fullName}! Your account is ready.`);
      router.push('/knowledge-worlds-hub');
    } catch {
      toast.error('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-slide-in-right">
      <h2 className="text-2xl font-extrabold text-foreground mb-1">Begin Your Yatra</h2>
      <p className="text-muted-foreground text-sm mb-5">
        Create your profile to access Bharath JnanaYatra.
      </p>

      {/* Role selector */}
      <div className="mb-5">
        <p className="text-sm font-semibold text-foreground mb-2">I am a...</p>
        <div className="grid grid-cols-3 gap-2">
          {roles.map(({ id, label, desc, Icon }) => (
            <button
              key={`role-${id}`}
              type="button"
              onClick={() => setSelectedRole(id)}
              className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border text-center transition-all duration-150 ${
                selectedRole === id
                  ? 'bg-primary/10 border-primary text-primary'
                  : 'bg-card border-border text-muted-foreground hover:border-primary/30 hover:text-foreground'
              }`}
            >
              <Icon size={18} />
              <span className="text-[11px] font-bold leading-tight">{label}</span>
              <span className="text-[10px] opacity-75">{desc}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Google OAuth */}
      <button
        type="button"
        onClick={() => {
          window.location.href = '/api/auth/google';
        }}
        className="w-full flex items-center justify-center gap-2.5 bg-card border border-border rounded-xl py-3 text-sm font-semibold text-foreground hover:bg-muted active:scale-[0.99] transition-all duration-150 mb-5"
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
          <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z" />
          <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z" />
          <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z" />
        </svg>
        Continue with Google
      </button>

      <div className="flex items-center gap-3 mb-5">
        <div className="flex-1 h-px bg-border" />
        <span className="text-xs text-muted-foreground font-medium">or create account</span>
        <div className="flex-1 h-px bg-border" />
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label htmlFor="signup-name" className="block text-sm font-semibold text-foreground mb-1.5">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            id="signup-name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            {...register('fullName', {
              required: 'Full name is required',
              minLength: { value: 2, message: 'Name must be at least 2 characters' },
            })}
            className="w-full px-4 py-3 rounded-xl border border-border bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
          />
          {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName.message}</p>}
        </div>

        <div>
          <label htmlFor="signup-email" className="block text-sm font-semibold text-foreground mb-1.5">
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            id="signup-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            {...register('email', {
              required: 'Email is required',
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email address' },
            })}
            className="w-full px-4 py-3 rounded-xl border border-border bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
          />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
        </div>

        {selectedRole === 'child' && (
          <div className="space-y-3 rounded-xl border border-border bg-muted/60 p-4">
            <div className="flex items-center gap-2 text-xs font-bold text-indigo-deep">
              <ShieldCheck size={15} className="text-primary" />
              DPDP Act 2023 — Verifiable Parental Consent (Under 18)
            </div>
            <div>
              <label htmlFor="signup-age" className="block text-xs font-semibold text-foreground mb-1">
                Explorer Age <span className="text-red-500">*</span>
              </label>
              <select
                id="signup-age"
                {...register('age', { required: 'Please select explorer age' })}
                className="w-full px-3 py-2.5 rounded-xl border border-border bg-card text-foreground text-sm"
              >
                <option value="">Select age (8–16)</option>
                {[8, 9, 10, 11, 12, 13, 14, 15, 16].map((a) => (
                  <option key={`age-${a}`} value={a}>
                    {a} years old
                  </option>
                ))}
              </select>
              {errors.age && <p className="text-red-500 text-xs mt-1">{errors.age.message}</p>}
            </div>

            <div>
              <label htmlFor="signup-parent-email" className="block text-xs font-semibold text-foreground mb-1">
                Parent / Guardian Email <span className="text-red-500">*</span>
              </label>
              <input
                id="signup-parent-email"
                type="email"
                placeholder="parent@example.com"
                {...register('parentEmail', {
                  required: 'Parent or guardian email is required for under-18 learners',
                  pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid parent email' },
                })}
                className="w-full px-3 py-2.5 rounded-xl border border-border bg-card text-foreground text-sm"
              />
              {errors.parentEmail && <p className="text-red-500 text-xs mt-1">{errors.parentEmail.message}</p>}
            </div>

            <div className="flex items-start gap-2">
              <input
                id="signup-parent-consent"
                type="checkbox"
                {...register('parentalConsent', {
                  required: 'Verifiable parental consent is required under DPDP Act 2023',
                })}
                className="w-4 h-4 mt-0.5 rounded border-border accent-primary flex-shrink-0"
              />
              <label htmlFor="signup-parent-consent" className="text-xs text-muted-foreground leading-snug cursor-pointer">
                I confirm I am the parent or legal guardian and consent to creating this child&apos;s learning profile.
              </label>
            </div>
            {errors.parentalConsent && (
              <p className="text-red-500 text-xs">{errors.parentalConsent.message}</p>
            )}
          </div>
        )}

        <div>
          <label htmlFor="signup-password" className="block text-sm font-semibold text-foreground mb-1">
            Password <span className="text-red-500">*</span>
          </label>
          <p className="text-xs text-muted-foreground mb-1.5">
            At least 8 characters with one uppercase letter and one number
          </p>
          <div className="relative">
            <input
              id="signup-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              placeholder="••••••••"
              {...register('password', {
                required: 'Password is required',
                minLength: { value: 8, message: 'Password must be at least 8 characters' },
                pattern: {
                  value: /^(?=.*[A-Z])(?=.*\d).+$/,
                  message: 'Must include one uppercase letter and one number',
                },
              })}
              className="w-full px-4 py-3 pr-11 rounded-xl border border-border bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground p-1"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
        </div>

        <div>
          <label htmlFor="signup-confirm" className="block text-sm font-semibold text-foreground mb-1.5">
            Confirm Password <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <input
              id="signup-confirm"
              type={showConfirm ? 'text' : 'password'}
              autoComplete="new-password"
              placeholder="••••••••"
              {...register('confirmPassword', {
                required: 'Please confirm your password',
                validate: (val) => val === passwordValue || 'Passwords do not match',
              })}
              className="w-full px-4 py-3 pr-11 rounded-xl border border-border bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
            />
            <button
              type="button"
              onClick={() => setShowConfirm(!showConfirm)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground p-1"
              aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
            >
              {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword.message}</p>}
        </div>

        <div className="flex items-start gap-2">
          <input
            id="signup-terms"
            type="checkbox"
            {...register('terms', { required: 'You must accept the terms to continue' })}
            className="w-4 h-4 mt-0.5 rounded border-border accent-primary flex-shrink-0"
          />
          <label htmlFor="signup-terms" className="text-xs text-muted-foreground cursor-pointer leading-relaxed">
            I agree to the Terms of Service and Privacy Policy (DPDP Act 2023 compliant for learners under 18).
          </label>
        </div>
        {errors.terms && <p className="text-red-500 text-xs">{errors.terms.message}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 bg-saffron-gradient text-white font-bold py-3.5 rounded-xl hover:opacity-95 active:scale-[0.99] disabled:opacity-60 transition-all duration-150 text-sm sm:text-base min-h-[50px]"
        >
          {loading ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Creating Account...
            </>
          ) : (
            <>
              Create Account
              <ArrowRight size={17} />
            </>
          )}
        </button>
      </form>

      <p className="text-center mt-5 text-sm text-muted-foreground">
        Already have an account?{' '}
        <button type="button" onClick={onSwitchTab} className="text-primary font-bold hover:underline">
          Sign in
        </button>
      </p>
    </div>
  );
}
