import type { Metadata } from "next";

import ResetPasswordForm from "./reset-password-form";

export const metadata: Metadata = {
  title: "Reset Password | Medex",
  description: "Set a new password for your Medex account.",
};

type PageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

export default async function ResetPasswordPage({ searchParams }: PageProps) {
  const resolvedParams = await searchParams;
  const code = typeof resolvedParams?.code === "string" ? resolvedParams.code : undefined;

  return <ResetPasswordForm code={code} />;
}
