'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Gift, AlertTriangle, ArrowLeft, Sparkles, ChevronDown, Check, Eye, EyeOff, Search, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';

type Step = 'email' | 'verification' | 'loading' | 'password' | 'profile' | 'birthday' | 'success';

const PHONE_COUNTRIES = [
  { flag: '🇦🇪', code: '+971', name: 'United Arab Emirates' },
  { flag: '🇦🇫', code: '+93', name: 'Afghanistan' },
  { flag: '🇦🇱', code: '+355', name: 'Albania' },
  { flag: '🇩🇿', code: '+213', name: 'Algeria' },
  { flag: '🇦🇩', code: '+376', name: 'Andorra' },
  { flag: '🇮🇳', code: '+91', name: 'India' },
];

const PROFILE_COUNTRIES = [
  { flag: '🇸🇦', name: 'Saudi Arabia (KSA)' },
  { flag: '🇯🇴', name: 'Jordan' },
  { flag: '🇦🇪', name: 'United Arab Emirates' },
];

const GENDERS = ['Male', 'Female'];

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>('email');
  const [email, setEmail] = useState('');
  
  // Verification states
  const [code, setCode] = useState<string[]>(Array(6).fill(''));
  const [codeError, setCodeError] = useState('');
  const [resendTimer, setResendTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Password Setup states
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Profile Info states
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [selectedPhoneCountry, setSelectedPhoneCountry] = useState(PHONE_COUNTRIES[0]);
  const [selectedCountry, setSelectedCountry] = useState('');
  const [selectedGender, setSelectedGender] = useState('');
  
  // Profile Dropdown display states
  const [isPhoneDropdownOpen, setIsPhoneDropdownOpen] = useState(false);
  const [phoneSearchTerm, setPhoneSearchTerm] = useState('');
  const [isCountryDropdownOpen, setIsCountryDropdownOpen] = useState(false);
  const [isGenderDropdownOpen, setIsGenderDropdownOpen] = useState(false);

  // Birthday states
  const [birthdayText, setBirthdayText] = useState(''); // Holds formatted date string "DD/MM/YYYY"
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [calendarYear, setCalendarYear] = useState(2025);
  const [calendarMonth, setCalendarMonth] = useState(0); // Jan = 0, Dec = 11
  const [isYearDropdownOpen, setIsYearDropdownOpen] = useState(false);
  const [selectedCalendarDate, setSelectedCalendarDate] = useState<{ day: number; month: number; year: number } | null>(null);

  // Profile Info Error states
  const [nameError, setNameError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [countryError, setCountryError] = useState('');
  const [genderError, setGenderError] = useState('');
  const [hasCheckedProfileErrors, setHasCheckedProfileErrors] = useState(false);

  const isEmailDisabled = !email.trim();

  // Verification Timer
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (step === 'verification' && resendTimer > 0) {
      timer = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
    } else if (resendTimer === 0) {
      setCanResend(true);
    }
    return () => clearInterval(timer);
  }, [step, resendTimer]);

  // Click Outside Dropdowns to close them
  const phoneDropdownRef = useRef<HTMLDivElement>(null);
  const countryDropdownRef = useRef<HTMLDivElement>(null);
  const genderDropdownRef = useRef<HTMLDivElement>(null);
  const calendarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (phoneDropdownRef.current && !phoneDropdownRef.current.contains(event.target as Node)) {
        setIsPhoneDropdownOpen(false);
      }
      if (countryDropdownRef.current && !countryDropdownRef.current.contains(event.target as Node)) {
        setIsCountryDropdownOpen(false);
      }
      if (genderDropdownRef.current && !genderDropdownRef.current.contains(event.target as Node)) {
        setIsGenderDropdownOpen(false);
      }
      if (calendarRef.current && !calendarRef.current.contains(event.target as Node)) {
        setIsCalendarOpen(false);
        setIsYearDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Step 1: Submit Email
  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setStep('verification');
      setResendTimer(30);
      setCanResend(false);
      setCode(Array(6).fill(''));
      setCodeError('');
    }
  };

  // Step 2: Handle Code entry
  const handleCodeChange = (index: number, value: string) => {
    if (value && !/^\d$/.test(value)) return;

    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);
    setCodeError('');

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    const fullCode = newCode.join('');
    if (fullCode.length === 6) {
      verifyCode(fullCode);
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const verifyCode = (enteredCode: string) => {
    if (enteredCode === '123456') {
      setStep('loading');
      setTimeout(() => {
        setStep('password');
      }, 1500);
    } else {
      setCodeError('Entered code is incorrect');
    }
  };

  const handleResend = () => {
    if (canResend) {
      setResendTimer(30);
      setCanResend(false);
      setCode(Array(6).fill(''));
      setCodeError('');
      inputRefs.current[0]?.focus();
    }
  };

  // Step 3: Password validation
  const isLengthValid = password.length >= 8;
  const hasUpperLower = /[a-z]/.test(password) && /[A-Z]/.test(password);
  const hasNumber = /\d/.test(password);
  const isMatching = password === confirmPassword && password.length > 0;
  const allPasswordChecksMet = isLengthValid && hasUpperLower && hasNumber && isMatching;

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (allPasswordChecksMet) {
      setStep('profile');
    }
  };

  // Step 4: Profile validations
  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setHasCheckedProfileErrors(true);

    let hasErrors = false;

    if (!fullName.trim() || fullName.length < 3) {
      setNameError('Please enter a valid name');
      hasErrors = true;
    } else {
      setNameError('');
    }

    if (!phoneNumber.trim() || phoneNumber.length < 8) {
      setPhoneError('Please enter a valid phone number');
      hasErrors = true;
    } else {
      setPhoneError('');
    }

    if (!selectedCountry) {
      setCountryError('Please select country');
      hasErrors = true;
    } else {
      setCountryError('');
    }

    if (!selectedGender) {
      setGenderError('Please select gender');
      hasErrors = true;
    } else {
      setGenderError('');
    }

    if (!hasErrors) {
      setStep('birthday');
    }
  };

  // Live profile error validators
  useEffect(() => {
    if (!hasCheckedProfileErrors) return;
    setNameError(fullName.trim().length >= 3 ? '' : 'Please enter a valid name');
    setPhoneError(phoneNumber.trim().length >= 8 ? '' : 'Please enter a valid phone number');
    setCountryError(selectedCountry ? '' : 'Please select country');
    setGenderError(selectedGender ? '' : 'Please select gender');
  }, [fullName, phoneNumber, selectedCountry, selectedGender, hasCheckedProfileErrors]);

  const triggerProfileErrorSimulation = () => {
    setHasCheckedProfileErrors(true);
    setNameError('Please enter a valid name');
    setPhoneError('Please enter a valid phone number');
    setCountryError('Please select country');
    setGenderError('Please select gender');
  };

  // Step 4.5: Birthday Calendar logic
  const handleBirthdaySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (birthdayText) {
      setStep('success');
    }
  };

  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonthOffset = (year: number, month: number) => {
    // Returns 0 for Monday, 6 for Sunday
    const day = new Date(year, month, 1).getDay();
    return day === 0 ? 6 : day - 1;
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    if (direction === 'prev') {
      if (calendarMonth === 0) {
        setCalendarMonth(11);
        setCalendarYear((y) => y - 1);
      } else {
        setCalendarMonth((m) => m - 1);
      }
    } else {
      if (calendarMonth === 11) {
        setCalendarMonth(0);
        setCalendarYear((y) => y + 1);
      } else {
        setCalendarMonth((m) => m + 1);
      }
    }
  };

  // Renders the list of days for the custom grid
  const renderCalendarCells = () => {
    const totalDays = getDaysInMonth(calendarYear, calendarMonth);
    const offset = getFirstDayOfMonthOffset(calendarYear, calendarMonth);
    
    const prevMonthIdx = calendarMonth === 0 ? 11 : calendarMonth - 1;
    const prevYearIdx = calendarMonth === 0 ? calendarYear - 1 : calendarYear;
    const daysInPrevMonth = getDaysInMonth(prevYearIdx, prevMonthIdx);

    const cells: React.ReactNode[] = [];

    // Previous month padding cells
    for (let i = offset - 1; i >= 0; i--) {
      const dayNum = daysInPrevMonth - i;
      cells.push(
        <button
          key={`prev-${dayNum}`}
          type="button"
          onClick={() => selectDate(dayNum, prevMonthIdx, prevYearIdx)}
          className="h-8 w-8 text-[11px] font-bold text-zinc-300 rounded-full flex items-center justify-center hover:bg-zinc-50 transition"
        >
          {dayNum}
        </button>
      );
    }

    // Active month cells
    for (let dayNum = 1; dayNum <= totalDays; dayNum++) {
      const isSelected = selectedCalendarDate?.day === dayNum && 
                         selectedCalendarDate?.month === calendarMonth && 
                         selectedCalendarDate?.year === calendarYear;
      
      cells.push(
        <button
          key={`active-${dayNum}`}
          type="button"
          onClick={() => selectDate(dayNum, calendarMonth, calendarYear)}
          className={`h-8 w-8 text-[11px] font-bold rounded-full flex items-center justify-center transition ${
            isSelected
              ? 'bg-[#e95e53] text-white'
              : 'text-zinc-700 hover:bg-zinc-100'
          }`}
        >
          {dayNum}
        </button>
      );
    }

    // Next month padding cells
    const remainingCells = 42 - cells.length;
    const nextMonthIdx = calendarMonth === 11 ? 0 : calendarMonth + 1;
    const nextYearIdx = calendarMonth === 11 ? calendarYear + 1 : calendarYear;
    for (let dayNum = 1; dayNum <= remainingCells; dayNum++) {
      cells.push(
        <button
          key={`next-${dayNum}`}
          type="button"
          onClick={() => selectDate(dayNum, nextMonthIdx, nextYearIdx)}
          className="h-8 w-8 text-[11px] font-bold text-zinc-300 rounded-full flex items-center justify-center hover:bg-zinc-50 transition"
        >
          {dayNum}
        </button>
      );
    }

    return cells;
  };

  const selectDate = (day: number, month: number, year: number) => {
    setSelectedCalendarDate({ day, month, year });
    
    // Format double digits
    const dd = String(day).padStart(2, '0');
    const mm = String(month + 1).padStart(2, '0');
    setBirthdayText(`${dd}/${mm}/${year}`);
    setIsCalendarOpen(false);
  };

  // Generate years list (e.g. 2026 down to 1950)
  const yearsList = [];
  for (let y = 2026; y >= 1950; y--) {
    yearsList.push(y);
  }

  // Filter phone countries based on search term
  const filteredPhoneCountries = PHONE_COUNTRIES.filter((country) =>
    country.name.toLowerCase().includes(phoneSearchTerm.toLowerCase()) ||
    country.code.includes(phoneSearchTerm)
  );

  return (
    <div className="min-h-screen flex font-sans bg-white relative">
      {/* LOADING SCREEN (Step 2.5) */}
      {step === 'loading' && (
        <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-zinc-950/20 backdrop-blur-md">
          <div className="flex flex-col items-center p-8 bg-white/90 rounded-3xl shadow-xl border border-white/20 text-center">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-zinc-200 border-t-emerald-500 mb-4" />
            <p className="text-sm font-bold text-zinc-700 tracking-wide">Verifying your code...</p>
          </div>
        </div>
      )}

      {/* LEFT PANEL: Form steps */}
      <div className={`w-full lg:w-1/2 flex flex-col justify-between p-6 sm:p-12 relative min-h-screen ${
        step === 'loading' ? 'blur-[2px] pointer-events-none' : ''
      }`}>
        
        {/* Back Navigation */}
        <div>
          <button
            onClick={() => {
              if (step === 'verification') setStep('email');
              else if (step === 'password') setStep('verification');
              else if (step === 'profile') setStep('password');
              else if (step === 'birthday') setStep('profile');
              else router.push('/');
            }}
            className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-500 hover:text-zinc-900 transition"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>
        </div>

        {/* Form body */}
        <div className="flex-grow flex items-center justify-center my-8">
          
          {/* STEP 1: Email Form */}
          {step === 'email' && (
            <div className="w-full max-w-[440px] bg-white rounded-3xl border border-zinc-100 p-8 sm:p-10 shadow-sm">
              <h1 className="text-2xl font-black text-zinc-900 tracking-tight leading-none mb-8">
                Welcome to <span className="text-red-600">Hadiya</span>
              </h1>

              <form onSubmit={handleEmailSubmit} className="space-y-5">
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-full border border-zinc-200 px-5 py-3.5 text-sm font-medium placeholder-zinc-400 focus:border-zinc-400 focus:ring-1 focus:ring-zinc-400 focus:outline-none transition"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isEmailDisabled}
                  className={`w-full rounded-full py-4 text-sm font-extrabold uppercase tracking-widest transition shadow-sm ${
                    isEmailDisabled
                      ? 'bg-zinc-100 text-zinc-400 cursor-not-allowed'
                      : 'bg-zinc-950 text-white hover:bg-zinc-800 active:scale-[0.99]'
                  }`}
                >
                  Continue
                </button>
              </form>

              <div className="mt-8 text-center text-xs font-semibold text-zinc-500">
                Already have an account?{' '}
                <Link href="/login" className="text-zinc-900 font-bold hover:underline">
                  Sign In
                </Link>
              </div>

              <div className="mt-8 text-center text-[10px] text-zinc-400 font-medium leading-relaxed">
                By creating an account, you agree to our{' '}
                <Link href="#terms" className="underline hover:text-zinc-600">
                  terms & conditions
                </Link>
              </div>
            </div>
          )}

          {/* STEP 2: Verification Code Input */}
          {step === 'verification' && (
            <div className="w-full max-w-[440px] bg-white rounded-3xl border border-zinc-100 p-8 sm:p-10 shadow-sm">
              <h1 className="text-2xl font-black text-zinc-900 tracking-tight leading-none mb-2">
                Verify your email
              </h1>
              <p className="text-sm font-medium text-zinc-500 mb-8">
                Enter 6-digit code sent to <span className="font-bold text-zinc-800">{email || 'zina@gmail.com'}</span>
              </p>

              <div className="space-y-6">
                <div className="flex justify-between gap-2 sm:gap-3">
                  {code.map((digit, idx) => (
                    <input
                      key={idx}
                      ref={(el) => {
                        inputRefs.current[idx] = el;
                      }}
                      type="text"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleCodeChange(idx, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(idx, e)}
                      className={`w-11 h-12 sm:w-12 sm:h-14 text-center text-lg sm:text-xl font-bold rounded-xl border focus:outline-none focus:ring-2 focus:ring-offset-1 transition ${
                        codeError
                          ? 'border-red-500 text-red-500 focus:ring-red-500 bg-red-50/10'
                          : digit
                          ? 'border-zinc-900 text-zinc-900 focus:ring-zinc-900'
                          : 'border-zinc-200 focus:ring-zinc-400 focus:border-zinc-400'
                      }`}
                    />
                  ))}
                </div>

                {codeError && (
                  <div className="text-center text-xs font-bold text-red-500 mt-2">
                    {codeError}
                  </div>
                )}

                <div className="pt-2 text-xs font-bold text-zinc-500">
                  {canResend ? (
                    <button onClick={handleResend} className="text-red-600 hover:text-red-700 transition">
                      Resend code
                    </button>
                  ) : (
                    <span className="text-zinc-400 select-none">Resend ({resendTimer})</span>
                  )}
                </div>

                <div className="bg-zinc-50 border border-zinc-100 rounded-xl p-3.5 text-[11px] text-zinc-500 leading-normal font-medium">
                  💡 Enter code <span className="font-extrabold text-zinc-800">123456</span> to simulate successful verification, or any other numbers (like <span className="font-extrabold text-zinc-800">100000</span>) to trigger the invalid code error.
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Password Setup Form */}
          {step === 'password' && (
            <div className="w-full max-w-[440px] bg-white rounded-3xl border border-zinc-100 p-8 sm:p-10 shadow-sm">
              <h1 className="text-2xl font-black text-zinc-900 tracking-tight leading-none mb-8">
                Welcome to <span className="text-red-600">Hadiya</span>
              </h1>

              <form onSubmit={handlePasswordSubmit} className="space-y-5">
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full rounded-full border border-zinc-200 px-5 py-3.5 pr-12 text-sm font-medium placeholder-zinc-400 focus:border-zinc-400 focus:ring-1 focus:ring-zinc-400 focus:outline-none transition"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 transition"
                    >
                      {showPassword ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      placeholder="Confirm your password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full rounded-full border border-zinc-200 px-5 py-3.5 pr-12 text-sm font-medium placeholder-zinc-400 focus:border-zinc-400 focus:ring-1 focus:ring-zinc-400 focus:outline-none transition"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 transition"
                    >
                      {showConfirmPassword ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
                    </button>
                  </div>
                </div>

                <div className="py-2 space-y-2">
                  {[
                    { label: '8 or more characters', checked: isLengthValid },
                    { label: 'Upper & lower case letters', checked: hasUpperLower },
                    { label: 'At least one number', checked: hasNumber },
                    { label: 'Match with the confirmed password', checked: isMatching },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs font-semibold">
                      <div className={`flex h-4 w-4 items-center justify-center rounded-full border transition-all ${
                        item.checked 
                          ? 'bg-emerald-500 border-emerald-500 text-white' 
                          : 'border-zinc-300 text-zinc-400 bg-zinc-50'
                      }`}>
                        <Check className="h-2.5 w-2.5 stroke-[3.5]" />
                      </div>
                      <span className={item.checked ? 'text-emerald-600 font-bold' : 'text-zinc-500'}>
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>

                <button
                  type="submit"
                  disabled={!allPasswordChecksMet}
                  className={`w-full rounded-full py-4 text-sm font-extrabold uppercase tracking-widest transition shadow-sm ${
                    !allPasswordChecksMet
                      ? 'bg-zinc-100 text-zinc-400 cursor-not-allowed'
                      : 'bg-zinc-950 text-white hover:bg-zinc-800 active:scale-[0.99]'
                  }`}
                >
                  Continue
                </button>
              </form>

              <div className="mt-8 text-center text-xs font-semibold text-zinc-500">
                Already have an account?{' '}
                <Link href="/login" className="text-zinc-900 font-bold hover:underline">
                  Sign In
                </Link>
              </div>
            </div>
          )}

          {/* STEP 4: Profile Details Form with Custom Dropdowns */}
          {step === 'profile' && (
            <div className="w-full max-w-[440px] bg-white rounded-3xl border border-zinc-100 p-8 sm:p-10 shadow-sm relative z-30 font-sans">
              <h1 className="text-2xl font-black text-zinc-900 tracking-tight leading-none mb-8">
                Welcome to <span className="text-red-600">Hadiya</span>
              </h1>

              <form onSubmit={handleProfileSubmit} className="space-y-4">
                {/* Name */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider">
                    Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className={`w-full rounded-full border px-5 py-3.5 text-sm font-medium placeholder-zinc-400 focus:outline-none transition ${
                      nameError
                        ? 'border-red-500 focus:ring-1 focus:ring-red-500 bg-red-50/10'
                        : 'border-zinc-200 focus:border-zinc-400'
                    }`}
                  />
                  {nameError && (
                    <div className="flex items-center gap-1 text-[10px] font-bold text-red-500 mt-1">
                      <AlertTriangle className="h-3 w-3 fill-red-500 text-white" />
                      <span>{nameError}</span>
                    </div>
                  )}
                </div>

                {/* Phone Number with custom flag dropdown */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider">
                    Phone number
                  </label>
                  <div className="flex gap-2 relative" ref={phoneDropdownRef}>
                    <button
                      type="button"
                      onClick={() => setIsPhoneDropdownOpen(!isPhoneDropdownOpen)}
                      className="flex items-center gap-1 rounded-full border border-zinc-200 px-4 py-3 bg-zinc-50 select-none text-sm font-bold text-zinc-700 hover:bg-zinc-100 transition"
                    >
                      <span className="text-base">{selectedPhoneCountry.flag}</span>
                      <span>{selectedPhoneCountry.code}</span>
                      <ChevronDown className="h-3.5 w-3.5 text-zinc-400" />
                    </button>
                    <input
                      type="tel"
                      placeholder="Enter phone number"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      className={`flex-grow rounded-full border px-5 py-3 text-sm font-medium placeholder-zinc-400 focus:outline-none transition ${
                        phoneError
                          ? 'border-red-500 focus:ring-1 focus:ring-red-500 bg-red-50/10'
                          : 'border-zinc-200 focus:border-zinc-400'
                      }`}
                    />

                    {/* Custom Phone Dropdown (Image 3 & 4 mockup style) */}
                    {isPhoneDropdownOpen && (
                      <div className="absolute left-0 top-full mt-2 w-[260px] bg-white rounded-2xl border border-zinc-100 shadow-xl p-3 z-40 space-y-2 animate-fadeIn">
                        <div className="relative">
                          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-400" />
                          <input
                            type="text"
                            placeholder="Search"
                            value={phoneSearchTerm}
                            onChange={(e) => setPhoneSearchTerm(e.target.value)}
                            className="w-full pl-9 pr-4 py-2 text-xs font-semibold bg-zinc-50 border border-zinc-100 rounded-full focus:outline-none focus:bg-white focus:border-zinc-300 transition"
                          />
                        </div>
                        <div className="max-h-[160px] overflow-y-auto space-y-0.5 scrollbar-thin">
                          {filteredPhoneCountries.map((c) => (
                            <button
                              key={c.code}
                              type="button"
                              onClick={() => {
                                setSelectedPhoneCountry(c);
                                setIsPhoneDropdownOpen(false);
                              }}
                              className="w-full flex items-center justify-between px-3 py-2 text-xs font-bold text-zinc-700 rounded-xl hover:bg-zinc-50 transition text-left"
                            >
                              <span className="flex items-center gap-2">
                                <span>{c.flag}</span>
                                <span>{c.name}</span>
                              </span>
                              <span className="flex items-center gap-1.5">
                                <span className="text-zinc-400">{c.code}</span>
                                {selectedPhoneCountry.code === c.code && (
                                  <Check className="h-3.5 w-3.5 text-red-500 stroke-[3]" />
                                )}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                  {phoneError && (
                    <div className="flex items-center gap-1 text-[10px] font-bold text-red-500 mt-1">
                      <AlertTriangle className="h-3 w-3 fill-red-500 text-white" />
                      <span>{phoneError}</span>
                    </div>
                  )}
                </div>

                {/* Country with custom select list */}
                <div className="space-y-1.5 relative" ref={countryDropdownRef}>
                  <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider">
                    Country
                  </label>
                  <button
                    type="button"
                    onClick={() => setIsCountryDropdownOpen(!isCountryDropdownOpen)}
                    className={`w-full flex items-center justify-between rounded-full border px-5 py-3.5 text-sm font-semibold transition bg-white text-left ${
                      countryError
                        ? 'border-red-500 focus:ring-1 focus:ring-red-500 bg-red-50/10'
                        : 'border-zinc-200'
                    } ${selectedCountry ? 'text-zinc-950 font-bold' : 'text-zinc-400'}`}
                  >
                    <span>
                      {selectedCountry 
                        ? PROFILE_COUNTRIES.find(c => c.name.includes(selectedCountry))?.flag + ' ' + selectedCountry
                        : 'Select country'}
                    </span>
                    <ChevronDown className="h-4 w-4 text-zinc-400" />
                  </button>

                  {isCountryDropdownOpen && (
                    <div className="absolute left-0 right-0 top-full mt-1 bg-white rounded-2xl border border-zinc-100 shadow-xl p-2 z-40 space-y-0.5">
                      {PROFILE_COUNTRIES.map((c) => (
                        <button
                          key={c.name}
                          type="button"
                          onClick={() => {
                            setSelectedCountry(c.name.split(' (')[0]);
                            setIsCountryDropdownOpen(false);
                          }}
                          className="w-full flex items-center justify-between px-4 py-2.5 text-xs font-bold text-zinc-700 rounded-xl hover:bg-zinc-50 transition"
                        >
                          <span className="flex items-center gap-2">
                            <span>{c.flag}</span>
                            <span>{c.name}</span>
                          </span>
                          {selectedCountry && c.name.includes(selectedCountry) && (
                            <Check className="h-3.5 w-3.5 text-red-500 stroke-[3]" />
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                  {countryError && (
                    <div className="flex items-center gap-1 text-[10px] font-bold text-red-500 mt-1">
                      <AlertTriangle className="h-3 w-3 fill-red-500 text-white" />
                      <span>{countryError}</span>
                    </div>
                  )}
                </div>

                {/* Gender with custom select list */}
                <div className="space-y-1.5 relative" ref={genderDropdownRef}>
                  <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider">
                    Gender
                  </label>
                  <button
                    type="button"
                    onClick={() => setIsGenderDropdownOpen(!isGenderDropdownOpen)}
                    className={`w-full flex items-center justify-between rounded-full border px-5 py-3.5 text-sm font-semibold transition bg-white text-left ${
                      genderError
                        ? 'border-red-500 focus:ring-1 focus:ring-red-500 bg-red-50/10'
                        : 'border-zinc-200'
                    } ${selectedGender ? 'text-zinc-950 font-bold' : 'text-zinc-400'}`}
                  >
                    <span className="capitalize">{selectedGender || 'Select gender'}</span>
                    <ChevronDown className="h-4 w-4 text-zinc-400" />
                  </button>

                  {isGenderDropdownOpen && (
                    <div className="absolute left-0 right-0 top-full mt-1 bg-white rounded-2xl border border-zinc-100 shadow-xl p-2 z-40 space-y-0.5">
                      {GENDERS.map((g) => (
                        <button
                          key={g}
                          type="button"
                          onClick={() => {
                            setSelectedGender(g.toLowerCase());
                            setIsGenderDropdownOpen(false);
                          }}
                          className="w-full flex items-center justify-between px-4 py-2.5 text-xs font-bold text-zinc-700 rounded-xl hover:bg-zinc-50 transition"
                        >
                          <span>{g}</span>
                          {selectedGender === g.toLowerCase() && (
                            <Check className="h-3.5 w-3.5 text-red-500 stroke-[3]" />
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                  {genderError && (
                    <div className="flex items-center gap-1 text-[10px] font-bold text-red-500 mt-1">
                      <AlertTriangle className="h-3 w-3 fill-red-500 text-white" />
                      <span>{genderError}</span>
                    </div>
                  )}
                </div>

                <div className="pt-2 space-y-3">
                  <button
                    type="submit"
                    className="w-full bg-zinc-950 text-white rounded-full py-4 text-sm font-extrabold uppercase tracking-widest hover:bg-zinc-800 transition active:scale-[0.99] shadow-sm"
                  >
                    Continue
                  </button>

                  <button
                    type="button"
                    onClick={triggerProfileErrorSimulation}
                    className="w-full bg-red-50 text-red-600 border border-red-200 rounded-full py-2.5 text-xs font-bold uppercase tracking-wider hover:bg-red-100 transition"
                  >
                    ⚠️ Simulate Validation Errors
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* STEP 4.5: When's your birthday? (NEW STEP with Custom Calendar Panel Overlay) */}
          {step === 'birthday' && (
            <div className="w-full max-w-[440px] bg-white rounded-3xl border border-zinc-100 p-8 sm:p-10 shadow-sm text-center relative z-30 font-sans">
              <div className="flex justify-center mb-6">
                <div className="relative">
                  <svg 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    className="absolute -top-3 left-[18px] h-7 w-7 text-amber-400 rotate-12 drop-shadow-sm"
                  >
                    <path d="M12 2L4 18H20L12 2Z" fill="#ffb703" stroke="#ffffff" strokeWidth="1.5" />
                    <path d="M7 12H17" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
                    <path d="M9.5 7H14.5" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
                    <circle cx="12" cy="1.5" r="1.5" fill="#d90429" />
                  </svg>

                  <img src="/brand-mascot.png" alt="Hadiya Mascot" className="h-14 w-14 object-contain mx-auto" />
                </div>
              </div>

              <h1 className="text-xl font-black text-zinc-900 tracking-tight leading-none mb-1">
                When's your birthday?
              </h1>
              <p className="text-xs font-semibold text-zinc-400 mb-6">
                Your birthday won't be shown publicly
              </p>

              <form onSubmit={handleBirthdaySubmit} className="space-y-5 relative">
                {/* Birthday Clickable Field */}
                <div className="relative" ref={calendarRef}>
                  <button
                    type="button"
                    onClick={() => setIsCalendarOpen(!isCalendarOpen)}
                    className="w-full flex items-center justify-between rounded-full border border-zinc-200 px-6 py-3.5 text-sm font-semibold focus:outline-none transition text-zinc-700 bg-white hover:bg-zinc-50"
                  >
                    <span>{birthdayText || 'Birthday'}</span>
                    <Calendar className="h-4.5 w-4.5 text-zinc-400" />
                  </button>

                  {/* CUSTOM CALENDAR PANEL (Image 1 & 2 mockup style) */}
                  {isCalendarOpen && (
                    <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-[280px] bg-white rounded-3xl border border-zinc-100 shadow-2xl p-4 z-40 space-y-3">
                      {/* Top Nav header */}
                      <div className="flex items-center justify-between relative border-b border-zinc-50 pb-2">
                        <button
                          type="button"
                          onClick={() => navigateMonth('prev')}
                          className="p-1.5 text-zinc-400 hover:text-zinc-700 rounded-full hover:bg-zinc-50 transition"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        
                        {/* Month / Year Label */}
                        <div className="relative">
                          <button
                            type="button"
                            onClick={() => setIsYearDropdownOpen(!isYearDropdownOpen)}
                            className="flex items-center gap-1 text-[11px] font-extrabold text-zinc-700 uppercase tracking-wider hover:text-zinc-900"
                          >
                            <span>{MONTH_NAMES[calendarMonth]} {calendarYear}</span>
                            <ChevronDown className="h-3 w-3 text-zinc-400" />
                          </button>

                          {/* Custom Year Selector (Image 2 mockup style) */}
                          {isYearDropdownOpen && (
                            <div className="absolute left-1/2 -translate-x-1/2 top-full mt-1.5 w-[90px] bg-white rounded-xl border border-zinc-100 shadow-lg max-h-[140px] overflow-y-auto p-1 z-50 scrollbar-thin">
                              {yearsList.map((y) => (
                                <button
                                  key={y}
                                  type="button"
                                  onClick={() => {
                                    setCalendarYear(y);
                                    setIsYearDropdownOpen(false);
                                  }}
                                  className={`w-full text-center py-1.5 text-[11px] font-bold rounded-lg hover:bg-zinc-50 block transition ${
                                    calendarYear === y 
                                      ? 'text-red-500 bg-red-50/20' 
                                      : 'text-zinc-600'
                                  }`}
                                >
                                  {y}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => navigateMonth('next')}
                          className="p-1.5 text-zinc-400 hover:text-zinc-700 rounded-full hover:bg-zinc-50 transition"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>

                      {/* Day Name headers (Mo Tu We Th Fr Sa Su) */}
                      <div className="grid grid-cols-7 gap-1 justify-items-center">
                        {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((dayName) => (
                          <span key={dayName} className="text-[10px] font-bold text-zinc-400 tracking-wider">
                            {dayName}
                          </span>
                        ))}
                      </div>

                      {/* Calendar Grid cells */}
                      <div className="grid grid-cols-7 gap-y-1 gap-x-1 justify-items-center">
                        {renderCalendarCells()}
                      </div>
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={!birthdayText}
                  className={`w-full rounded-full py-4 text-sm font-extrabold uppercase tracking-widest transition shadow-sm ${
                    !birthdayText
                      ? 'bg-zinc-100 text-zinc-400 cursor-not-allowed'
                      : 'bg-zinc-950 text-white hover:bg-zinc-800 active:scale-[0.99]'
                  }`}
                >
                  Complete sign up
                </button>
              </form>

              <div className="mt-8 text-center text-xs font-semibold text-zinc-500">
                Already have an account?{' '}
                <Link href="/login" className="text-zinc-900 font-bold hover:underline">
                  Sign In
                </Link>
              </div>
            </div>
          )}

          {/* STEP 5: Success State */}
          {step === 'success' && (
            <div className="w-full max-w-[440px] bg-white rounded-3xl border border-zinc-100 p-8 sm:p-10 shadow-sm text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-4">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
              </div>
              <h1 className="text-xl font-black text-zinc-900 tracking-tight leading-none mb-2">
                Registration Complete!
              </h1>
              <p className="text-xs font-medium text-zinc-500 mb-8 max-w-xs mx-auto leading-relaxed">
                Welcome to Hadiya, your profile is complete. Click the button below to browse products.
              </p>
              <button
                onClick={() => router.push('/onboarding')}
                className="w-full bg-zinc-950 text-white rounded-full py-3.5 text-xs font-extrabold uppercase tracking-widest hover:bg-zinc-800 transition"
              >
                Continue to Onboarding
              </button>
            </div>
          )}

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
