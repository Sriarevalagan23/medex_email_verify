"use client";

import { FormEvent, useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { getSupabaseClient } from "@/lib/supabase/client";

interface ResetEmailFormProps {
  code?: string;
}

export default function ResetEmailForm({ code }: ResetEmailFormProps) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [isSessionLoading, setIsSessionLoading] = useState(true);
  const [isLinkInvalid, setIsLinkInvalid] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  useEffect(() => {
    const supabase = getSupabaseClient();

    // Subscribe to auth state changes to catch sessions established asynchronously (e.g. hash detection)
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (session && session.user) {
        setUserEmail(session.user.email ?? null);
        setIsSessionLoading(false);
      } else {
        setUserEmail(null);
      }
    });

    async function handleExchange() {
      try {
        if (code) {
          setIsSessionLoading(true);
          const { data: { session } } = await supabase.auth.getSession();
          let currentSession = session;

          if (!currentSession) {
            const { data, error } = await supabase.auth.exchangeCodeForSession(code);
            if (error) {
              setErrorMessage("Your password reset link is invalid or has expired.");
              setIsLinkInvalid(true);
              setIsSessionLoading(false);
            } else {
              currentSession = data.session;
            }
          }

          if (currentSession && currentSession.user) {
            setUserEmail(currentSession.user.email ?? null);
            setIsSessionLoading(false);
          }
        } else {
          const { data: { session } } = await supabase.auth.getSession();
          if (session && session.user) {
            setUserEmail(session.user.email ?? null);
          }
          setIsSessionLoading(false);
        }
      } catch (err: any) {
        setErrorMessage("An error occurred. Please try again.");
        setIsLinkInvalid(true);
        setIsSessionLoading(false);
      }
    }
    
    handleExchange();

    return () => {
      subscription.unsubscribe();
    };
  }, [code]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);

    if (!password || !confirmPassword) {
      setErrorMessage("Enter and confirm your new password.");
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }

    setIsSubmitting(true);

    const supabase = getSupabaseClient();
    const { error } = await supabase.auth.updateUser({
      password,
    });

    setIsSubmitting(false);

    if (error) {
      setErrorMessage(error.message);
      return;
    }

    router.push("/password-reset-success");
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f8faf5] text-[#151717]">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[-8rem] top-[-6rem] h-80 w-80 rounded-full bg-[#C0E285]/30 blur-3xl" />
        <div className="absolute right-[-7rem] top-20 h-96 w-96 rounded-full bg-[#9FCC3B]/14 blur-3xl" />
        <div className="absolute bottom-[-10rem] left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-white/85 blur-3xl" />
      </div>

      <div className="relative mx-auto flex min-h-screen w-full max-w-3xl items-center px-6 py-12 sm:px-10 lg:px-12">
        <section className="grid w-full gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="space-y-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-[#9FCC3B]/20 bg-[#9FCC3B]/12 px-4 py-2 text-sm font-semibold text-[#35413D] transition hover:border-[#9FCC3B]/35 hover:bg-[#9FCC3B]/18"
            >
              Back to verification
            </Link>

            <div className="space-y-4">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#9FCC3B]">Account Recovery</p>
              <h1 className="max-w-[12ch] text-4xl font-semibold tracking-[-0.04em] text-[#151717] sm:text-5xl lg:text-6xl">
                Set a new password
              </h1>
              <p className="max-w-xl text-base leading-7 text-[#4b5563] sm:text-lg">
                Enter a new password for your Medex account to finish the reset flow and continue to the success screen.
              </p>
              {userEmail && (
                <div className="inline-flex items-center gap-2 rounded-full border border-[#9FCC3B]/30 bg-[#9FCC3B]/8 px-3.5 py-1 text-sm font-medium text-[#35413D]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#9FCC3B] animate-pulse" />
                  Resetting password for: <span className="font-semibold">{userEmail}</span>
                </div>
              )}
            </div>

            <div className="rounded-[1.5rem] border border-[#9FCC3B]/20 bg-white/80 p-5 shadow-[0_18px_40px_rgba(0,0,0,0.06)] backdrop-blur-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#5f7f16]">What happens next</p>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-[#374151]">
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#9FCC3B] text-xs font-bold text-[#0D1C1A]">1</span>
                  <span>You type your new password twice.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#9FCC3B] text-xs font-bold text-[#0D1C1A]">2</span>
                  <span>We update your Supabase auth password.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#9FCC3B] text-xs font-bold text-[#0D1C1A]">3</span>
                  <span>You land on the success screen.</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-[#d9e3c2] bg-white/92 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.08)] backdrop-blur-sm sm:p-8">
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <label htmlFor="password" className="text-sm font-semibold text-[#35413D]">
                  New password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  placeholder="Enter a new password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="w-full rounded-2xl border border-[#d8e2c0] bg-[#f8faf5] px-4 py-3 text-sm text-[#151717] outline-none transition placeholder:text-[#94a3b8] focus:border-[#9FCC3B] focus:bg-white"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="confirmPassword" className="text-sm font-semibold text-[#35413D]">
                  Confirm new password
                </label>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  placeholder="Re-enter your new password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  className="w-full rounded-2xl border border-[#d8e2c0] bg-[#f8faf5] px-4 py-3 text-sm text-[#151717] outline-none transition placeholder:text-[#94a3b8] focus:border-[#9FCC3B] focus:bg-white"
                />
              </div>

              {!isSessionLoading && !userEmail ? (
                 <div className="rounded-2xl border border-[#f2b8b5] bg-[#fff5f5] px-4 py-3 text-sm leading-6 text-[#9f1239]">
                   No active recovery session found. Please click the reset link in your email or request a new one from the app or website.
                 </div>
               ) : errorMessage ? (
                 <div className="rounded-2xl border border-[#f2b8b5] bg-[#fff5f5] px-4 py-3 text-sm leading-6 text-[#9f1239]">
                   {errorMessage}
                 </div>
               ) : null}

              <div className="rounded-2xl border border-dashed border-[#c9d6a0] bg-[#f7fbf0] px-4 py-3 text-sm leading-6 text-[#55635c]">
                This uses <span className="font-semibold">supabase.auth.updateUser({"{"} password {"}"})</span> and then routes to the success screen.
              </div>

              <button
                type="submit"
                disabled={isSubmitting || isSessionLoading || !userEmail}
                className="inline-flex w-full items-center justify-center rounded-2xl bg-[#9FCC3B] px-4 py-3 text-sm font-semibold text-[#0D1C1A] transition hover:bg-[#8cbc27] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSessionLoading
                  ? "Verifying reset link..."
                  : isSubmitting
                  ? "Updating password..."
                  : "Update password"}
              </button>
            </form>
          </div>
        </section>
      </div>
    </main>
  );
}