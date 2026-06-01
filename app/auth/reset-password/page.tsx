import type { Metadata } from "next";

import ResetPasswordForm from "./reset-password-form";

export const metadata: Metadata = {
  title: "Reset Password | Medex",
  description: "Set a new password for your Medex account.",
};

export default function ResetPasswordPage() {
  return <ResetPasswordForm />;
}
