export default function Billing() {
  return (
    <div className="ui-surface rounded-2xl border ui-border-muted p-6 shadow-[0_1px_4px_rgba(15,23,42,0.03)]">
      <p className="text-[15px] font-semibold ui-text-default">Billing</p>
      <p className="mt-0.5 text-[12.5px] ui-text-muted">You&apos;re on the Pro plan.</p>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border ui-border-muted bg-[rgb(var(--zinc-light))] p-4">
        <div>
          <p className="text-[14.5px] font-semibold ui-text-default">Pro plan</p>
          <p className="mt-0.5 text-[12.5px] ui-text-muted">
            $12 per member · billed monthly · next invoice Nov 28
          </p>
        </div>
        <button
          type="button"
          className="h-9 rounded-xl ui-gradient px-4 text-[13px] font-semibold text-white shadow-sm hover:opacity-95"
        >
          Manage
        </button>
      </div>
    </div>
  );
}
