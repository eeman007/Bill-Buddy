import { useRef, useState } from "react";
import {
  ArrowRight,
  Camera,
  FileText,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  Upload,
} from "lucide-react";
import type { Language } from "../types/bill";
import { getCopy } from "../lib/i18n";

interface HeroUploadProps {
  language: Language;
  onFileSelected: (file: File) => void;
  onTrySample: () => void;
  uploadError: string | null;
}

export function HeroUpload({
  language,
  onFileSelected,
  onTrySample,
  uploadError,
}: HeroUploadProps) {
  const copy = getCopy(language);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileSelected(file);
    }
    e.target.value = "";
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      onFileSelected(file);
    }
  };

  const stepIcons = [Camera, Sparkles, Lightbulb];

  return (
    <section className="animate-fade-in-up mx-auto w-full max-w-3xl px-4 pb-16 pt-10 sm:px-6 sm:pt-14">
      {/* Headline & Subtitle */}
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-balance text-[2rem] font-extrabold leading-tight tracking-tight text-[#111827] sm:text-[2.65rem]">
          {copy.heroHeadline}
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#4B5563] sm:text-lg">
          {copy.heroSubtitle}
        </p>
      </div>

      {/* Prominent Upload Card */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`mt-8 rounded-2xl border-2 border-dashed bg-white p-6 text-center shadow-[0_6px_28px_rgba(15,118,110,0.06)] transition-all duration-200 sm:p-10 ${
          isDragging
            ? "scale-[1.01] border-[#0F766E] bg-[#F0FDFA]"
            : "border-[#0F766E]/35 hover:border-[#0F766E]/60"
        }`}
      >
        {/* Hidden File Inputs */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleInputChange}
          className="sr-only"
          aria-label={copy.uploadButton}
        />
        <input
          ref={cameraInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          capture="environment"
          onChange={handleInputChange}
          className="sr-only"
          aria-label={copy.takePhotoButton}
        />

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#ECFDF5] text-[#0F766E]">
          <Upload className="h-7 w-7" strokeWidth={2} aria-hidden="true" />
        </div>

        <h2 className="mt-5 text-xl font-bold text-[#111827] sm:text-2xl">
          {copy.dropTitle}
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-[#4B5563] sm:text-[15px]">
          {copy.dropHint}
        </p>

        {/* Action Buttons */}
        <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-xl bg-[#0F766E] px-6 py-3 text-[15px] font-semibold text-white shadow-sm transition-all duration-150 hover:bg-[#0D635C] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
          >
            <Upload className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span className="whitespace-nowrap">{copy.uploadButton}</span>
          </button>

          <button
            type="button"
            onClick={() => cameraInputRef.current?.click()}
            className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-xl border border-[#E5EAE7] bg-[#F6F8F7] px-6 py-3 text-[15px] font-semibold text-[#111827] transition-all duration-150 hover:border-[#0F766E]/40 hover:bg-[#ECFDF5] hover:text-[#0F766E] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
          >
            <Camera className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span className="whitespace-nowrap">{copy.takePhotoButton}</span>
          </button>
        </div>

        {uploadError && (
          <div
            role="alert"
            className="mx-auto mt-5 max-w-md rounded-xl border border-[#FDE68A] bg-[#FEF3C7] px-4 py-3 text-sm font-medium text-[#92400E]"
          >
            {uploadError}
          </div>
        )}

        {/* Secondary Sample Action */}
        <div className="mt-6 border-t border-[#E5EAE7] pt-5">
          <p className="text-sm text-[#4B5563]">{copy.sampleHelper}</p>
          <button
            type="button"
            onClick={onTrySample}
            className="mt-2.5 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#0F766E]/30 bg-white px-5 py-2 text-sm font-semibold text-[#0F766E] transition-colors hover:border-[#0F766E] hover:bg-[#F0FDFA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
          >
            <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="whitespace-nowrap">{copy.trySampleButton}</span>
          </button>
        </div>
      </div>

      {/* 3-Step Horizontal Mini-Guide */}
      <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-center sm:gap-2">
        {copy.steps.map((step, idx) => {
          const Icon = stepIcons[idx];
          return (
            <div key={step.title} className="contents">
              <div className="flex items-start gap-3.5 rounded-2xl border border-[#E5EAE7] bg-white px-4 py-4 sm:flex-col sm:items-center sm:text-center">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F0FDFA] text-[#0F766E]">
                  <Icon className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[15px] font-bold text-[#111827]">
                    {step.title}
                  </p>
                  <p className="mt-0.5 text-sm text-[#4B5563]">{step.desc}</p>
                </div>
              </div>
              {idx < copy.steps.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden items-center justify-center text-[#9CA3AF] sm:flex"
                >
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Privacy Badge */}
      <div className="mt-7 flex justify-center">
        <p className="inline-flex items-center gap-2 rounded-full border border-[#E5EAE7] bg-white px-4 py-2 text-center text-xs font-medium text-[#4B5563] sm:text-sm">
          <ShieldCheck
            className="h-4 w-4 shrink-0 text-[#0F766E]"
            aria-hidden="true"
          />
          <span>{copy.privacyBadge}</span>
        </p>
      </div>
    </section>
  );
}
