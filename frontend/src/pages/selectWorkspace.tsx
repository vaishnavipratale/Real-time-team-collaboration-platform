import { useNavigate } from "react-router-dom";
import { ArrowRight, Plus, Users } from "lucide-react";
import { useSession } from "@context/sessionContext";
import {
  NovaLogo,
  ThemeToggleButton,
} from "../features/onboarding/components/AuthPrimitives";

const workspaces = [
  { id: "nova-labs", initials: "NV", name: "Nova Labs", members: 12, lastSignIn: "2 hours ago" },
  { id: "acme-inc", initials: "AC", name: "Acme Inc", members: 4, lastSignIn: "3 days ago" },
];

export default function SelectWorkspacePage() {
  const navigate = useNavigate();
  const { login, logout, user } = useSession();

  return (
    <div className="min-h-screen ui-page-bg ui-text-default">
      {/* Top nav */}
      <nav className="flex items-center justify-between px-7 py-4">
        <NovaLogo size="sm" />
        <div className="flex items-center gap-3">
          <ThemeToggleButton />
          <button
            type="button"
            onClick={() => {
              logout();
              navigate("/login");
            }}
            className="text-[13px] ui-text-muted transition-colors hover:text-[rgb(var(--black))]"
          >
            Sign in to another account
          </button>
        </div>
      </nav>

      {/* Main content */}
      <main className="mx-auto max-w-[540px] px-6 pt-12 pb-16">
        <div className="mb-8 text-center">
          <h1 className="text-[40px] font-bold tracking-tight leading-tight ui-text-heading">
            Welcome back!
          </h1>
          <p className="mt-2 text-[14px] ui-text-muted">
            You can create a new workspace or continue with an existing one.
          </p>
        </div>

        {/* Create new workspace */}
        <button
          type="button"
          onClick={() => navigate("/create-workspace")}
          className="ui-surface flex w-full items-center gap-4 rounded-2xl border ui-border-muted px-5 py-4 text-left shadow-[0_4px_16px_rgba(15,23,42,0.04)] transition-shadow hover:shadow-md"
        >
          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl border ui-border-muted bg-[rgb(var(--zinc-light))]">
            <Plus className="h-4 w-4 ui-text-default" />
          </div>
          <div className="flex-1">
            <p className="text-[14px] font-semibold ui-text-default">Create a new workspace</p>
            <p className="mt-0.5 text-[12px] ui-text-muted">Start fresh for your team or project</p>
          </div>
          <ArrowRight className="h-4 w-4 flex-shrink-0 ui-text-muted" />
        </button>

        {/* Legal */}
        <p className="mt-3.5 mb-7 text-center text-[12px] ui-text-muted">
          By continuing, you agree to our{" "}
          <a href="#terms" className="underline hover:text-[rgb(var(--black))]">
            Terms of Service
          </a>{" "}
          and{" "}
          <a href="#privacy" className="underline hover:text-[rgb(var(--black))]">
            Privacy Policy
          </a>
          .
        </p>

        {/* Divider */}
        <div className="mb-6 flex items-center gap-3.5">
          <div className="h-px flex-1 bg-[rgb(var(--form-border-muted))]" />
          <span className="whitespace-nowrap text-[11px] font-semibold tracking-[0.08em] ui-text-muted">
            CONTINUE TO EXISTING WORKSPACE
          </span>
          <div className="h-px flex-1 bg-[rgb(var(--form-border-muted))]" />
        </div>

        {/* Ready to launch */}
        <p className="text-[14px] font-semibold ui-text-default">Ready to launch</p>
        <p className="mb-4 mt-0.5 text-[12.5px] ui-text-muted">{user?.email || "alex@nova.com"}</p>

        <div className="flex flex-col gap-3">
          {workspaces.map((ws) => (
            <button
              key={ws.id}
              type="button"
              onClick={() => {
                localStorage.setItem("hasWorkspace", "true");
                localStorage.setItem("activeWorkspaceId", ws.id);
                localStorage.setItem("activeWorkspaceName", ws.name);
                login();
                navigate(`/dashboard/${ws.id}`, { state: { workspace: ws } });
              }}
              className="ui-surface flex w-full items-center gap-4 rounded-2xl border ui-border-muted px-5 py-4 text-left shadow-[0_4px_16px_rgba(15,23,42,0.04)] transition-shadow hover:shadow-md"
            >
              <div className="ui-brand-gradient flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl text-[14px] font-bold text-white">
                {ws.initials}
              </div>

              <div className="flex-1">
                <p className="text-[14.5px] font-semibold leading-snug ui-text-default">{ws.name}</p>
                <p className="mt-0.5 flex items-center gap-1.5 text-[12.5px] ui-text-muted">
                  <Users className="h-3.5 w-3.5 flex-shrink-0" />
                  <span>{ws.members} members</span>
                  <span>·</span>
                  <span>Last sign-in {ws.lastSignIn}</span>
                </p>
              </div>

              <ArrowRight className="h-4 w-4 flex-shrink-0 ui-text-muted" />
            </button>
          ))}
        </div>
      </main>
    </div>
  );
}
