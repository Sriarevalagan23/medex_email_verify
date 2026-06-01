import Link from "next/link";

export default function PasswordResetSuccessPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-white text-[#151717]">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[-7rem] top-[-6rem] h-72 w-72 rounded-full bg-[#C0E285]/28 blur-3xl" />
        <div className="absolute right-[-6rem] top-24 h-80 w-80 rounded-full bg-[#9FCC3B]/12 blur-3xl" />
        <div className="absolute bottom-[-8rem] left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[#EAF0E8]/80 blur-3xl" />
      </div>

      <div className="relative mx-auto flex min-h-screen w-full max-w-3xl items-center px-6 py-12 sm:px-10 lg:px-12">
        <section className="flex w-full flex-col gap-8">
          <div className="inline-flex items-center gap-2 self-start rounded-full border border-[#9FCC3B]/20 bg-[#9FCC3B]/12 px-4 py-2 text-sm font-semibold text-[#35413D]">
            Password Updated
          </div>

          <div className="space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#9FCC3B]">Success</p>
            <h1 className="max-w-[14ch] text-4xl font-semibold tracking-[-0.04em] text-[#151717] sm:text-5xl lg:text-6xl">
              Your password is ready
            </h1>
            <p className="max-w-xl text-base leading-7 text-[#4b5563] sm:text-lg">
              Your Medex password has been updated successfully. You can now sign in with the new password.
            </p>
          </div>

          <div className="rounded-[1.5rem] border border-[#9FCC3B]/35 bg-gradient-to-br from-[#9FCC3B]/20 via-[#9FCC3B]/12 to-white/[0.03] p-5 shadow-[0_18px_40px_rgba(0,0,0,0.08)]">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#5f7f16]">Next steps</p>
            <ol className="mt-4 space-y-4 text-sm leading-6 text-[#374151]">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#9FCC3B] text-xs font-bold text-[#0D1C1A]">1</span>
                <span>Return to the Medex login screen.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#9FCC3B] text-xs font-bold text-[#0D1C1A]">2</span>
                <span>Sign in with your new password.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#9FCC3B] text-xs font-bold text-[#0D1C1A]">3</span>
                <span>Continue using your Medex account.</span>
              </li>
            </ol>

            <div className="mt-6">
              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-2xl bg-[#9FCC3B] px-4 py-3 text-sm font-semibold text-[#0D1C1A] transition hover:bg-[#8cbc27]"
              >
                Back to home
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}