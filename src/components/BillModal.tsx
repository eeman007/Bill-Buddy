import { useEffect, useState } from "react";
import { RotateCcw, X, ZoomIn, ZoomOut } from "lucide-react";
import type { Language } from "../types/bill";
import { getCopy } from "../lib/i18n";

interface BillModalProps {
  language: Language;
  imageUrl: string;
  isOpen: boolean;
  onClose: () => void;
}

export function BillModal({ language, imageUrl, isOpen, onClose }: BillModalProps) {
  const copy = getCopy(language);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    if (!isOpen) {
      setZoom(1);
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={copy.modalTitle}
      className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/70 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#E5EAE7] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-[#E5EAE7] px-4 py-3 sm:px-5">
          <h3 className="truncate text-base font-bold text-[#111827]">
            {copy.modalTitle}
          </h3>
          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.25).toFixed(2)))}
              aria-label={copy.zoomOut}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E5EAE7] bg-[#F6F8F7] text-[#111827] transition-colors hover:bg-[#E5EAE7]"
            >
              <ZoomOut className="h-4 w-4" aria-hidden="true" />
            </button>
            <span
              dir="ltr"
              className="tabular-nums hidden min-w-[3.2rem] text-center text-xs font-semibold text-[#4B5563] sm:inline"
            >
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(2.5, +(z + 0.25).toFixed(2)))}
              aria-label={copy.zoomIn}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E5EAE7] bg-[#F6F8F7] text-[#111827] transition-colors hover:bg-[#E5EAE7]"
            >
              <ZoomIn className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setZoom(1)}
              aria-label={copy.resetZoom}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E5EAE7] bg-[#F6F8F7] text-[#111827] transition-colors hover:bg-[#E5EAE7]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label={copy.closeModal}
              className="ms-1 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#111827] text-white transition-colors hover:bg-[#1F2937]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto bg-[#F6F8F7] p-4 sm:p-6">
          <div className="flex min-h-full items-start justify-center">
            <img
              src={imageUrl}
              alt={copy.modalTitle}
              referrerPolicy="no-referrer"
              style={{ width: `${Math.round(zoom * 100)}%`, maxWidth: zoom === 1 ? "100%" : "none" }}
              className="h-auto rounded-xl border border-[#E5EAE7] bg-white shadow-sm transition-[width] duration-150"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
