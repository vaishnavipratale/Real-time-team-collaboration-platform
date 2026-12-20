import type { ReactNode } from "react";

type AvatarSize = "xs" | "sm" | "md" | "lg";
type AvatarShape = "full" | "rounded";
type PresenceStatus = "online" | "busy" | "away";

interface AvatarProps {
  initials: string;
  color?: string;
  brand?: boolean;
  size?: AvatarSize;
  shape?: AvatarShape;
  status?: PresenceStatus;
  badge?: ReactNode;
  className?: string;
}

const sizeClasses: Record<AvatarSize, string> = {
  xs: "h-6 w-6 text-[10px]",
  sm: "h-7 w-7 text-[11px]",
  md: "h-9 w-9 text-[11.5px]",
  lg: "h-16 w-16 text-[22px]",
};

const shapeClasses: Record<AvatarShape, string> = {
  full: "rounded-full",
  rounded: "rounded-xl",
};

const statusClasses: Record<PresenceStatus, string> = {
  online: "bg-emerald-500",
  busy: "bg-amber-400",
  away: "bg-slate-400",
};

export default function Avatar({
  initials,
  color,
  brand = false,
  size = "md",
  shape = "full",
  status,
  badge,
  className = "",
}: AvatarProps) {
  return (
    <div className={`relative inline-flex flex-shrink-0 ${className}`}>
      <div
        className={`grid place-items-center font-bold text-white ${sizeClasses[size]} ${
          size === "lg" ? "rounded-2xl" : shapeClasses[shape]
        } ${brand ? "ui-brand-gradient" : ""}`}
        style={!brand && color ? { background: color } : undefined}
      >
        {initials}
      </div>
      {status ? (
        <span
          className={`absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-[rgb(var(--card))] ${statusClasses[status]}`}
        />
      ) : null}
      {badge ? (
        <span className="absolute -bottom-0.5 -right-0.5 grid h-4 w-4 place-items-center rounded-full border ui-border-muted ui-surface shadow-sm">
          {badge}
        </span>
      ) : null}
    </div>
  );
}

