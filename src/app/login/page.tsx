'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Gift, Eye, EyeOff, AlertTriangle, ArrowLeft, Sparkles, ChevronDown } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(true);

  // Enable/disable submit button based on fields empty state
  useEffect(() => {
    if (email.trim() && password.trim()) {
      setIsSubmitDisabled(false);
    } else {
      setIsSubmitDisabled(true);
    }
  }, [email, password]);

  const validateForm = (e: React.FormEvent) => {
    e.preventDefault();
    let valid = true;

    // Email regex check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,6}$/;
    if (!emailRegex.test(email)) {
      setEmailError('Please enter a valid email');
      valid = false;
    } else {
      setEmailError('');
    }

    // Password length check
    if (password.length < 8) {
      setPasswordError('Please enter a valid password');
      valid = false;
    } else {
      setPasswordError('');
    }

    if (valid) {
      // Simulate successful login, redirect to home page with logged-in status
      // We can redirect to the homepage. In a real app we'd set session state.
      router.push('/');
    }
  };

  return (
    <div className="min-h-screen flex font-sans bg-white">
      {/* LEFT PANEL: Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-between p-6 sm:p-12 relative min-h-screen">
        {/* Back Button */}
        <div>
          <button
            onClick={() => router.push('/')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-500 hover:text-zinc-900 transition"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>
        </div>

        {/* Welcome Card Container */}
        <div className="flex-grow flex items-center justify-center my-8">
          <div className="w-full max-w-[440px] bg-white rounded-3xl border border-zinc-100 p-8 sm:p-10 shadow-sm">
            <h1 className="text-2xl font-black text-zinc-900 tracking-tight leading-none mb-8">
              Welcome to <span className="text-red-600">Hadiya</span>
            </h1>

            <form onSubmit={validateForm} className="space-y-5">
              {/* Email Input */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider">
                  Email
                </label>
                <input
                  type="text"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailError) setEmailError('');
                  }}
                  className={`w-full rounded-full border px-5 py-3.5 text-sm font-medium placeholder-zinc-400 focus:outline-none transition ${
                    emailError
                      ? 'border-red-500 focus:ring-1 focus:ring-red-500 bg-red-50/10'
                      : 'border-zinc-200 focus:border-zinc-400 focus:ring-1 focus:ring-zinc-400'
                  }`}
                />
                {emailError && (
                  <div className="flex items-center gap-1.5 text-xs font-bold text-red-500 mt-1">
                    <AlertTriangle className="h-3.5 w-3.5 fill-red-500 text-white" />
                    <span>{emailError}</span>
                  </div>
                )}
              </div>

              {/* Password Input */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (passwordError) setPasswordError('');
                    }}
                    className={`w-full rounded-full border px-5 py-3.5 pr-12 text-sm font-medium placeholder-zinc-400 focus:outline-none transition ${
                      passwordError
                        ? 'border-red-500 focus:ring-1 focus:ring-red-500 bg-red-50/10'
                        : 'border-zinc-200 focus:border-zinc-400 focus:ring-1 focus:ring-zinc-400'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 transition"
                  >
                    {showPassword ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
                  </button>
                </div>
                {passwordError && (
                  <div className="flex items-center gap-1.5 text-xs font-bold text-red-500 mt-1">
                    <AlertTriangle className="h-3.5 w-3.5 fill-red-500 text-white" />
                    <span>{passwordError}</span>
                  </div>
                )}
              </div>

              {/* Forgot Password */}
              <div className="text-right">
                <Link
                  href="#forgot"
                  className="text-xs font-bold text-zinc-500 hover:text-red-600 transition"
                >
                  Forgot password?
                </Link>
              </div>

              {/* Continue Submit Button */}
              <button
                type="submit"
                disabled={isSubmitDisabled}
                className={`w-full rounded-full py-4 text-sm font-extrabold uppercase tracking-widest transition shadow-sm ${
                  isSubmitDisabled
                    ? 'bg-zinc-100 text-zinc-400 cursor-not-allowed'
                    : 'bg-zinc-950 text-white hover:bg-zinc-800 active:scale-[0.99]'
                }`}
              >
                Continue
              </button>
            </form>

            {/* Don't have an account */}
            <div className="mt-8 text-center text-xs font-semibold text-zinc-500">
              Don't have an account?{' '}
              <Link href="/register" className="text-zinc-900 font-bold hover:underline">
                Sign Up
              </Link>
            </div>

            {/* Terms and Conditions Note */}
            <div className="mt-8 text-center text-[10px] text-zinc-400 font-medium leading-relaxed">
              By creating an account, you agree to our{' '}
              <Link href="#terms" className="underline hover:text-zinc-600">
                terms & conditions
              </Link>
            </div>
          </div>
        </div>

        {/* Footer info links */}
        <div className="flex items-center justify-between text-xs font-bold text-zinc-400">
          <Link href="#privacy" className="hover:text-zinc-600 underline">
            Privacy Policy
          </Link>
          <button className="flex items-center gap-1 hover:text-zinc-600">
            English
            <ChevronDown className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* RIGHT PANEL: Dynamic Brand side */}
      <div className="hidden lg:flex w-1/2 bg-[#ff3a3a] flex-col justify-between p-16 text-white relative overflow-hidden">
        {/* Brand Logo Header */}
        <div className="flex justify-center mt-8">
          <img src="/brand-logo.png" alt="Hadiya Logo" className="h-10 object-contain invert brightness-0" />
        </div>

        {/* mascot info container */}
        <div className="flex flex-col items-center justify-center flex-grow max-w-lg mx-auto">
          {/* Mascot Pink Speech Card */}
          <div className="w-full bg-[#ffe8e6] text-[#b92c22] rounded-3xl p-8 shadow-md flex items-center gap-6 border border-white/10">
            {/* Cute flower mascot brand image */}
            <div className="flex-shrink-0">
              <img src="/brand-mascot.png" alt="Hadiya Mascot" className="h-16 w-16 object-contain animate-bounce-slow" />
            </div>
            <div className="text-sm font-semibold leading-relaxed">
              Personalised gifting made effortless - find the perfect present for every relationship, occasion and mood
            </div>
          </div>

          {/* Sparkle bubble recommendations */}
          <div className="w-full mt-8 space-y-3">
            {/* bubble 1 */}
            <div className="flex justify-start">
              <span className="flex items-center gap-1.5 rounded-full bg-[#1e293b] border border-slate-700/50 px-4 py-2 text-xs font-bold text-slate-200 shadow-sm hover:scale-[1.01] transition duration-300">
                <Sparkles className="h-3.5 w-3.5 text-amber-400 fill-amber-400/20" />
                Help me pick last-minute gift
              </span>
            </div>

            {/* bubble 2 */}
            <div className="flex justify-center">
              <span className="flex items-center gap-1.5 rounded-full bg-[#0d9488] border border-teal-600/50 px-4 py-2 text-xs font-bold text-teal-50 shadow-sm hover:scale-[1.01] transition duration-300">
                <Sparkles className="h-3.5 w-3.5 text-yellow-300" />
                Remind me of upcoming dates
              </span>
            </div>

            {/* bubble 3 */}
            <div className="flex justify-end">
              <span className="flex items-center gap-1.5 rounded-full bg-[#ca8a04] border border-yellow-600/50 px-4 py-2 text-xs font-bold text-yellow-50 shadow-sm hover:scale-[1.01] transition duration-300">
                <Sparkles className="h-3.5 w-3.5 text-white" />
                Help me organize my gift ideas
              </span>
            </div>
          </div>
        </div>

        {/* Small branding or decoration details */}
        <div className="text-center text-[10px] text-white/40 font-semibold uppercase tracking-widest mt-8">
          Hadiya Smart Gift Engine &copy; {new Date().getFullYear()}
        </div>
      </div>

      <style jsx global>{`
        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-6px);
          }
        }
        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
