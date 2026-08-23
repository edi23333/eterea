"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/components/providers/CartProvider";
import { Button } from "@/components/ui/Button";
import { formatPrice } from "@/lib/format";
import { validateCustomer, type FieldErrors } from "@/lib/validation";

const fields = [
  { name: "name", label: "Full name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "phone", label: "Phone number", type: "tel", autoComplete: "tel" },
  { name: "address", label: "Address", type: "text", autoComplete: "street-address" },
  { name: "city", label: "City", type: "text", autoComplete: "address-level2" },
  { name: "postalCode", label: "Postal code", type: "text", autoComplete: "postal-code" },
] as const;

type FormState = {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  note: string;
};

const emptyForm: FormState = {
  name: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  postalCode: "",
  note: "",
};

export function CheckoutForm() {
  const router = useRouter();
  const { items, subtotal, isReady, clearCart } = useCart();
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function updateField(name: keyof FormState, value: string) {
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerError("");

    const nextErrors = validateCustomer(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0 || items.length === 0) {
      if (items.length === 0) {
        setServerError("Your cart is empty.");
      }
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer: form,
          items: items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
          })),
        }),
      });

      const payload = (await response.json()) as {
        error?: string;
        errors?: FieldErrors;
        orderId?: string;
        confirmationToken?: string;
      };

      if (!response.ok || !payload.orderId || !payload.confirmationToken) {
        setErrors(payload.errors ?? {});
        setServerError(payload.error || "Could not place the order.");
        return;
      }

      clearCart();
      router.push(`/order/${payload.orderId}?token=${payload.confirmationToken}`);
    } catch {
      setServerError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (!isReady) {
    return <p className="text-muted">Loading checkout…</p>;
  }

  if (items.length === 0) {
    return (
      <div className="rounded-sm bg-paper px-6 py-16 text-center">
        <p className="font-serif text-3xl">Nothing to check out yet</p>
        <div className="mt-8">
          <Button href="/products">Return to shop</Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="space-y-5">
        {fields.map((field) => (
          <label key={field.name} className="block">
            <span className="text-xs uppercase tracking-[0.16em] text-muted">{field.label}</span>
            <input
              name={field.name}
              type={field.type}
              autoComplete={field.autoComplete}
              value={form[field.name]}
              onChange={(event) => updateField(field.name, event.target.value)}
              className="mt-2 w-full rounded-sm border border-ink/10 bg-white px-4 py-3 outline-none focus:border-gold"
            />
            {errors[field.name] ? (
              <span className="mt-2 block text-sm text-red-700">{errors[field.name]}</span>
            ) : null}
          </label>
        ))}
        <label className="block">
          <span className="text-xs uppercase tracking-[0.16em] text-muted">
            Additional note (optional)
          </span>
          <textarea
            name="note"
            rows={4}
            value={form.note}
            onChange={(event) => updateField("note", event.target.value)}
            className="mt-2 w-full rounded-sm border border-ink/10 bg-white px-4 py-3 outline-none focus:border-gold"
          />
        </label>
      </div>

      <aside className="h-fit rounded-sm bg-paper p-6">
        <h2 className="font-serif text-3xl">Order summary</h2>
        <ul className="mt-6 space-y-4">
          {items.map((item) => (
            <li key={item.productId} className="flex justify-between gap-4 text-sm">
              <span>
                {item.name} × {item.quantity}
              </span>
              <span>{formatPrice(item.displayPrice * item.quantity)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex justify-between border-t border-ink/10 pt-5">
          <span>Estimated total</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <p className="mt-4 text-sm leading-6 text-muted">
          Payment method: cash on delivery. The final total is calculated on the server
          from live product prices.
        </p>
        {serverError ? <p className="mt-4 text-sm text-red-700">{serverError}</p> : null}
        <div className="mt-6">
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Placing order…" : "Place order"}
          </Button>
        </div>
      </aside>
    </form>
  );
}
