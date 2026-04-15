import Link from "next/link";
import { type ReactNode } from "react";

export interface ButtonProps {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
}

const SIZE_CLASSES = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
} as const;

const VARIANT_CLASSES = {
  primary:
    "bg-accent text-text font-medium tracking-wide transition-transform duration-300 ease-out hover:scale-[1.02]",
  secondary:
    "bg-transparent text-accent border border-accent font-medium tracking-wide transition-opacity duration-300 hover:opacity-70",
  ghost:
    "bg-transparent text-accent font-medium tracking-wide underline-offset-4 hover:underline transition-all duration-300",
} as const;

export default function Button({
  variant = "primary",
  size = "md",
  href,
  children,
  className = "",
  onClick,
  type = "button",
}: ButtonProps) {
  const classes = `inline-flex items-center justify-center font-body rounded-sm ${SIZE_CLASSES[size]} ${VARIANT_CLASSES[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
