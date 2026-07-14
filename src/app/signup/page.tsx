import Link from "next/link";
import { SignupForm } from "@/components/auth/signup-form";

export default function SignupPage() {
  return (
    <section className="section-wrap">
      <SignupForm />
      <p className="mt-4 text-center text-sm text-neutral-600">
        Already have an account? <Link href="/login" className="font-semibold text-ember-700">Log in</Link>
      </p>
    </section>
  );
}
