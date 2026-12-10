"use server";

import { revalidatePath } from "next/cache";
import {
  clearAdminSessionCookie,
  isAdminAuthenticated,
  setAdminSessionCookie,
  verifyAdminCredentials,
} from "@/lib/admin-auth";
import { updateSubmissionConfig } from "@/lib/submission-config";

/**
 * Authenticates the admin user and sets an HTTP-only session cookie.
 */
export async function loginAdmin(_prevState, formData) {
  const username = String(formData.get("username") || "").trim();
  const password = String(formData.get("password") || "");

  const result = verifyAdminCredentials(username, password);
  if (!result.ok) {
    return { ok: false, error: result.error };
  }

  await setAdminSessionCookie(username);
  revalidatePath("/admin");
  return { ok: true };
}

/**
 * Clears the admin session cookie.
 */
export async function logoutAdmin() {
  await clearAdminSessionCookie();
  revalidatePath("/admin");
}

/**
 * Updates the countdown target time and submission open/closed flag in MongoDB.
 */
export async function saveSubmissionSettings(_prevState, formData) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return {
      ok: false,
      error: "Your session has expired. Please sign in again.",
    };
  }

  const rawDatetime = String(formData.get("countdownTarget") || "").trim();
  const submissionsClosed = formData.get("submissionsClosed") === "on";

  if (!rawDatetime) {
    return { ok: false, error: "Please select a valid countdown date and time." };
  }

  // Interpret naive datetime-local values as Algeria time (+01:00) if no offset is present.
  const hasTimezone = /(?:Z|[+-]\d{2}:\d{2})$/i.test(rawDatetime);
  const isoCandidate = hasTimezone ? rawDatetime : `${rawDatetime}:00+01:00`;
  const parsed = new Date(isoCandidate);

  if (Number.isNaN(parsed.getTime())) {
    return { ok: false, error: "Invalid date/time format." };
  }

  try {
    await updateSubmissionConfig({
      countdownTarget: parsed.toISOString(),
      submissionsClosed,
    });
  } catch (err) {
    console.error("Failed to save submission settings:", err);
    return {
      ok: false,
      error: "Could not save settings to MongoDB. Check server configuration.",
    };
  }

  revalidatePath("/");
  revalidatePath("/submit");
  revalidatePath("/admin");

  return {
    ok: true,
    message: "Settings saved successfully.",
  };
}
