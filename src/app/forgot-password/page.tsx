import Link from "next/link";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";

export default function ForgotPasswordPage() {
  return (
    <section className="section-wrap">
      <ForgotPasswordForm />
      <p className="mt-4 text-center text-sm text-neutral-600">
        Remembered it? <Link href="/login" className="font-semibold text-ember-700">Back to login</Link>
      </p>
    </section>
  );
}