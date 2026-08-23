import { getAdminPassword } from "@/lib/env";

export const ADMIN_COOKIE_NAME = "luna_admin";
export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24;

function toHex(bytes: ArrayBuffer) {
  return Array.from(new Uint8Array(bytes))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

async function sign(value: string, secret: string) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(value));
  return toHex(signature);
}

function safeEqual(left: string, right: string) {
  if (left.length !== right.length) {
    return false;
  }

  let mismatch = 0;

  for (let index = 0; index < left.length; index += 1) {
    mismatch |= left.charCodeAt(index) ^ right.charCodeAt(index);
  }

  return mismatch === 0;
}

export async function createAdminToken() {
  const password = getAdminPassword();

  if (!password) {
    throw new Error("ADMIN_PASSWORD is not set.");
  }

  const issuedAt = Date.now().toString();
  return `${issuedAt}.${await sign(issuedAt, password)}`;
}

export async function isValidAdminToken(token?: string | null) {
  const password = getAdminPassword();

  if (!password || !token) {
    return false;
  }

  const [issuedAt, signature] = token.split(".");

  if (!issuedAt || !signature) {
    return false;
  }

  const ageMs = Date.now() - Number(issuedAt);

  if (!Number.isFinite(ageMs) || ageMs < 0 || ageMs > SESSION_MAX_AGE_SECONDS * 1000) {
    return false;
  }

  return safeEqual(signature, await sign(issuedAt, password));
}

export function passwordsMatch(input: string) {
  const password = getAdminPassword();
  return Boolean(password) && safeEqual(input, password);
}

export function adminCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  };
}
