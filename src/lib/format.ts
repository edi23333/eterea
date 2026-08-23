export function formatPrice(value: number) {
  const amount = Number(value);

  if (Number.isNaN(amount)) {
    return "0 KM";
  }

  const formatted = new Intl.NumberFormat("bs-BA", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);

  return `${formatted} KM`;
}

export function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export function shortOrderId(id: string) {
  return id.slice(0, 8).toUpperCase();
}
