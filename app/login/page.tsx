'use client';

import * as React from 'react';
import { useState, useId, useEffect } from 'react';
import { Slot } from '@radix-ui/react-slot';
import * as LabelPrimitive from '@radix-ui/react-label';
import { cva, type VariantProps } from 'class-variance-authority';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import Link from 'next/link';
import Image from 'next/image';
import { supabase } from '@/lib/supabaseClient';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface TypewriterProps {
  text: string | string[];
  speed?: number;
  cursor?: string;
  loop?: boolean;
  deleteSpeed?: number;
  delay?: number;
  className?: string;
}

export function Typewriter({
  text,
  speed = 100,
  cursor = '|',
  loop = false,
  deleteSpeed = 50,
  delay = 1500,
  className,
}: TypewriterProps) {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [textArrayIndex, setTextArrayIndex] = useState(0);

  const textArray = Array.isArray(text) ? text : [text];
  const currentText = textArray[textArrayIndex] || '';

  useEffect(() => {
    if (!currentText) return;

    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (currentIndex < currentText.length) {
            setDisplayText((prev) => prev + currentText[currentIndex]);
            setCurrentIndex((prev) => prev + 1);
          } else if (loop) {
            setTimeout(() => setIsDeleting(true), delay);
          }
        } else {
          if (displayText.length > 0) {
            setDisplayText((prev) => prev.slice(0, -1));
          } else {
            setIsDeleting(false);
            setCurrentIndex(0);
            setTextArrayIndex((prev) => (prev + 1) % textArray.length);
          }
        }
      },
      isDeleting ? deleteSpeed : speed
    );

    return () => clearTimeout(timeout);
  }, [
    currentIndex,
    isDeleting,
    currentText,
    loop,
    speed,
    deleteSpeed,
    delay,
    displayText,
    text,
    textArrayIndex,
  ]);

  return (
    <span className={className}>
      {displayText}
      <span className="animate-pulse">{cursor}</span>
    </span>
  );
}

const labelVariants = cva(
  'text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70'
);

const Label = React.forwardRef<
  React.ElementRef<typeof LabelPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root> &
    VariantProps<typeof labelVariants>
>(({ className, ...props }, ref) => (
  <LabelPrimitive.Root
    ref={ref}
    className={cn(labelVariants(), className)}
    {...props}
  />
));
Label.displayName = LabelPrimitive.Root.displayName;

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200',
        destructive:
          'bg-destructive text-destructive-foreground hover:bg-destructive/90',
        outline:
          'border border-input dark:border-input/50 bg-background hover:bg-accent hover:text-accent-foreground',
        secondary:
          'bg-secondary text-secondary-foreground hover:bg-secondary/80',
        ghost: 'hover:bg-accent hover:text-accent-foreground',
        link: 'text-primary-foreground/60 underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-9 rounded-md px-3',
        lg: 'h-12 rounded-md px-6',
        icon: 'h-8 w-8',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    );
  }
);
Button.displayName = 'Button';

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<'input'>>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          'flex h-10 w-full rounded-lg border border-input dark:border-input/50 bg-background px-3 py-3 text-sm text-foreground shadow-sm shadow-black/5 transition-shadow placeholder:text-muted-foreground/70 focus-visible:bg-accent focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50',
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = 'Input';

export interface PasswordInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

const PasswordInput = React.forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ className, label, ...props }, ref) => {
    const id = useId();
    const [showPassword, setShowPassword] = useState(false);
    const togglePasswordVisibility = () => setShowPassword((prev) => !prev);
    return (
      <div className="grid w-full items-center gap-2">
        {label && <Label htmlFor={id}>{label}</Label>}
        <div className="relative">
          <Input
            id={id}
            type={showPassword ? 'text' : 'password'}
            className={cn('pe-10', className)}
            ref={ref}
            {...props}
          />
          <button
            type="button"
            onClick={togglePasswordVisibility}
            className="absolute inset-y-0 end-0 flex h-full w-10 items-center justify-center text-muted-foreground/80 transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? (
              <EyeOff className="size-4" aria-hidden="true" />
            ) : (
              <Eye className="size-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    );
  }
);
PasswordInput.displayName = 'PasswordInput';

function SignInForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [needsVerification, setNeedsVerification] = useState(false);
  const [resendSuccess, setResendSuccess] = useState<string | null>(null);
  const [resendLoading, setResendLoading] = useState(false);
  const searchParams = useSearchParams();

  useEffect(() => {
    if (searchParams?.get('error')) setError('Login failed. Please try again.');
  }, [searchParams]);

  const handleSignIn = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    setNeedsVerification(false);
    setResendSuccess(null);

    const { error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      if (error.message.includes('Email not confirmed')) {
        setError('Please verify your email before logging in.');
        setNeedsVerification(true);
      } else {
        setError(error.message);
      }
      setLoading(false);
      return;
    }

    await supabase.auth.getSession();
    window.location.href = '/evaluate';
  };

  const handleGoogleLogin = async () => {
    if (googleLoading) return;
    setGoogleLoading(true);
    const redirectUrl = process.env.NODE_ENV === 'production'
      ? 'https://eval-mind-ai.vercel.app/auth/callback'
      : 'http://localhost:3000/auth/callback';

    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: redirectUrl },
    });
  };

  const handleResend = async () => {
    if (!email) return;
    setResendLoading(true);
    setError(null);
    setResendSuccess(null);

    const { error } = await supabase.auth.resend({ type: 'signup', email });
    if (error) setError(error.message);
    else {
      setResendSuccess('Verification email resent.');
      setNeedsVerification(false);
    }
    setResendLoading(false);
  };

  return (
    <form onSubmit={handleSignIn} autoComplete="on" className="flex flex-col gap-8">
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="text-2xl font-bold text-white">Sign in to your account</h1>
        <p className="text-sm text-white/70">Enter your email below to sign in</p>
      </div>
      <div className="grid gap-6">
        <div className="grid gap-3">
          <Label htmlFor="email" className="text-white">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="m@example.com"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-full bg-white text-zinc-900 placeholder:text-muted-foreground px-6 h-11"
          />
        </div>
        <PasswordInput
          name="password"
          label="Password"
          required
          autoComplete="current-password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="rounded-full bg-white text-zinc-900 placeholder:text-muted-foreground px-6 h-11"
        />
        {error && !needsVerification && (
          <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-600">
            {error}
          </div>
        )}
        {resendSuccess && (
          <div className="rounded-lg border border-green-500/20 bg-green-500/10 p-3 text-sm text-green-600">
            {resendSuccess}
          </div>
        )}
        <Button type="submit" disabled={loading} className="mt-2 w-full rounded-full bg-white text-zinc-900">
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          {loading ? 'Signing In...' : 'Sign In'}
        </Button>
        {needsVerification && (
          <Button type="button" onClick={handleResend} disabled={resendLoading} variant="outline">
            {resendLoading ? 'Resending...' : 'Resend verification email'}
          </Button>
        )}
      </div>
    </form>
  );
}

function AuthFormContainer() {
  const [isSignIn, setIsSignIn] = useState(true);
  const [googleLoading, setGoogleLoading] = useState(false);

  const handleGoogleLogin = async () => {
    if (googleLoading) return;
    setGoogleLoading(true);
    const redirectUrl = process.env.NODE_ENV === 'production'
      ? 'https://eval-mind-ai.vercel.app/auth/callback'
      : 'http://localhost:3000/auth/callback';

    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: redirectUrl },
    });
  };

  return (
    <div className="mx-auto w-full max-w-md gap-6 px-4 sm:px-0">
      {isSignIn ? <SignInForm /> : null}

      <div className="flex items-center gap-3">
        <hr className="flex-1 border-t border-white/20" />
        <span className="text-sm text-white/80">Or continue with</span>
        <hr className="flex-1 border-t border-white/20" />
      </div>

      <Button
        variant="outline"
        type="button"
        onClick={handleGoogleLogin}
        disabled={googleLoading}
        className="w-full rounded-full justify-center bg-white/95 text-zinc-900 border-white/20"
      >
        {googleLoading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <img
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            alt="Google icon"
            className="mr-2 h-4 w-4"
          />
        )}
        {googleLoading ? 'Connecting...' : 'Continue with Google'}
      </Button>

      <p className="text-center text-sm text-white/80">
        New to EvalMind?{' '}
        <Link href="/signup" className="font-semibold text-white hover:text-orange-400">
          Create an account
        </Link>
      </p>
    </div>
  );
}

const defaultSignInContent = {
  image: {
    src: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
    alt: 'A beautiful interior design for sign-in',
  },
  quote: {
    text: 'Welcome Back! Your learning journey continues with smarter feedback.',
    author: 'EvalMind AI',
  },
};

function LoginPage() {
  return (
    <div className="app-shell flex min-h-screen items-center justify-center bg-white dark:bg-zinc-950 py-12 px-4">
      <style>{`
        input[type="password"]::-ms-reveal,
        input[type="password"]::-ms-clear {
          display: none;
        }
      `}</style>

      <div className="w-full max-w-5xl overflow-hidden rounded-2xl border border-zinc-200 bg-white/70 shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-zinc-900/60 grid grid-cols-1 lg:grid-cols-2">
        <div className="p-6 sm:p-8 flex flex-col justify-center bg-zinc-900 rounded-l-2xl text-white">
          <div className="mb-6 flex items-center gap-3">
            <Link href="/" className="flex items-center gap-3 rounded-full px-2 py-1 transition-colors hover:bg-white/5">
              <Image src="/logo.jpeg" alt="EvalMind AI" width={40} height={40} className="h-10 w-10 rounded-full object-cover" />
              <span className="text-lg font-semibold text-white">EvalMind</span>
            </Link>
          </div>

          <div className="w-full">
            <AuthFormContainer />
          </div>
        </div>

        <div className="hidden lg:block relative bg-cover bg-center" style={{ backgroundImage: `url(${defaultSignInContent.image.src})` }}>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-r-2xl" />
          <div className="relative z-10 flex h-full items-end p-6">
            <blockquote className="w-full text-left text-white">
              <p className="mb-2 text-base sm:text-lg font-medium">"
                <Typewriter key={defaultSignInContent.quote.text} text={defaultSignInContent.quote.text} speed={60} />
              "</p>
              <cite className="block text-xs sm:text-sm font-light opacity-80">— {defaultSignInContent.quote.author}</cite>
            </blockquote>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoginPageWrapper() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-orange-500" />
        </div>
      }
    >
      <LoginPage />
    </Suspense>
  );
}
