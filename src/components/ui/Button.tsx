import Link from "next/link";

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  type?: "button" | "submit";
  variant?: "primary" | "secondary" | "ghost" | "light";
  className?: string;
  disabled?: boolean;
  onClick?: () => void;
  target?: string;
  rel?: string;
};

const variants = {
  primary:
    "bg-brown-deep text-cream shadow-soft hover:bg-ink hover:shadow-lift",
  secondary:
    "border border-brown-deep/20 bg-transparent text-ink hover:border-brown-deep/45 hover:bg-paper/70",
  ghost: "text-ink/75 hover:text-ink",
  light:
    "bg-cream text-brown-deep shadow-soft hover:bg-ivory hover:shadow-lift",
};

export function Button({
  children,
  href,
  type = "button",
  variant = "primary",
  className = "",
  disabled,
  onClick,
  target,
  rel,
}: ButtonProps) {
  const classes = `inline-flex min-h-12 items-center justify-center rounded-full px-7 py-3 text-sm tracking-[0.14em] uppercase transition-all duration-500 ease-out ${variants[variant]} ${className}`;

  if (href && !disabled) {
    const external =
      href.startsWith("http") || href.startsWith("tel:") || href.startsWith("#");

    if (external) {
      return (
        <a href={href} className={classes} target={target} rel={rel} onClick={onClick}>
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}
