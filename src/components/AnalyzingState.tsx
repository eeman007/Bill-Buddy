import { useEffect, useState } from "react";
import { Check, FileSearch } from "lucide-react";
import type { Language } from "../types/bill";
import { getCopy } from "../lib/i18n";

interface AnalyzingStateProps {
  language: Language;
  imageUrl: string | null;
  onCancel: () => void;
}

export function AnalyzingState({
  language,
  imageUrl,
  onCancel,
}: AnalyzingStateProps) {
  const copy = getCopy(language);
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setStepIndex((prev) => (prev + 1) % copy.analyzingMessages.length);
    }, 2200);
    return () => window.clearInterval(id);
  }, [copy.analyzingMessages.length]);

  return (
    <section
      aria-live="polite"
      className="animate-fade-in-up mx-auto w-full max-w-xl px-4 py-14 sm:px-6 sm:py-20"
    >
      <div className="rounded-2xl border border-[#E5EAE7] bg-white p-6 text-center shadow-[0_8px_30px_rgba(15,118,110,0.06)] sm:p-8">
        {/* Thumbnail Preview */}
        <div className="mx-auto mb-6 w-36 overflow-hidden rounded-xl border border-[#E5EAE7] bg-[#F6F8F7] shadow-sm sm:w-40">
          {imageUrl ? (
            <div className="relative aspect-[3/4] w-full">
              <img
                src={imageUrl}
                alt="Uploaded electricity bill preview"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-[#0F766E]/10" />
            </div>
          ) : (
            <div className="flex aspect-[3/4] w-full items-center justify-center text-[#0F766E]">
              <FileSearch className="h-10 w-10" aria-hidden="true" />
            </div>
          )}
        </div>

        <h2 className="text-xl font-bold text-[#111827] sm:text-2xl">
          {copy.analyzingTitle}
        </h2>
        <p className="mt-2 text-sm text-[#4B5563] sm:text-[15px]">
          {copy.analyzingSubtitle}
        </p>

        {/* Animated Progress Bar */}
        <div className="mx-auto mt-6 h-2 w-full max-w-sm overflow-hidden rounded-full bg-[#E5EAE7]">
          <div className="animate-progress-glide h-full w-2/3 rounded-full bg-[#0F766E]" />
        </div>

        {/* Active Rotating Message */}
        <p
          key={stepIndex}
          className="animate-fade-in mt-4 min-h-[28px] text-[15px] font-semibold text-[#0F766E]"
        >
          {copy.analyzingMessages[stepIndex]}
        </p>

        {/* Step Checklist */}
        <ul className="mx-auto mt-5 flex max-w-sm flex-col gap-2 text-start">
          {copy.analyzingMessages.map((msg, idx) => {
            const done = idx < stepIndex;
            const active = idx === stepIndex;
            return (
              <li
                key={msg}
                className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm transition-colors ${
                  active
                    ? "bg-[#F0FDFA] font-semibold text-[#0F766E]"
                    : done
                      ? "bg-[#F6F8F7] text-[#4B5563]"
                      : "text-[#6B7280]"
                }`}
              >
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-xs ${
                    done
                      ? "border-[#0F766E] bg-[#0F766E] text-white"
                      : active
                        ? "border-[#0F766E] bg-white text-[#0F766E]"
                        : "border-[#D1D5DB] bg-white"
                  }`}
                  aria-hidden="true"
                >
                  {done ? <Check className="h-3.5 w-3.5" strokeWidth={2.5} /> : idx + 1}
                </span>
                <span>{msg}</span>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          onClick={onCancel}
          className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#E5EAE7] bg-white px-5 text-sm font-semibold text-[#4B5563] transition-colors hover:bg-[#F6F8F7] hover:text-[#111827] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
        >
          {copy.cancelButton}
        </button>
      </div>
    </section>
  );
}
