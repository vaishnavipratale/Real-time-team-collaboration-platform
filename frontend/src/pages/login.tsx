import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import AuthShell from "../features/onboarding/components/AuthShell";
import {
  AuthShowcasePanel,
  BrandHeader,
  WelcomePill,
} from "../features/onboarding/components/AuthPrimitives";

export default function LoginPage() {
  const navigate = useNavigate();
  const [identifier, setIdentifier] = useState("");
  const [error, setError] = useState("");

  const handleSendOtp = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!identifier.trim()) {
      setError("Please enter your email or phone number.");
      return;
    }
    setError("");
    navigate("/check-otp", { state: { identifier: identifier.trim() } });
  };

  return (
    <AuthShell rightPanel={<AuthShowcasePanel />}>
      <BrandHeader />

      <div className="flex flex-1 flex-col justify-center py-8">
        <form onSubmit={handleSendOtp} className="mx-auto w-full max-w-[380px] lg:mx-0 lg:ml-8">
          <WelcomePill text="Welcome back" />

          <h1 className="mt-4 text-[32px] font-bold leading-[1.12] tracking-tight ui-text-heading">
            Sign in to your workspace
          </h1>
          <p className="mt-2.5 text-[14px] leading-6 ui-text-muted">
            Use your work email or phone — we&apos;ll send a one-time code.
          </p>

          <label className="mt-6 block">
            <span className="text-[13px] font-semibold ui-text-default">
              Email or phone number
            </span>
            <input
              className="ui-input mt-1.5 h-11 rounded-xl text-[13px]"
              type="text"
              value={identifier}
              onChange={(e) => {
                setIdentifier(e.target.value);
                if (error) setError("");
              }}
              placeholder="alex@nova.com or +1 555 123 4567"
            />
          </label>

          {error ? (
            <p className="mt-1.5 text-[12px] font-medium text-red-500">{error}</p>
          ) : null}

          <button
            type="submit"
            className="ui-gradient mt-3 flex h-11 w-full items-center justify-center gap-2 rounded-xl text-[13px] font-semibold text-white shadow-sm transition-opacity hover:opacity-95"
          >
            <span>Send OTP</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          <div className="mt-6 flex items-center gap-3">
            <span className="h-px flex-1 bg-[rgb(var(--form-border-muted))]" />
            <span className="text-[12px] ui-text-muted">or continue with</span>
            <span className="h-px flex-1 bg-[rgb(var(--form-border-muted))]" />
          </div>

          <div className="mt-3 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => navigate("/select-workspace")}
              className="h-10 rounded-xl border ui-border bg-[rgb(var(--card))] text-[13px] font-semibold ui-text-default transition-colors hover:bg-[rgb(var(--zinc-light))]"
            >
              Google
            </button>
            <button
              type="button"
              onClick={() => navigate("/select-workspace")}
              className="h-10 rounded-xl border ui-border bg-[rgb(var(--card))] text-[13px] font-semibold ui-text-default transition-colors hover:bg-[rgb(var(--zinc-light))]"
            >
              SSO
            </button>
          </div>

          <p className="mt-5 text-[12px] leading-5 ui-text-muted">
            By continuing you agree to our Terms and Privacy Policy.
          </p>
        </form>
      </div>

      <p className="text-[12px] ui-text-muted">
        Don&apos;t have an account?{" "}
        <button
          type="button"
          className="font-semibold ui-text-default hover:underline"
        >
          Request access
        </button>
      </p>
    </AuthShell>
  );
}
