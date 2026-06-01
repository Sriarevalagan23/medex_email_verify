import { redirect } from "next/navigation";

export default function ResetEmailPage() {
  redirect("/auth/reset-password");
}