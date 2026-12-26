import { Zap } from "lucide-react";
import type { Language } from "../types/bill";
import { getCopy } from "../lib/i18n";

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onLogoClick: () => void;
}

export function Header({ language, onLanguageChange, onLogoClick }: HeaderProps) {
  const copy = getCopy(language);

  return (
    <header className="sticky top-0 z-30 border-b border-[#E5EAE7] bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
        <button
          type="button"
          onClick={onLogoClick}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2.5 rounded-xl pe-2 text-start transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
          aria-label="Bill Buddy home"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0F766E] text-white shadow-sm">
            <Zap className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
          </span>
          <span
            dir="ltr"
            className="whitespace-nowrap text-lg font-bold tracking-tight text-[#111827] sm:text-xl"
          >
            {copy.brand}
          </span>
        </button>

        <div
          role="group"
          aria-label="Language switch"
          className="inline-flex shrink-0 items-center rounded-full border border-[#E5EAE7] bg-[#F6F8F7] p-1"
        >
          <button
            type="button"
            onClick={() => onLanguageChange("en")}
            aria-pressed={language === "en"}
            className={`min-h-[36px] whitespace-nowrap rounded-full px-3.5 text-sm font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0F766E] sm:px-4 ${
              language === "en"
                ? "bg-[#0F766E] text-white shadow-sm"
                : "text-[#4B5563] hover:text-[#111827]"
            }`}
          >
            {copy.langEnglish}
          </button>
          <button
            type="button"
            onClick={() => onLanguageChange("ur")}
            aria-pressed={language === "ur"}
            className={`min-h-[36px] whitespace-nowrap rounded-full px-3.5 text-sm font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0F766E] sm:px-4 ${
              language === "ur"
                ? "bg-[#0F766E] text-white shadow-sm"
                : "text-[#4B5563] hover:text-[#111827]"
            }`}
          >
            {copy.langUrdu}
          </button>
        </div>
      </div>
    </header>
  );
}
