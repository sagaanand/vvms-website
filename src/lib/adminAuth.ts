import crypto from "crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "vvms_admin_session";
const VIEWER_COOKIE = "vvms_viewer_session";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

function getSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    process.env.ADMIN_PASSWORD ||
    "vvms-local-session-secret"
  );
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(":");
  if (parts.length !== 2) return false;
  const [salt, expectedHex] = parts;
  if (!salt || !expectedHex) return false;
  try {
    const derived = crypto.scryptSync(password, salt, 64);
    const expected = Buffer.from(expectedHex, "hex");
    if (derived.length !== expected.length) return false;
    return crypto.timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

export function createAdminSessionToken(): string {
  const expiresAt = Date.now() + SESSION_MAX_AGE_SECONDS * 1000;
  const payload = `admin:${expiresAt}`;
  const sig = crypto
    .createHmac("sha256", getSecret())
    .update(payload)
    .digest("hex");
  return `${payload}:${sig}`;
}

export function verifyAdminSessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const parts = token.split(":");
  if (parts.length !== 3) return false;
  const [role, expiresStr, sig] = parts;
  if (role !== "admin") return false;
  const expiresAt = Number(expiresStr);
  if (!Number.isFinite(expiresAt) || Date.now() > expiresAt) return false;

  const expectedSig = crypto
    .createHmac("sha256", getSecret())
    .update(`${role}:${expiresStr}`)
    .digest("hex");

  try {
    return crypto.timingSafeEqual(
      Buffer.from(sig, "utf8"),
      Buffer.from(expectedSig, "utf8")
    );
  } catch {
    return false;
  }
}

export function isAdminAuthenticated(): boolean {
  try {
    const cookieStore = cookies();
    const sessionCookie = cookieStore.get(COOKIE_NAME)?.value;
    return verifyAdminSessionToken(sessionCookie);
  } catch {
    return false;
  }
}

export function createViewerSessionToken(userId: string, username: string): string {
  const expiresAt = Date.now() + SESSION_MAX_AGE_SECONDS * 1000;
  const encodedUser = Buffer.from(username, "utf8").toString("base64url");
  const payload = `viewer:${userId}:${encodedUser}:${expiresAt}`;
  const sig = crypto
    .createHmac("sha256", getSecret())
    .update(payload)
    .digest("hex");
  return `${payload}:${sig}`;
}

export function verifyViewerSessionToken(
  token: string | undefined
): { userId: string; username: string } | null {
  if (!token) return null;
  const parts = token.split(":");
  if (parts.length !== 5) return null;
  const [role, userId, encodedUser, expiresStr, sig] = parts;
  if (role !== "viewer" || !userId || !encodedUser) return null;
  const expiresAt = Number(expiresStr);
  if (!Number.isFinite(expiresAt) || Date.now() > expiresAt) return null;

  const payload = `${role}:${userId}:${encodedUser}:${expiresStr}`;
  const expectedSig = crypto
    .createHmac("sha256", getSecret())
    .update(payload)
    .digest("hex");

  try {
    const ok = crypto.timingSafeEqual(
      Buffer.from(sig, "utf8"),
      Buffer.from(expectedSig, "utf8")
    );
    if (!ok) return null;
    const username = Buffer.from(encodedUser, "base64url").toString("utf8");
    return { userId, username };
  } catch {
    return null;
  }
}

export function getViewerSessionFromCookies(): { userId: string; username: string } | null {
  try {
    const cookieStore = cookies();
    const sessionCookie = cookieStore.get(VIEWER_COOKIE)?.value;
    return verifyViewerSessionToken(sessionCookie);
  } catch {
    return null;
  }
}

export const ADMIN_COOKIE_NAME = COOKIE_NAME;
export const VIEWER_COOKIE_NAME = VIEWER_COOKIE;
export const ADMIN_COOKIE_MAX_AGE = SESSION_MAX_AGE_SECONDS;
