import type { ReactNode } from "react";

type AuthShellProps = {
  children: ReactNode;
  rightPanel?: ReactNode;
};

export default function AuthShell({ children, rightPanel }: AuthShellProps) {
  return (
    <div className="ui-page-bg grid min-h-screen grid-cols-1 lg:grid-cols-2">
      {/* LEFT — form panel */}
      <section className="ui-surface relative flex min-h-screen flex-col border-r ui-border-muted px-8 py-6 sm:px-10 sm:py-7">
        {children}
      </section>

      {/* RIGHT — feature showcase panel */}
      <aside className="ui-right-panel hidden min-h-screen lg:flex items-center justify-center px-12">
        <div className="w-full max-w-[440px]">
          {rightPanel}
        </div>
      </aside>
    </div>
  );
}
