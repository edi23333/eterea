"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      if (!response.ok) {
        const payload = (await response.json()) as { error?: string };
        setError(payload.error || "Could not sign in.");
        return;
      }

      router.push(searchParams.get("next") || "/admin/orders");
      router.refresh();
    } catch {
      setError("Something went wrong.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto w-full max-w-md rounded-sm bg-paper p-8">
      <p className="text-xs uppercase tracking-[0.22em] text-gold">Development access</p>
      <h1 className="mt-3 font-serif text-4xl">Admin login</h1>
      <p className="mt-3 text-sm leading-6 text-muted">
        This password is only for local development. Later it can be replaced with
        Supabase Auth without changing the orders page.
      </p>
      <label className="mt-8 block">
        <span className="text-xs uppercase tracking-[0.16em] text-muted">Password</span>
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="mt-2 w-full rounded-sm border border-ink/10 bg-white px-4 py-3 outline-none focus:border-gold"
        />
      </label>
      {error ? <p className="mt-3 text-sm text-red-700">{error}</p> : null}
      <div className="mt-6">
        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? "Signing in…" : "Sign in"}
        </Button>
      </div>
    </form>
  );
}
