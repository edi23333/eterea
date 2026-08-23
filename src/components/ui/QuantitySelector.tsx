type QuantitySelectorProps = {
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
};

export function QuantitySelector({
  value,
  min = 1,
  max = 99,
  onChange,
}: QuantitySelectorProps) {
  return (
    <div className="inline-flex items-center rounded-full border border-ink/12">
      <button
        type="button"
        className="h-10 w-10 text-lg text-ink/70 transition-colors hover:text-gold"
        onClick={() => onChange(Math.max(min, value - 1))}
        aria-label="Decrease quantity"
      >
        −
      </button>
      <span className="min-w-8 text-center text-sm">{value}</span>
      <button
        type="button"
        className="h-10 w-10 text-lg text-ink/70 transition-colors hover:text-gold"
        onClick={() => onChange(Math.min(max, value + 1))}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}
