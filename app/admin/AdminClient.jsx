"use client";

import { useActionState, useState } from "react";
import { loginAdmin, logoutAdmin, saveSubmissionSettings } from "./actions";

function toDatetimeLocalValue(isoString) {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "2026-12-12T10:00";

  // Format in Africa/Algiers (+01:00) so the input matches local event time.
  const utcPlus1 = new Date(date.getTime() + 60 * 60 * 1000);
  return utcPlus1.toISOString().slice(0, 16);
}

export default function AdminClient({ isAuthenticated, initialConfig }) {
  const [loginState, loginAction, loginPending] = useActionState(loginAdmin, null);
  const [saveState, saveAction, savePending] = useActionState(
    saveSubmissionSettings,
    null
  );
  const [closed, setClosed] = useState(initialConfig.submissionsClosed);

  if (!isAuthenticated) {
    return (
      <div className="mx-auto flex min-h-[calc(100svh-106px)] w-full max-w-md items-center justify-center px-6 py-12">
        <form
          action={loginAction}
          className="w-full rounded-3xl border border-[#1ffafe]/60 bg-white/10 p-8 text-white shadow-2xl backdrop-blur-xl"
        >
          <h1 className="text-center text-2xl font-bold">
            Admin <span className="text-[#1ffafe]">Sign In</span>
          </h1>
          <p className="mt-2 text-center text-xs text-white/65">
            Manage countdown time and submission status
          </p>

          <div className="mt-7 space-y-5">
            <div>
              <label
                htmlFor="username"
                className="mb-2 block text-sm font-semibold text-white"
              >
                Username
              </label>
              <input
                id="username"
                name="username"
                type="text"
                required
                autoComplete="username"
                placeholder="Enter admin username"
                className="w-full rounded-xl bg-white/20 px-4 py-2.5 text-sm text-white placeholder-white/50 outline-none ring-1 ring-white/20 transition focus:bg-white/30 focus:ring-[#1ffafe]"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-semibold text-white"
              >
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                autoComplete="current-password"
                placeholder="Enter admin password"
                className="w-full rounded-xl bg-white/20 px-4 py-2.5 text-sm text-white placeholder-white/50 outline-none ring-1 ring-white/20 transition focus:bg-white/30 focus:ring-[#1ffafe]"
              />
            </div>
          </div>

          {loginState?.error && (
            <p
              role="alert"
              className="mt-4 rounded-xl border border-red-400/50 bg-red-500/20 px-3 py-2 text-center text-xs text-red-200"
            >
              {loginState.error}
            </p>
          )}

          <button
            type="submit"
            disabled={loginPending}
            className="mt-7 w-full cursor-pointer rounded-xl border border-[#02153b] bg-[#1ad0d4] py-2.5 text-sm font-bold text-[#02153b] transition hover:bg-[#1ffafe] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loginPending ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="mx-auto flex min-h-[calc(100svh-106px)] w-full max-w-xl items-center justify-center px-6 py-12">
      <div className="w-full rounded-3xl border border-[#1ffafe]/60 bg-white/10 p-8 text-white shadow-2xl backdrop-blur-xl">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">
              Admin <span className="text-[#1ffafe]">Controls</span>
            </h1>
            <p className="mt-1 text-xs text-white/65">
              Changes update the live countdown and submission form immediately.
            </p>
          </div>

          <form action={logoutAdmin}>
            <button
              type="submit"
              className="cursor-pointer rounded-xl border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
            >
              Sign Out
            </button>
          </form>
        </div>

        <form action={saveAction} className="mt-8 space-y-6">
          <div>
            <label
              htmlFor="countdownTarget"
              className="mb-2 block text-sm font-semibold text-white"
            >
              Submission Freeze Countdown Target (UTC+1)
            </label>
            <input
              id="countdownTarget"
              name="countdownTarget"
              type="datetime-local"
              required
              defaultValue={toDatetimeLocalValue(initialConfig.countdownTarget)}
              className="w-full rounded-xl bg-white/20 px-4 py-2.5 text-sm text-white outline-none ring-1 ring-white/20 transition focus:bg-white/30 focus:ring-[#1ffafe]"
            />
          </div>

          <label
            htmlFor="submissionsClosed"
            className="flex cursor-pointer items-center justify-between gap-4 rounded-2xl border border-white/20 bg-white/10 px-4 py-3.5 transition hover:border-[#1ffafe]/50"
          >
            <div>
              <div className="flex items-center gap-2.5">
                <span className="text-sm font-semibold text-white">
                  Close Submissions
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide transition-colors ${
                    closed
                      ? "bg-[#ff4d8d]/25 text-[#ff8cb5]"
                      : "bg-[#1ffafe]/20 text-[#1ffafe]"
                  }`}
                >
                  {closed ? "Closed" : "Open"}
                </span>
              </div>
              <span className="mt-0.5 block text-xs text-white/65">
                When enabled, teams can no longer submit projects.
              </span>
            </div>

            <span className="relative inline-flex shrink-0 items-center">
              <input
                id="submissionsClosed"
                name="submissionsClosed"
                type="checkbox"
                checked={closed}
                onChange={(e) => setClosed(e.target.checked)}
                className="sr-only"
              />
              <span
                aria-hidden="true"
                className={`h-7 w-12 rounded-full transition-colors duration-300 ${
                  closed ? "bg-[#ff4d8d]" : "bg-[#1ffafe]/40"
                }`}
              />
              <span
                aria-hidden="true"
                className={`absolute left-1 h-5 w-5 rounded-full bg-white shadow transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  closed ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </span>
          </label>

          {saveState?.error && (
            <p
              role="alert"
              className="rounded-xl border border-red-400/50 bg-red-500/20 px-3 py-2 text-center text-xs text-red-200"
            >
              {saveState.error}
            </p>
          )}

          {saveState?.ok && (
            <p
              role="status"
              className="rounded-xl border border-[#1ffafe]/50 bg-[#1ffafe]/15 px-3 py-2 text-center text-xs text-[#1ffafe]"
            >
              {saveState.message}
            </p>
          )}

          <button
            type="submit"
            disabled={savePending}
            className="w-full cursor-pointer rounded-xl border border-[#02153b] bg-[#1ad0d4] py-3 text-sm font-bold text-[#02153b] transition hover:bg-[#1ffafe] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {savePending ? "Saving..." : "Save Settings"}
          </button>
        </form>
      </div>
    </div>
  );
}
