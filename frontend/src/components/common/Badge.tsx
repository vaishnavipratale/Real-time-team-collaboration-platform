import type { ReactNode } from "react";

type BadgeVariant = "accent" | "neutral" | "primary" | "success" | "warning" | "info";

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  pill?: boolean;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  accent: "bg-[rgb(var(--accent))] text-[rgb(var(--primary-start))]",
  neutral: "bg-[rgb(var(--zinc-light))] ui-text-default",
  primary: "bg-[rgb(var(--primary-start))] text-white",
  success: "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400",
  warning: "bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400",
  info: "bg-sky-50 text-sky-600 dark:bg-sky-950/60 dark:text-sky-400",
};

export default function Badge({
  children,
  variant = "neutral",
  pill = false,
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center font-semibold ${
        pill ? "rounded-full px-2.5 py-0.5 text-[11px]" : "rounded-md px-1.5 py-0.5 text-[11px]"
      } ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
}

