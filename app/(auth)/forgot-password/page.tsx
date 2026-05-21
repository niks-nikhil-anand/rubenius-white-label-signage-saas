import { AuthShell } from "@/components/root/auth-shell";
import { ForgotPasswordForm } from "@/components/root/forgot-password-form";

export const metadata = {
  title: "Reset password — Rubenius",
};

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      switchPrompt="Remembered it?"
      switchLabel="Sign in"
      switchHref="/login"
    >
      <div className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight text-white">
          Reset your password
        </h2>
        <p className="mt-1.5 text-sm text-slate-400">
          Enter your work email and we&apos;ll send you a secure link to choose a new
          password.
        </p>
      </div>
      <ForgotPasswordForm />
    </AuthShell>
  );
}
