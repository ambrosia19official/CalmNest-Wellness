"use client";

import { useActionState, useEffect, useState } from "react";
import { login } from "@/app/admin/actions";

export default function AdminLoginPage() {
  const [state, formAction, pending] = useActionState(login, null);
  const [showDialog, setShowDialog] = useState(false);

  // Show dialog whenever a new error arrives
  useEffect(() => {
    if (state?.error) setShowDialog(true);
  }, [state]);

  return (
    <div className="min-h-screen bg-neutral-50 flex items-center justify-center px-4">
      <div className="w-full max-w-sm">

        {/* Logo */}
        <div className="text-center mb-8">
          <span className="text-3xl">🌿</span>
          <h1 className="text-xl font-bold text-neutral-900 mt-2">CalmNest Wellness</h1>
          <p className="text-sm text-neutral-400 mt-1">Admin Portal</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-8">
          <h2 className="text-lg font-semibold text-neutral-800 mb-6">Sign in to continue</h2>

          <form action={formAction} className="flex flex-col gap-4">
            <div>
              <label className="label">Email Address</label>
              <input
                type="email"
                name="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
                className="input"
              />
            </div>

            <div>
              <label className="label">Password</label>
              <input
                type="password"
                name="password"
                required
                autoComplete="current-password"
                placeholder="••••••••"
                className="input"
              />
            </div>

            <button
              type="submit"
              disabled={pending}
              className="btn-primary w-full text-center mt-2"
            >
              {pending ? "Signing in..." : "Sign In"}
            </button>
          </form>
        </div>

        <p className="text-xs text-neutral-400 text-center mt-4">
          Access restricted to authorised personnel only.
        </p>
      </div>

      {/* ── Error Dialog ── */}
      {showDialog && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dialog-title"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-neutral-900/40 backdrop-blur-sm"
            onClick={() => setShowDialog(false)}
          />

          {/* Panel */}
          <div className="relative bg-white rounded-2xl shadow-xl border border-neutral-200 w-full max-w-sm p-8 flex flex-col items-center text-center gap-4 animate-[fadeInUp_0.2s_ease-out]">

            {/* Icon */}
            <div className="w-14 h-14 rounded-full bg-red-50 border border-red-100 flex items-center justify-center text-2xl">
              🔒
            </div>

            {/* Title */}
            <div>
              <h3
                id="dialog-title"
                className="text-lg font-semibold text-neutral-900"
              >
                Sign In Failed
              </h3>
              <p className="text-sm text-neutral-500 mt-1.5 leading-relaxed">
                {state?.error ?? "The email or password you entered is incorrect. Please check your credentials and try again."}
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-2 w-full mt-2">
              <button
                onClick={() => setShowDialog(false)}
                className="btn-primary w-full"
              >
                Try Again
              </button>
              <p className="text-xs text-neutral-400">
                Forgot your credentials? Contact your administrator.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
