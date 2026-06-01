import type { Metadata } from "next";
import ResetEmailForm from "./reset-email-form";

export const metadata: Metadata = {
  title: "Reset Password | Medex",
  description: "Set a new password for your Medex account.",
};

type ResetEmailPageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

export default async function ResetEmailPage({ searchParams }: ResetEmailPageProps) {
  const resolvedParams = await searchParams;
  const code = typeof resolvedParams?.code === "string" ? resolvedParams.code : undefined;

  return <ResetEmailForm code={code} />;
}