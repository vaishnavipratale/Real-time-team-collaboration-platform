import { ShieldCheck, Sparkles, Users, Zap } from "lucide-react";
import { BrandLogo, ThemeToggle } from "@components/component";

type WelcomePillProps = { text: string };

export function NovaLogo({ size = "md" }: { size?: "sm" | "md" }) {
  return <BrandLogo size={size} />;
}

export function ThemeToggleButton() {
  return <ThemeToggle />;
}

export function BrandHeader() {
  return (
    <div className="flex items-center justify-between">
      <BrandLogo />
      <ThemeToggle />
    </div>
  );
}

export function WelcomePill({ text }: WelcomePillProps) {
  return (
    <span className="inline-flex items-center gap-1.5 self-start rounded-full border ui-border-muted bg-[rgb(var(--zinc-light))] px-3 py-1 text-[12px] font-medium ui-text-muted">
      <Sparkles className="h-3 w-3 text-[rgb(var(--primary-start))]" />
      {text}
    </span>
  );
}

const showcaseItems = [
  {
    icon: <Zap className="h-3.5 w-3.5" />,
    title: "Real-time editing",
    desc: "Maya is editing 'Q4 Roadmap' · 3 collaborators online",
    active: true,
  },
  {
    icon: <Users className="h-3.5 w-3.5" />,
    title: "#engineering",
    desc: "Jordan: Shipped the new auth flow 🎉",
    active: false,
  },
  {
    icon: <ShieldCheck className="h-3.5 w-3.5" />,
    title: "Permissions updated",
    desc: "Sam was granted Admin access to Nova Labs",
    active: false,
  },
];

export function AuthShowcasePanel() {
  return (
    <div className="flex flex-col gap-8">
      <div className="space-y-3">
        {showcaseItems.map((item) => (
          <div
            key={item.title}
            className={`rounded-2xl border bg-[rgb(var(--card))] px-4 py-3.5 shadow-[0_6px_20px_rgba(15,23,42,0.05)] ${
              item.active
                ? "border-[rgba(99,102,241,0.35)]"
                : "ui-border-muted"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div
                  className={`mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full ${
                    item.active
                      ? "ui-brand-gradient text-white"
                      : "bg-[rgb(var(--zinc-light))] ui-text-muted"
                  }`}
                >
                  {item.icon}
                </div>
                <div>
                  <p className="text-[13px] font-semibold ui-text-default">{item.title}</p>
                  <p className="mt-0.5 text-[12px] leading-5 ui-text-muted">{item.desc}</p>
                </div>
              </div>
              <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-emerald-400" />
            </div>
          </div>
        ))}
      </div>

      <div>
        <h2 className="text-[30px] font-bold leading-[1.15] tracking-tight ui-text-heading">
          Where modern teams ship together.
        </h2>
        <p className="mt-3 text-[14px] leading-6 ui-text-muted">
          Docs, chat, and projects — unified in one beautifully fast workspace.
        </p>
      </div>
    </div>
  );
}
