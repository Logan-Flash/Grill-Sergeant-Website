"use client";

import { useState } from "react";

type PasswordInputProps = {
  name: string;
  label: string;
  required?: boolean;
  minLength?: number;
  autoComplete?: string;
};

export function PasswordInput({ name, label, required = false, minLength, autoComplete }: PasswordInputProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <label className="block text-sm font-medium">
      {label}
      <div className="relative mt-1">
        <input
          name={name}
          type={showPassword ? "text" : "password"}
          required={required}
          minLength={minLength}
          autoComplete={autoComplete}
          className="w-full rounded-lg border border-neutral-300 px-3 py-2 pr-11"
        />
        <button
          type="button"
          onClick={() => setShowPassword((current) => !current)}
          aria-label={showPassword ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`}
          className="absolute inset-y-0 right-0 flex items-center px-3 text-neutral-500 transition hover:text-neutral-800"
        >
          {showPassword ? <EyeOffIcon /> : <EyeIcon />}
        </button>
      </div>
    </label>
  );
}

function EyeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-none stroke-current stroke-2">
      <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function EyeOffIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-none stroke-current stroke-2">
      <path d="M3 3l18 18" />
      <path d="M10.6 10.6A3 3 0 0 0 12 15a3 3 0 0 0 2.4-1.2" />
      <path d="M9.9 5.1A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a18.2 18.2 0 0 1-4.1 4.8" />
      <path d="M6.6 6.6C3.9 8.6 2 12 2 12s3.5 7 10 7a10.4 10.4 0 0 0 3.4-.6" />
    </svg>
  );
}