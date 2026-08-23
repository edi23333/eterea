type GeometricPatternProps = {
  className?: string;
};

export function GeometricPattern({ className = "" }: GeometricPatternProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 pattern-geometric opacity-[0.07] ${className}`}
    />
  );
}
