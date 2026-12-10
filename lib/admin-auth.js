import crypto from "crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "hackin_admin_session";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 12; // 12 hours

function safeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string") return false;
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function getSigningSecret() {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    process.env.ADMIN_PASSWORD ||
    "hackin-dev-fallback-secret"
  );
}

function signPayload(payload) {
  const hmac = crypto
    .createHmac("sha256", getSigningSecret())
    .update(payload)
    .digest("hex");
  return `${payload}.${hmac}`;
}

function verifyToken(token) {
  if (typeof token !== "string") return false;
  const dotIdx = token.lastIndexOf(".");
  if (dotIdx === -1) return false;

  const payload = token.slice(0, dotIdx);
  const expected = signPayload(payload);
  if (!safeEqual(token, expected)) return false;

  const [username, expStr] = payload.split("|");
  const exp = Number(expStr);
  if (!username || !Number.isFinite(exp) || Date.now() > exp) {
    return false;
  }

  return true;
}

/**
 * Validates admin credentials against environment variables.
 */
export function verifyAdminCredentials(username, password) {
  const expectedUser = process.env.ADMIN_USERNAME;
  const expectedPass = process.env.ADMIN_PASSWORD;

  if (!expectedUser || !expectedPass) {
    return {
      ok: false,
      error:
        "Admin credentials (ADMIN_USERNAME, ADMIN_PASSWORD) are not configured on the server.",
    };
  }

  const valid =
    safeEqual(String(username || "").trim(), expectedUser) &&
    safeEqual(String(password || ""), expectedPass);

  if (!valid) {
    return { ok: false, error: "Invalid username or password." };
  }

  return { ok: true };
}

export async function isAdminAuthenticated() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  return verifyToken(token);
}

export async function setAdminSessionCookie(username) {
  const exp = Date.now() + SESSION_MAX_AGE_SECONDS * 1000;
  const token = signPayload(`${username}|${exp}`);
  const cookieStore = await cookies();

  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  });
}

export async function clearAdminSessionCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}
