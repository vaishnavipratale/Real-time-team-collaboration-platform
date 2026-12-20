import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  Sparkles,
} from "lucide-react";
import { useSession } from "@context/sessionContext";
import {
  NovaLogo,
  ThemeToggleButton,
} from "../features/onboarding/components/AuthPrimitives";

export default function CreateWorkspacePage() {
  const [step, setStep] = useState(1);
  const [workspaceName, setWorkspaceName] = useState("Acme Inc");
  const [workspaceUrl, setWorkspaceUrl] = useState("acme");
  const [teamSize, setTeamSize] = useState("2–10");
  const [industry, setIndustry] = useState("Software");
  const navigate = useNavigate();
  const { login } = useSession();

  const handleNext = () => {
    if (step === 1) {
      if (!workspaceName.trim() || !workspaceUrl.trim()) return;
      setStep(2);
      return;
    }
    localStorage.setItem("hasWorkspace", "true");
    localStorage.setItem("activeWorkspaceId", workspaceUrl.trim().toLowerCase() || "workspace");
    localStorage.setItem("activeWorkspaceName", workspaceName.trim() || "Workspace");
    login();
    navigate("/invite-members");
  };

  return (
    <div className="min-h-screen ui-page-bg ui-text-default flex flex-col">
      {/* Top nav */}
      <nav className="flex items-center justify-between px-7 py-4">
        <NovaLogo size="sm" />
        <div className="flex items-center gap-3">
          <span className="text-[12.5px] ui-text-muted">Step {step} of 2</span>
          <ThemeToggleButton />
        </div>
      </nav>

      {/* Main content */}
      <main className="flex flex-1 flex-col items-center px-6 pt-16 pb-12">
        <div className="w-full max-w-[440px]">
          {/* Progress bar */}
          <div className="mb-8 h-1 w-full overflow-hidden rounded-full bg-[rgb(var(--zinc-light))]">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: step === 1 ? "50%" : "100%",
                background:
                  "linear-gradient(90deg, rgb(var(--primary-start)) 0%, rgb(var(--brand-start)) 100%)",
              }}
            />
          </div>

          {/* Badge */}
          <div className="mb-4 inline-flex items-center gap-1.5 rounded-full border ui-border-muted bg-[rgb(var(--zinc-light))] px-3 py-1 text-[12px] font-medium ui-text-muted">
            <Sparkles className="h-3 w-3 text-[rgb(var(--primary-start))]" />
            Set up your workspace
          </div>

          {/* Heading */}
          <h1 className="mb-2 text-[32px] font-bold leading-[1.15] tracking-tight ui-text-heading">
            {step === 1 ? "Name your workspace" : "Tell us about your team"}
          </h1>
          <p className="mb-7 text-[14px] ui-text-muted">
            {step === 1
              ? "This is what your team will see."
              : "We'll personalize Nova for you."}
          </p>

          {/* Form */}
          {step === 1 ? (
            <div className="flex flex-col gap-5">
              <div>
                <label className="mb-1.5 block text-[13px] font-semibold ui-text-default">
                  Workspace name
                </label>
                <input
                  type="text"
                  value={workspaceName}
                  onChange={(e) => setWorkspaceName(e.target.value)}
                  placeholder="Acme Inc"
                  className="ui-input h-11 rounded-xl"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-[13px] font-semibold ui-text-default">
                  Workspace URL
                </label>
                <div className="flex h-11 items-center overflow-hidden rounded-xl border ui-border bg-[rgb(var(--form-bg))] transition focus-within:border-[rgb(var(--form-border-focus))] focus-within:bg-[rgb(var(--card))] focus-within:ring-2 focus-within:ring-[rgba(99,102,241,0.14)]">
                  <div className="flex h-full flex-shrink-0 items-center border-r ui-border-muted px-3.5 text-[13px] ui-text-muted">
                    nova.app/
                  </div>
                  <input
                    type="text"
                    value={workspaceUrl}
                    onChange={(e) => setWorkspaceUrl(e.target.value)}
                    placeholder="acme"
                    className="h-full flex-1 bg-transparent px-3.5 text-[13.5px] ui-text-default outline-none placeholder:text-[rgb(var(--muted-text))]"
                  />
                  {workspaceUrl.trim() ? (
                    <CheckCircle2 className="mr-3 h-4 w-4 flex-shrink-0 text-emerald-500" />
                  ) : null}
                </div>
              </div>

              <button
                type="button"
                onClick={handleNext}
                className="ui-gradient mt-1 flex h-11 w-full items-center justify-center gap-2 rounded-xl text-[13.5px] font-semibold text-white shadow-sm transition hover:opacity-95"
              >
                <span>Continue</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-5">
              <div>
                <label className="mb-1.5 block text-[13px] font-semibold ui-text-default">
                  Team size
                </label>
                <div className="relative">
                  <select
                    value={teamSize}
                    onChange={(e) => setTeamSize(e.target.value)}
                    className="ui-input h-11 appearance-none rounded-xl pr-10"
                  >
                    {["2–10", "11–20", "21–50", "51–100", "100+"].map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 ui-text-muted" />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-[13px] font-semibold ui-text-default">
                  Industry
                </label>
                <div className="relative">
                  <select
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    className="ui-input h-11 appearance-none rounded-xl pr-10"
                  >
                    {[
                      "Software",
                      "Design",
                      "Marketing",
                      "Finance",
                      "Education",
                      "Healthcare",
                      "Other",
                    ].map((i) => (
                      <option key={i} value={i}>
                        {i}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 ui-text-muted" />
                </div>
              </div>

              <div className="mt-1 flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex h-11 items-center gap-1.5 px-2 text-[13.5px] font-medium ui-text-muted transition-colors hover:text-[rgb(var(--black))]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="ui-gradient flex h-11 flex-1 items-center justify-center gap-2 rounded-xl text-[13.5px] font-semibold text-white shadow-sm transition hover:opacity-95"
                >
                  <span>Create workspace</span>
                  <Building2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
