"use client";

import { useEffect } from "react";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  labelledBy?: string;
  closeLabel?: string;
  children: React.ReactNode;
}

export function Modal({
  open,
  onClose,
  labelledBy,
  closeLabel = "Fermer",
  children,
}: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby={labelledBy}>
      <div className="modal__backdrop" onClick={onClose} aria-hidden="true" data-modal-close />
      <div className="modal__panel">
        <button className="modal__close" onClick={onClose} data-modal-close aria-label={closeLabel}>
          ×
        </button>
        <div className="modal__body">{children}</div>
      </div>
    </div>
  );
}
