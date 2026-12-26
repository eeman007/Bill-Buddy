import { AlertTriangle, Camera, RotateCcw } from "lucide-react";
import type { Language } from "../types/bill";
import { getCopy } from "../lib/i18n";

interface ErrorStateProps {
  language: Language;
  message: string;
  imageUrl: string | null;
  onTryAnother: () => void;
  onBackHome: () => void;
}

export function ErrorState({
  language,
  message,
  imageUrl,
  onTryAnother,
  onBackHome,
}: ErrorStateProps) {
  const copy = getCopy(language);

  return (
    <section className="animate-fade-in-up mx-auto w-full max-w-xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="rounded-2xl border border-[#E5EAE7] bg-white p-6 shadow-[0_6px_28px_rgba(17,24,39,0.05)] sm:p-8">
        <div className="flex flex-col items-center text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FEF3C7] text-[#D97706]">
            <AlertTriangle className="h-7 w-7" strokeWidth={2} aria-hidden="true" />
          </span>

          <h2 className="mt-5 text-xl font-bold text-[#111827] sm:text-2xl">
            {copy.errorDefaultTitle}
          </h2>
          <p className="mt-2.5 max-w-md text-[15px] leading-relaxed text-[#4B5563]">
            {message || copy.errorDefaultMessage}
          </p>
        </div>

        {imageUrl && (
          <div className="mx-auto mt-6 w-28 overflow-hidden rounded-xl border border-[#E5EAE7] bg-[#F6F8F7]">
            <img
              src={imageUrl}
              alt="Uploaded photo preview"
              referrerPolicy="no-referrer"
              className="aspect-[3/4] w-full object-cover"
            />
          </div>
        )}

        <div className="mt-6 rounded-xl bg-[#F6F8F7] p-4 sm:p-5">
          <p className="text-sm font-bold text-[#111827]">{copy.errorTipHeading}</p>
          <ul className="mt-2.5 space-y-2 text-sm text-[#4B5563]">
            {copy.errorTips.map((tip) => (
              <li key={tip} className="flex items-start gap-2.5">
                <Camera
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]"
                  aria-hidden="true"
                />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onTryAnother}
            className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-5 text-[15px] font-semibold text-white transition-colors hover:bg-[#0D635C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
          >
            <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{copy.tryAnotherButton}</span>
          </button>
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#E5EAE7] bg-white px-5 text-[15px] font-semibold text-[#4B5563] transition-colors hover:bg-[#F6F8F7] hover:text-[#111827] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
          >
            {copy.backHomeButton}
          </button>
        </div>
      </div>
    </section>
  );
}
