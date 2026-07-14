import Link from "next/link";
import { LoginForm } from "@/components/auth/login-form";

type LoginPageProps = {
  searchParams: Promise<{ next?: string }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;

  return (
    <section className="section-wrap">
      <LoginForm nextPath={params.next} />
      <p className="mt-3 text-center text-sm text-neutral-600">
        <Link href="/forgot-password" className="font-semibold text-ember-700">Forgot your password?</Link>
      </p>
      <p className="mt-4 text-center text-sm text-neutral-600">
        New here? <Link href="/signup" className="font-semibold text-ember-700">Create an account</Link>
      </p>
    </section>
  );
}
