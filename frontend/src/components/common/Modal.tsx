import type { ReactNode } from "react";
import { X } from "lucide-react";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  maxWidthClass?: string;
  children: ReactNode;
}

export default function Modal({
  open,
  onClose,
  title,
  subtitle,
  maxWidthClass = "max-w-[460px]",
  children,
}: ModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-black/50 px-4 backdrop-blur-[1px]"
      onClick={onClose}
    >
      <div
        className={`w-full ${maxWidthClass} rounded-2xl border ui-border-muted ui-surface p-6 shadow-xl`}
        onClick={(e) => e.stopPropagation()}
      >
        {(title || subtitle) && (
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              {title ? <p className="text-base font-bold ui-text-default">{title}</p> : null}
              {subtitle ? <p className="mt-1 text-xs ui-text-muted">{subtitle}</p> : null}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="rounded-lg p-1 ui-text-muted transition hover:bg-[rgb(var(--zinc-light))] hover:text-[rgb(var(--black))]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}
        {children}
      </div>
    </div>
  );
}

