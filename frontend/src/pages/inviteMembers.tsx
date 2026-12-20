import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  ChevronDown,
  Copy,
  Link2,
  Mail,
  Plus,
  SkipForward,
  X,
} from "lucide-react";
import { useSession } from "@context/sessionContext";
import {
  NovaLogo,
  ThemeToggleButton,
} from "../features/onboarding/components/AuthPrimitives";

const roles = ["Member", "Admin", "Viewer"];

export default function InviteMembersPage() {
  const navigate = useNavigate();
  const { login } = useSession();
  const [rows, setRows] = useState([
    { email: "", role: "Member" },
    { email: "", role: "Member" },
    { email: "", role: "Member" },
  ]);
  const [copied, setCopied] = useState(false);

  const updateRow = (index: number, key: "email" | "role", value: string) => {
    const next = [...rows];
    next[index] = { ...next[index], [key]: value };
    setRows(next);
  };

  const removeRow = (index: number) => {
    setRows(rows.filter((_, i) => i !== index));
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText("https://nova.app/invite/8f3a-2c91-7b4e");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleContinue = () => {
    const workspaceId = localStorage.getItem("activeWorkspaceId") || "nova-labs";
    login();
    navigate(`/dashboard/${workspaceId}`);
  };

  return (
    <div className="min-h-screen ui-page-bg ui-text-default flex flex-col">
      {/* Top nav */}
      <nav className="flex items-center justify-between px-7 py-4">
        <NovaLogo size="sm" />
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleContinue}
            className="flex items-center gap-1.5 text-[13px] ui-text-muted transition-colors hover:text-[rgb(var(--black))]"
          >
            <span>Skip for now</span>
            <SkipForward className="h-3.5 w-3.5" />
          </button>
          <ThemeToggleButton />
        </div>
      </nav>

      {/* Main content */}
      <main className="flex flex-1 flex-col items-center px-6 pt-12 pb-12">
        <div className="w-full max-w-[480px]">
          {/* Badge */}
          <div className="mb-4 inline-flex items-center gap-1.5 rounded-full border ui-border-muted bg-[rgb(var(--zinc-light))] px-3 py-1 text-[12px] font-medium ui-text-muted">
            <Mail className="h-3.5 w-3.5 text-[rgb(var(--primary-start))]" />
            You&apos;re almost ready
          </div>

          {/* Heading */}
          <h1 className="mb-2 text-[32px] font-bold leading-[1.15] tracking-tight ui-text-heading">
            Invite your team
          </h1>
          <p className="mb-7 text-[14px] ui-text-muted">
            Nova is better with teammates. Add a few collaborators to get started.
          </p>

          {/* Invite rows */}
          <div className="mb-3.5 flex flex-col gap-2.5">
            {rows.map((row, index) => (
              <div key={index} className="flex items-center gap-2">
                <input
                  type="email"
                  value={row.email}
                  onChange={(e) => updateRow(index, "email", e.target.value)}
                  placeholder="name@company.com"
                  className="ui-input h-11 flex-1 rounded-xl"
                />
                <div className="relative min-w-[116px]">
                  <select
                    value={row.role}
                    onChange={(e) => updateRow(index, "role", e.target.value)}
                    className="ui-input h-11 appearance-none rounded-xl pr-8 text-[13.5px]"
                  >
                    {roles.map((role) => (
                      <option key={role}>{role}</option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 ui-text-muted" />
                </div>
                <button
                  type="button"
                  onClick={() => removeRow(index)}
                  aria-label="Remove invite row"
                  className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg ui-text-muted transition hover:bg-[rgb(var(--zinc-light))] hover:text-[rgb(var(--black))]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>

          {/* Add another */}
          <button
            type="button"
            onClick={() => setRows([...rows, { email: "", role: "Member" }])}
            className="mb-6 inline-flex items-center gap-1 text-[13px] font-medium text-[rgb(var(--primary-start))] hover:opacity-80"
          >
            <Plus className="h-3.5 w-3.5" />
            Add another
          </button>

          {/* Invite link box */}
          <div className="ui-surface mb-6 rounded-2xl border ui-border-muted p-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
            <div className="mb-2.5 flex items-center gap-2">
              <Link2 className="h-4 w-4 ui-text-muted" />
              <span className="text-[13px] font-semibold ui-text-default">Invite link</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex h-10 flex-1 items-center overflow-hidden rounded-xl border ui-border-muted bg-[rgb(var(--zinc-light))] px-3.5 text-[13px] ui-text-muted">
                <span className="truncate">https://nova.app/invite/8f3a-2c91-7b4e</span>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="flex h-10 flex-shrink-0 items-center gap-1.5 rounded-xl border ui-border ui-surface px-4 text-[13px] font-medium ui-text-default transition hover:bg-[rgb(var(--zinc-light))]"
              >
                <Copy className="h-3.5 w-3.5" />
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>
          </div>

          {/* Continue button */}
          <button
            type="button"
            onClick={handleContinue}
            className="ui-gradient flex h-11 w-full items-center justify-center gap-2 rounded-xl text-[13.5px] font-semibold text-white shadow-sm transition hover:opacity-95"
          >
            <span>Continue to workspace</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </main>
    </div>
  );
}
