import { cookies } from "next/headers";
import { ADMIN_COOKIE_NAME, isValidAdminToken } from "@/lib/auth/admin-session";

export async function getAdminSession() {
  const cookieStore = await cookies();
  return isValidAdminToken(cookieStore.get(ADMIN_COOKIE_NAME)?.value);
}

// Later, replace getAdminSession() with a Supabase Auth user/role check.
export { ADMIN_COOKIE_NAME, adminCookieOptions, createAdminToken, passwordsMatch } from "@/lib/auth/admin-session";
