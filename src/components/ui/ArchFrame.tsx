type ArchFrameProps = {
  children: React.ReactNode;
  className?: string;
};

export function ArchFrame({ children, className = "" }: ArchFrameProps) {
  return (
    <div className={`relative ${className}`}>
      <div
        aria-hidden="true"
        className="hero-arch pointer-events-none absolute -inset-3 border border-taupe/40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-3 h-8 w-px -translate-x-1/2 bg-taupe/50"
      />
      <div className="hero-arch relative overflow-hidden">{children}</div>
    </div>
  );
}
