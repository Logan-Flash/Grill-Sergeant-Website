"use client";

import { FormEvent, useState } from "react";
import { createClient } from "@/lib/supabase/browser";
import { PasswordInput } from "@/components/auth/password-input";
import { sanitizeEmailInput, sanitizeTextInput } from "@/lib/form-sanitize";

export function SignupForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);

    const formData = new FormData(event.currentTarget);
    const fullName = sanitizeTextInput(String(formData.get("fullName") ?? ""));
    const email = sanitizeEmailInput(String(formData.get("email") ?? ""));
    const password = String(formData.get("password") ?? "");

    const supabase = createClient();

    const { error: signUpError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName },
      },
    });

    setLoading(false);

    if (signUpError) {
      setError(signUpError.message);
      return;
    }

    setMessage("Account created. Check your email to confirm your account.");
  }

  return (
    <form onSubmit={handleSubmit} className="card mx-auto w-full max-w-md space-y-4">
      <h1 className="text-3xl font-bold">Create your account</h1>
      <p className="text-sm text-neutral-600">Use this to manage future bookings and updates.</p>

      <label className="block text-sm font-medium">
        Full name
        <input name="fullName" type="text" required className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2" />
      </label>

      <label className="block text-sm font-medium">
        Email
        <input name="email" type="email" required className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2" />
      </label>

      <PasswordInput name="password" label="Password" required minLength={8} autoComplete="new-password" />

      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      {message ? <p className="text-sm text-emerald-700">{message}</p> : null}

      <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-70">
        {loading ? "Creating account..." : "Sign up"}
      </button>
    </form>
  );
}
