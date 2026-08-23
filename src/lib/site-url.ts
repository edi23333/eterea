function stripTrailingSlash(value: string) {
  return value.replace(/\/$/, "");
}

export function getSiteUrl() {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (fromEnv) {
    return stripTrailingSlash(fromEnv);
  }

  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercel) {
    return `https://${stripTrailingSlash(vercel)}`;
  }

  return "http://localhost:3000";
}
