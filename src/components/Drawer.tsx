"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  label: string;
  width: string;
  children: ReactNode;
}

/** A slide-over panel. As a modal <dialog>, the browser handles Esc, the focus trap and returning focus. */
export function Drawer({ open, onClose, label, width, children }: DrawerProps) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (open && !dialog.current?.open) dialog.current?.showModal();
    if (!open) dialog.current?.close();
  }, [open]);

  return (
    <dialog
      ref={dialog}
      aria-label={label}
      className="drawer"
      style={{ "--drawer-width": width } as CSSProperties}
      onClose={() => {
        if (!dialog.current?.open) onClose(); // arrives a frame late, by when it may have been reopened
      }}
      onClick={(event) => {
        if (event.target === dialog.current) onClose(); // the backdrop
      }}
    >
      <div className="min-h-full">{children}</div>
    </dialog>
  );
}

export function CloseButton({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} aria-label="Close" className="grid size-11 shrink-0 place-items-center rounded-[3px] bg-panel hover:bg-panel-strong">
      <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
        <path d="M3 3l10 10M13 3L3 13" />
      </svg>
    </button>
  );
}
