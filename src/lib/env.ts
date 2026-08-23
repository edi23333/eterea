function readEnv(name: string) {
  return process.env[name]?.trim() || "";
}

export function getPublicSupabaseEnv() {
  return {
    url: readEnv("NEXT_PUBLIC_SUPABASE_URL"),
    anonKey: readEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY"),
  };
}

export function isSupabaseConfigured() {
  const { url, anonKey } = getPublicSupabaseEnv();
  return Boolean(url && anonKey);
}

export function isAdminSupabaseConfigured() {
  const { url } = getPublicSupabaseEnv();
  return Boolean(url && getServiceRoleKey());
}

export function getServiceRoleKey() {
  return readEnv("SUPABASE_SERVICE_ROLE_KEY");
}

export function getAdminPassword() {
  return readEnv("ADMIN_PASSWORD");
}
