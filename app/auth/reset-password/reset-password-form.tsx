"use client";

import { FormEvent, useState, useEffect } from "react";
import { useRouter } from "next/navigation";

import { getSupabaseClient } from "@/lib/supabase/client";

interface ResetPasswordFormProps {
  code?: string;
}

export default function ResetPasswordForm({ code }: ResetPasswordFormProps) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [showPasswords, setShowPasswords] = useState(false);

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
        <div className="w-full space-y-6">
          <div className="space-y-3">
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

          <div className="w-full rounded-[1.75rem] border border-[#d9e3c2] bg-white/92 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.08)] backdrop-blur-sm sm:p-8">
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <label htmlFor="password" className="text-sm font-semibold text-[#35413D]">
                  New password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPasswords ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="Enter a new password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className="w-full rounded-2xl border border-[#d8e2c0] bg-[#f8faf5] py-3 pl-4 pr-12 text-sm text-[#151717] outline-none transition placeholder:text-[#94a3b8] focus:border-[#9FCC3B] focus:bg-white"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPasswords((current) => !current)}
                    aria-label={showPasswords ? "Hide passwords" : "Show passwords"}
                    aria-pressed={showPasswords}
                    className="absolute inset-y-0 right-0 flex items-center justify-center px-4 text-[#5f7f16] transition hover:text-[#35413D]"
                  >
                    {showPasswords ? (
                      <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        className="h-5 w-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M17.94 17.94A10.42 10.42 0 0 1 12 20C7 20 2.73 16.11 1 12c.74-1.76 1.87-3.37 3.29-4.65" />
                        <path d="M10.58 10.58A2 2 0 0 0 12 14a2 2 0 0 0 1.42-.58" />
                        <path d="M9.88 5.09A9.94 9.94 0 0 1 12 4c5 0 9.27 3.89 11 8-1.02 2.42-2.87 4.48-5.12 5.88" />
                        <path d="M1 1l22 22" />
                      </svg>
                    ) : (
                      <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        className="h-5 w-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M2.06 12.22C3.88 7.82 7.9 5 12 5c4.1 0 8.12 2.82 9.94 7.22a1 1 0 0 1 0 .56C20.12 17.18 16.1 20 12 20c-4.1 0-8.12-2.82-9.94-7.22a1 1 0 0 1 0-.56Z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="confirmPassword" className="text-sm font-semibold text-[#35413D]">
                  Confirm new password
                </label>
                <div className="relative">
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showPasswords ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="Re-enter your new password"
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                    className="w-full rounded-2xl border border-[#d8e2c0] bg-[#f8faf5] py-3 pl-4 pr-12 text-sm text-[#151717] outline-none transition placeholder:text-[#94a3b8] focus:border-[#9FCC3B] focus:bg-white"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPasswords((current) => !current)}
                    aria-label={showPasswords ? "Hide passwords" : "Show passwords"}
                    aria-pressed={showPasswords}
                    className="absolute inset-y-0 right-0 flex items-center justify-center px-4 text-[#5f7f16] transition hover:text-[#35413D]"
                  >
                    {showPasswords ? (
                      <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        className="h-5 w-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M17.94 17.94A10.42 10.42 0 0 1 12 20C7 20 2.73 16.11 1 12c.74-1.76 1.87-3.37 3.29-4.65" />
                        <path d="M10.58 10.58A2 2 0 0 0 12 14a2 2 0 0 0 1.42-.58" />
                        <path d="M9.88 5.09A9.94 9.94 0 0 1 12 4c5 0 9.27 3.89 11 8-1.02 2.42-2.87 4.48-5.12 5.88" />
                        <path d="M1 1l22 22" />
                      </svg>
                    ) : (
                      <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        className="h-5 w-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M2.06 12.22C3.88 7.82 7.9 5 12 5c4.1 0 8.12 2.82 9.94 7.22a1 1 0 0 1 0 .56C20.12 17.18 16.1 20 12 20c-4.1 0-8.12-2.82-9.94-7.22a1 1 0 0 1 0-.56Z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>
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
        </div>
      </div>
    </main>
  );
}
