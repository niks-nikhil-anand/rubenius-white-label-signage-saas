import { AuthShell } from "@/components/root/auth-shell";
import { VerifyEmailCard } from "@/components/root/verify-email-card";

export const metadata = {
  title: "Verify your email — Rubenius",
};

export default async function VerifyEmailPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string }>;
}) {
  const { email } = await searchParams;

  return (
    <AuthShell
      switchPrompt="Wrong account?"
      switchLabel="Sign in instead"
      switchHref="/login"
    >
      <div className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight text-white">
          Verify your email
        </h2>
        <p className="mt-1.5 text-sm text-slate-400">
          One last step before your workspace is ready.
        </p>
      </div>
      <VerifyEmailCard email={email} />
    </AuthShell>
  );
}
