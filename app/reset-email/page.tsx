import { redirect } from "next/navigation";

type ResetEmailPageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

export default async function ResetEmailPage({ searchParams }: ResetEmailPageProps) {
  const resolvedParams = await searchParams;
  const query = new URLSearchParams();

  for (const [key, value] of Object.entries(resolvedParams ?? {})) {
    if (Array.isArray(value)) {
      for (const item of value) {
        if (typeof item === "string" && item.length > 0) {
          query.append(key, item);
        }
      }

      continue;
    }

    if (typeof value === "string" && value.length > 0) {
      query.set(key, value);
    }
  }

  const queryString = query.toString();
  redirect(queryString ? `/auth/reset-password?${queryString}` : "/auth/reset-password");
}