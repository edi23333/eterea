import { Suspense } from "react";
import { LoginForm } from "@/components/admin/LoginForm";

export const metadata = {
  title: "Admin login",
};

export default function AdminLoginPage() {
  return (
    <section className="px-5 py-20">
      <Suspense fallback={<p className="text-center text-muted">Loading…</p>}>
        <LoginForm />
      </Suspense>
    </section>
  );
}
