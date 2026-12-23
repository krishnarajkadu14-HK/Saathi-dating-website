import { FormEvent, useState } from 'react';
import { BrandMark, Icon } from '../components/Common';
import type { AuthMode } from '../types';

interface AuthScreenProps {
  initialMode: AuthMode;
  defaultEmail: string;
  onBackHome: () => void;
  onLoginSuccess: (email: string) => void;
  onSignupSuccess: (name: string, email: string) => void;
  onOpenLegal: (topic: 'Privacy' | 'Terms' | 'Safety') => void;
}

export function AuthScreen({
  initialMode,
  defaultEmail,
  onBackHome,
  onLoginSuccess,
  onSignupSuccess,
  onOpenLegal,
}: AuthScreenProps) {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState(defaultEmail);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [resetSent, setResetSent] = useState(false);

  const isSignup = mode === 'signup';

  const handleSwitchMode = (next: AuthMode) => {
    setMode(next);
    setError('');
    setResetSent(false);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    if (isSignup) {
      const trimmedName = name.trim() || 'Maya Lin';
      onSignupSuccess(trimmedName, trimmedEmail);
    } else {
      onLoginSuccess(trimmedEmail);
    }
  };

  const handleGoogleContinue = () => {
    if (isSignup) {
      onSignupSuccess(name.trim() || 'Maya Lin', email.trim() || 'maya.lin@example.com');
    } else {
      onLoginSuccess(email.trim() || 'maya.lin@example.com');
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-light-surface text-light-on-surface px-gutter-md py-gutter-lg sm:px-gutter-lg">
      {/* Minimal Header */}
      <header className="mx-auto w-full max-w-5xl flex items-center justify-between">
        <BrandMark onClick={onBackHome} />
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
        >
          <Icon name="arrow_back" className="text-title-md" />
          <span>Back to home</span>
        </button>
      </header>

      {/* Centered Auth Card */}
      <main className="mx-auto w-full max-w-md my-gutter-xl">
        <div className="rounded-xl border border-light-outline-variant/60 bg-light-surface-container-lowest p-gutter-lg sm:p-gutter-xl shadow-sm">
          {/* Auth Mode Switcher */}
          <div className="mb-gutter-lg grid grid-cols-2 rounded-full bg-light-surface-container-low p-1" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={!isSignup}
              onClick={() => handleSwitchMode('login')}
              className={`rounded-full py-2.5 font-label text-label-lg transition-colors duration-state-change cursor-pointer ${
                !isSignup
                  ? 'bg-light-surface-container-lowest text-light-on-surface shadow-sm'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              Login
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={isSignup}
              onClick={() => handleSwitchMode('signup')}
              className={`rounded-full py-2.5 font-label text-label-lg transition-colors duration-state-change cursor-pointer ${
                isSignup
                  ? 'bg-light-surface-container-lowest text-light-on-surface shadow-sm'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              Sign Up
            </button>
          </div>

          <div className="mb-gutter-lg text-center">
            <h1 className="font-headline text-headline-md text-light-on-surface mb-gutter-xs">
              {isSignup ? 'Create Your Account' : 'Welcome Back'}
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {isSignup
                ? 'Begin your journey toward something real and lasting.'
                : 'Sign in to continue your conversations and curated matches.'}
            </p>
          </div>

          {/* Google Sign-In */}
          <button
            type="button"
            onClick={handleGoogleContinue}
            className="w-full inline-flex items-center justify-center gap-gutter-sm rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-gutter-lg py-3 font-label text-label-lg text-light-on-surface transition-colors duration-state-change hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary cursor-pointer"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
              />
            </svg>
            <span>Continue with Google</span>
          </button>

          <div className="my-gutter-lg flex items-center gap-gutter-md">
            <div className="h-px flex-1 bg-light-outline-variant/60" />
            <span className="font-label text-label-md text-light-on-surface-variant">or with email</span>
            <div className="h-px flex-1 bg-light-outline-variant/60" />
          </div>

          <form className="flex flex-col gap-gutter-md" onSubmit={handleSubmit}>
            {isSignup && (
              <label className="flex w-full flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">Full name</span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Maya Lin"
                  className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-3 text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                />
              </label>
            )}

            <label className="flex w-full flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">Email address</span>
              <div className="relative flex items-center">
                <Icon
                  name="mail"
                  className="absolute left-3.5 text-light-on-surface-variant text-title-md pointer-events-none"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="maya.lin@example.com"
                  inputMode="email"
                  className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest pl-10 pr-gutter-md py-3 text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                />
              </div>
            </label>

            <label className="flex w-full flex-col gap-gutter-xs">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-md text-light-on-surface">Password</span>
                {!isSignup && (
                  <button
                    type="button"
                    onClick={() => setResetSent(true)}
                    className="font-label text-label-md text-light-primary hover:underline cursor-pointer"
                  >
                    Forgot password?
                  </button>
                )}
              </div>
              <div className="relative flex items-center">
                <Icon
                  name="lock"
                  className="absolute left-3.5 text-light-on-surface-variant text-title-md pointer-events-none"
                />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete={isSignup ? 'new-password' : 'current-password'}
                  placeholder="Enter your password"
                  className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest pl-10 pr-11 py-3 text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                />
                <button
                  type="button"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 inline-flex h-8 w-8 items-center justify-center rounded-full text-light-on-surface-variant hover:bg-light-surface-container-low cursor-pointer"
                >
                  <Icon name={showPassword ? 'visibility_off' : 'visibility'} className="text-title-md" />
                </button>
              </div>
            </label>

            {error && (
              <p className="rounded-sm bg-light-error-container px-3 py-2 font-body text-body-md text-light-on-error-container">
                {error}
              </p>
            )}

            {resetSent && (
              <p className="rounded-sm bg-blush-tint px-3 py-2 font-body text-body-md text-light-primary">
                A password reset link has been sent to {email || 'your email'}.
              </p>
            )}

            <button
              type="submit"
              className="mt-gutter-sm w-full inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary px-gutter-lg py-3.5 text-light-on-primary font-label text-label-lg transition-colors duration-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer"
            >
              {isSignup ? 'Create Account' : 'Sign In to LOVORA'}
            </button>
          </form>

          <p className="mt-gutter-lg text-center font-label text-label-md text-light-on-surface-variant">
            By continuing, you agree to LOVORA’s{' '}
            <button
              type="button"
              onClick={() => onOpenLegal('Terms')}
              className="text-light-on-surface underline cursor-pointer"
            >
              Terms
            </button>{' '}
            and{' '}
            <button
              type="button"
              onClick={() => onOpenLegal('Privacy')}
              className="text-light-on-surface underline cursor-pointer"
            >
              Privacy Policy
            </button>
            .
          </p>
        </div>
      </main>

      <footer className="mx-auto w-full max-w-5xl text-center">
        <p className="font-label text-label-md text-light-on-surface-variant">
          © 2026 LOVORA. Built for meaningful relationships.
        </p>
      </footer>
    </div>
  );
}
