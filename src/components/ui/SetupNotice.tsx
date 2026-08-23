export function SetupNotice({ message }: { message?: string }) {
  return (
    <section className="mx-auto max-w-2xl px-5 py-24 text-center">
      <p className="text-xs uppercase tracking-[0.22em] text-gold">Setup needed</p>
      <h1 className="mt-4 font-serif text-4xl">Connect Supabase to load products</h1>
      <p className="mt-5 text-base leading-8 text-muted">
        {message ||
          "Add your Supabase keys to .env.local, run supabase/schema.sql and supabase/seed.sql, then restart the dev server."}
      </p>
    </section>
  );
}
