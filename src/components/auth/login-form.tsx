"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/browser";
import { PasswordInput } from "@/components/auth/password-input";
import { sanitizeEmailInput } from "@/lib/form-sanitize";

type LoginFormProps = {
  nextPath?: string;
};

export function LoginForm({ nextPath }: LoginFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(event.currentTarget);
    const email = sanitizeEmailInput(String(formData.get("email") ?? ""));
    const password = String(formData.get("password") ?? "");

    const supabase = createClient();
    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });

    setLoading(false);

    if (signInError) {
      setError(signInError.message);
      return;
    }

    const next = nextPath || "/dashboard";
    router.push(next);
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="card mx-auto w-full max-w-md space-y-4">
      <h1 className="text-3xl font-bold">Welcome back</h1>
      <p className="text-sm text-neutral-600">Log in to manage your requests and profile.</p>

      <label className="block text-sm font-medium">
        Email
        <input name="email" type="email" required className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2" />
      </label>

      <PasswordInput name="password" label="Password" required autoComplete="current-password" />

      {error ? <p className="text-sm text-red-600">{error}</p> : null}

      <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-70">
        {loading ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
}
