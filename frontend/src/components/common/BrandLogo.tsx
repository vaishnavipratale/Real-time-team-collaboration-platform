interface BrandLogoProps {
  size?: "sm" | "md";
  initials?: string;
  label?: string;
}

export default function BrandLogo({
  size = "md",
  initials = "N",
  label = "Nova",
}: BrandLogoProps) {
  const box = size === "sm" ? "h-8 w-8 text-[13px]" : "h-9 w-9 text-[14px]";
  return (
    <div className="flex items-center gap-2.5">
      <div
        className={`ui-brand-gradient flex ${box} flex-shrink-0 items-center justify-center rounded-[10px] font-bold text-white shadow-sm`}
      >
        {initials}
      </div>
      {label ? (
        <span className="text-[15px] font-semibold tracking-tight ui-text-default">
          {label}
        </span>
      ) : null}
    </div>
  );
}

