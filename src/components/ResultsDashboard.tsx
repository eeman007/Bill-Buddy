import { useState } from "react";
import {
  AlertCircle,
  Calendar,
  Lightbulb,
  Maximize2,
  Upload,
  Zap,
} from "lucide-react";
import type { BillAnalysis, Language } from "../types/bill";
import { formatPKR, getCopy } from "../lib/i18n";
import { ChargesBreakdown } from "./ChargesBreakdown";
import { AskQuestion } from "./AskQuestion";
import { BillModal } from "./BillModal";

interface ResultsDashboardProps {
  language: Language;
  billData: BillAnalysis;
  imageUrl: string | null;
  isSample: boolean;
  onUploadAnother: () => void;
}

export function ResultsDashboard({
  language,
  billData,
  imageUrl,
  isSample,
  onUploadAnother,
}: ResultsDashboardProps) {
  const copy = getCopy(language);
  const [modalOpen, setModalOpen] = useState(false);

  const dueDateText = billData.dueDate[language] || billData.dueDate.en;
  const billingMonthText =
    billData.billingMonth[language] || billData.billingMonth.en;
  const tariffText = billData.tariffLabel[language] || billData.tariffLabel.en;
  const whyText = billData.whyThisAmount[language] || billData.whyThisAmount.en;

  return (
    <div className="animate-fade-in-up mx-auto w-full max-w-5xl space-y-6 px-4 pb-16 pt-6 sm:space-y-7 sm:px-6 sm:pt-8">
      {/* Top Bar Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E5EAE7] bg-white p-4 shadow-[0_2px_12px_rgba(17,24,39,0.03)] sm:px-5">
        <div className="flex min-w-0 items-center gap-3.5">
          {imageUrl && (
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="group relative h-14 w-12 shrink-0 overflow-hidden rounded-xl border border-[#E5EAE7] bg-[#F6F8F7] transition-transform hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
              aria-label={copy.viewOriginal}
            >
              <img
                src={imageUrl}
                alt={copy.viewOriginal}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-[#111827]/0 text-white transition-colors group-hover:bg-[#111827]/45">
                <Maximize2 className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" />
              </span>
            </button>
          )}
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-[#111827]">
              <span>{billData.utilityName || copy.brand}</span>
              {billingMonthText && (
                <>
                  <span aria-hidden="true" className="text-[#9CA3AF]">
                    ·
                  </span>
                  <span className="text-[#4B5563]">{billingMonthText}</span>
                </>
              )}
              {isSample && (
                <span className="rounded-full border border-[#FDE68A] bg-[#FEF3C7] px-2.5 py-0.5 text-xs font-semibold text-[#92400E]">
                  {copy.sampleTag}
                </span>
              )}
            </div>

            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-[#4B5563] sm:text-sm">
              {billData.consumerName && (
                <span className="truncate">
                  {copy.consumerLabel}: {billData.consumerName}
                </span>
              )}
              {imageUrl && (
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="inline-flex min-h-[28px] items-center gap-1 font-semibold text-[#0F766E] underline-offset-2 hover:underline"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{copy.viewOriginal}</span>
                </button>
              )}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onUploadAnother}
          className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 rounded-xl border border-[#0F766E]/30 bg-[#F0FDFA] px-5 text-sm font-semibold text-[#0F766E] transition-colors hover:border-[#0F766E] hover:bg-[#0F766E] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] sm:w-auto"
        >
          <Upload className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="whitespace-nowrap">{copy.uploadAnother}</span>
        </button>
      </div>

      {/* 3 Hero Summary Cards */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
        {/* Card 1: Amount to Pay */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#0F766E]/25 bg-white p-6 shadow-[0_6px_24px_rgba(15,118,110,0.08)]">
          <div>
            <p className="text-sm font-semibold text-[#0F766E]">
              {copy.amountToPayLabel}
            </p>
            {billData.amountToPay !== null ? (
              <p className="tabular-nums mt-2.5 text-[2.2rem] font-extrabold leading-none tracking-tight text-[#111827] sm:text-[2.45rem]">
                {formatPKR(billData.amountToPay, language)}
              </p>
            ) : (
              <p className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#FDE68A] bg-[#FEF3C7] px-3 py-1 text-sm font-semibold text-[#92400E]">
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{copy.notVisible}</span>
              </p>
            )}
          </div>

          <div className="mt-5 border-t border-[#E5EAE7] pt-3.5 text-sm text-[#4B5563]">
            {billData.amountAfterDueDate !== null ? (
              <p className="flex flex-wrap items-center justify-between gap-2">
                <span>{copy.afterDueDateLabel}:</span>
                <span className="tabular-nums font-bold text-[#111827]">
                  {formatPKR(billData.amountAfterDueDate, language)}
                </span>
              </p>
            ) : (
              <p className="text-xs text-[#6B7280]">{copy.afterDueDateLabel}: {copy.notVisible}</p>
            )}
          </div>
        </div>

        {/* Card 2: Due Date */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#E5EAE7] bg-white p-6 shadow-[0_2px_12px_rgba(17,24,39,0.03)]">
          <div>
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-semibold text-[#4B5563]">
                {copy.dueDateLabel}
              </p>
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FEF3C7] text-[#D97706]">
                <Calendar className="h-5 w-5" aria-hidden="true" />
              </span>
            </div>

            {dueDateText ? (
              <div className="mt-3">
                <span className="inline-flex items-center rounded-xl bg-[#FEF3C7] px-3.5 py-2 text-2xl font-extrabold tracking-tight text-[#92400E] tabular-nums">
                  {dueDateText}
                </span>
              </div>
            ) : (
              <p className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#FDE68A] bg-[#FEF3C7] px-3 py-1 text-sm font-semibold text-[#92400E]">
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{copy.notVisible}</span>
              </p>
            )}
          </div>

          <p className="mt-5 border-t border-[#E5EAE7] pt-3.5 text-sm text-[#4B5563]">
            {copy.dueDateReminder}
          </p>
        </div>

        {/* Card 3: Units Used */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#E5EAE7] bg-white p-6 shadow-[0_2px_12px_rgba(17,24,39,0.03)]">
          <div>
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-semibold text-[#4B5563]">
                {copy.unitsUsedLabel}
              </p>
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F0FDFA] text-[#0F766E]">
                <Zap className="h-5 w-5" aria-hidden="true" />
              </span>
            </div>

            {billData.unitsUsed !== null ? (
              <p className="mt-2.5 flex flex-wrap items-baseline gap-2">
                <span className="tabular-nums text-[2.2rem] font-extrabold leading-none tracking-tight text-[#111827] sm:text-[2.45rem]">
                  {new Intl.NumberFormat("en-PK").format(billData.unitsUsed)}
                </span>
                <span className="text-base font-semibold text-[#4B5563]">
                  {copy.kwhUnit}
                </span>
              </p>
            ) : (
              <p className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#FDE68A] bg-[#FEF3C7] px-3 py-1 text-sm font-semibold text-[#92400E]">
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{copy.notVisible}</span>
              </p>
            )}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#E5EAE7] pt-3.5 text-xs font-semibold text-[#4B5563] sm:text-sm">
            {billData.utilityName && (
              <span className="rounded-full bg-[#F0FDFA] px-2.5 py-0.5 text-xs font-bold text-[#0F766E]">
                {billData.utilityName}
              </span>
            )}
            {billingMonthText && <span>{billingMonthText}</span>}
            {tariffText && !billingMonthText && <span>{tariffText}</span>}
          </div>
        </div>
      </section>

      {/* "Why is my bill this amount?" Callout Card */}
      <section className="rounded-2xl border border-[#CCFBF1] bg-[#F0FDFA] p-5 sm:p-6">
        <div className="flex items-start gap-3.5">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#0F766E] shadow-xs">
            <Lightbulb className="h-6 w-6" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h2 className="text-lg font-bold text-[#0F766E] sm:text-xl">
              {copy.whyTitle}
            </h2>
            <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-[#111827] sm:text-base">
              {whyText}
            </p>
          </div>
        </div>
      </section>

      {/* Main Charges Breakdown */}
      <ChargesBreakdown language={language} charges={billData.charges} />

      {/* Electricity-Saving Tips Grid */}
      {billData.tips.length > 0 && (
        <section className="rounded-2xl border border-[#E5EAE7] bg-white p-5 shadow-[0_2px_12px_rgba(17,24,39,0.03)] sm:p-7">
          <div>
            <h2 className="text-xl font-bold text-[#111827]">{copy.tipsTitle}</h2>
            <p className="mt-1.5 text-sm text-[#4B5563] sm:text-[15px]">
              {copy.tipsSubtitle}
            </p>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {billData.tips.map((tip, idx) => (
              <div
                key={`${tip.title.en}-${idx}`}
                className="flex items-start gap-3.5 rounded-2xl border border-[#E5EAE7] bg-[#F6F8F7]/65 p-4 sm:p-5"
              >
                <span className="tabular-nums flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0F766E] text-sm font-bold text-white">
                  {idx + 1}
                </span>
                <div className="min-w-0">
                  <h3 className="text-[15px] font-bold text-[#111827] sm:text-base">
                    {tip.title[language] || tip.title.en}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#4B5563]">
                    {tip.description[language] || tip.description.en}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Ask a Question Section */}
      <AskQuestion language={language} billData={billData} />

      {/* Subtle Footer Disclaimer */}
      <footer className="rounded-2xl border border-[#E5EAE7] bg-white/70 px-5 py-4 text-center text-xs leading-relaxed text-[#4B5563] sm:text-sm">
        <p>{copy.footerDisclaimer}</p>
        <p className="mt-1.5 text-[#6B7280]">{copy.footerPrivacy}</p>
      </footer>

      {/* Zoom Modal */}
      {imageUrl && (
        <BillModal
          language={language}
          imageUrl={imageUrl}
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
        />
      )}
    </div>
  );
}
