import { useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useSession } from "@context/sessionContext";
import AuthShell from "../features/onboarding/components/AuthShell";
import {
  AuthShowcasePanel,
  BrandHeader,
  WelcomePill,
} from "../features/onboarding/components/AuthPrimitives";

export default function CheckOtpPage() {
  const navigate = useNavigate();
  const { login } = useSession();
  const location = useLocation();
  const identifier =
    (location.state as { identifier?: string } | null)?.identifier ?? "your email";

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const [resent, setResent] = useState(false);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    if (error) setError("");
    const next = [...otp];
    next[index] = value.slice(-1);
    setOtp(next);
    if (value && index < 5) otpRefs.current[index + 1]?.focus();
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const digits = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!digits) return;
    e.preventDefault();
    const next = ["", "", "", "", "", ""];
    digits.split("").forEach((d, idx) => {
      next[idx] = d;
    });
    setOtp(next);
    const focusIdx = Math.min(digits.length, 5);
    otpRefs.current[focusIdx]?.focus();
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const verifyOtp = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (otp.join("").length !== 6) {
      setError("Please enter the complete 6-digit OTP.");
      return;
    }
    setError("");
    login({
      first_name: "Alex",
      last_name: "Kim",
      email: String(identifier),
      role: "owner",
    });
    const hasWorkspace = localStorage.getItem("hasWorkspace") === "true";
    navigate(hasWorkspace ? "/select-workspace" : "/create-workspace");
  };

  const handleResend = () => {
    setResent(true);
    setTimeout(() => setResent(false), 2500);
  };

  return (
    <AuthShell rightPanel={<AuthShowcasePanel />}>
      <BrandHeader />

      <div className="flex flex-1 flex-col justify-center py-8">
        <form onSubmit={verifyOtp} className="mx-auto w-full max-w-[380px] lg:mx-0 lg:ml-8">
          <WelcomePill text="Welcome back" />

          <h1 className="mt-4 text-[32px] font-bold leading-[1.12] tracking-tight ui-text-heading">
            Check your messages
          </h1>
          <p className="mt-2.5 text-[14px] leading-6 ui-text-muted">
            We sent a 6-digit code to{" "}
            <span className="font-semibold ui-text-default">{identifier}</span>.
            It expires in 10 minutes.
          </p>

          <div className="mt-6 grid grid-cols-6 gap-2.5">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => {
                  otpRefs.current[index] = el;
                }}
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onPaste={handlePaste}
                onChange={(e) => handleOtpChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className="ui-input h-12 rounded-xl px-0 text-center text-[16px] font-bold"
              />
            ))}
          </div>

          {error ? (
            <p className="mt-2 text-[12px] font-medium text-red-500">{error}</p>
          ) : null}

          <button
            type="submit"
            className="ui-gradient mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-xl text-[13px] font-semibold text-white shadow-sm transition-opacity hover:opacity-95"
          >
            <span>Verify &amp; continue</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          <div className="mt-3.5 flex items-center justify-between">
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="inline-flex items-center gap-1 text-[12px] font-medium ui-text-muted transition-colors hover:text-[rgb(var(--black))]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Use a different identifier
            </button>
            <button
              type="button"
              onClick={handleResend}
              className="text-[12px] font-semibold text-[rgb(var(--primary-start))] transition-opacity hover:opacity-75"
            >
              {resent ? "Code resent!" : "Resend code"}
            </button>
          </div>

          <p className="mt-5 text-[12px] leading-5 ui-text-muted">
            By continuing you agree to our Terms and Privacy Policy.
          </p>
        </form>
      </div>

      <p className="text-[12px] ui-text-muted">
        Don&apos;t have an account?{" "}
        <button type="button" className="font-semibold ui-text-default hover:underline">
          Request access
        </button>
      </p>
    </AuthShell>
  );
}
