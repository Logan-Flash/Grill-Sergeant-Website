import Link from "next/link";
import { ResetPasswordForm } from "@/components/auth/reset-password-form";

export default function ResetPasswordPage() {
  return (
    <section className="section-wrap">
      <ResetPasswordForm />
      <p className="mt-4 text-center text-sm text-neutral-600">
        After updating, <Link href="/login" className="font-semibold text-ember-700">sign in here</Link>.
      </p>
    </section>
  );
}