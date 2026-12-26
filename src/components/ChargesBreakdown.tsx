import { useState } from "react";
import { AlertCircle, ChevronDown, Layers } from "lucide-react";
import type { BillCharge, ChargeCategory, Language } from "../types/bill";
import { formatPKR, getCopy } from "../lib/i18n";

interface ChargesBreakdownProps {
  language: Language;
  charges: BillCharge[];
}

const CATEGORY_ORDER: ChargeCategory[] = ["energy", "fpa", "taxes", "other"];

const CATEGORY_STYLE: Record<ChargeCategory, { bar: string; dot: string; text: string }> = {
  energy: {
    bar: "bg-[#0F766E]",
    dot: "bg-[#0F766E]",
    text: "text-[#0F766E]",
  },
  fpa: {
    bar: "bg-[#D97706]",
    dot: "bg-[#D97706]",
    text: "text-[#B45309]",
  },
  taxes: {
    bar: "bg-[#0E7490]",
    dot: "bg-[#0E7490]",
    text: "text-[#0E7490]",
  },
  other: {
    bar: "bg-[#64748B]",
    dot: "bg-[#64748B]",
    text: "text-[#475569]",
  },
};

export function ChargesBreakdown({ language, charges }: ChargesBreakdownProps) {
  const copy = getCopy(language);
  const [expandedIds, setExpandedIds] = useState<Set<string>>(() => new Set());

  const toggleRow = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  // Compute category totals using only positive readable amounts
  const categoryTotals: Record<ChargeCategory, number> = {
    energy: 0,
    fpa: 0,
    taxes: 0,
    other: 0,
  };

  for (const charge of charges) {
    if (charge.isReadable && typeof charge.amount === "number" && charge.amount > 0) {
      categoryTotals[charge.category] += charge.amount;
    }
  }

  const grandTotal = CATEGORY_ORDER.reduce((sum, cat) => sum + categoryTotals[cat], 0);
  const visibleSegments = CATEGORY_ORDER.filter((cat) => categoryTotals[cat] > 0);

  return (
    <section className="rounded-2xl border border-[#E5EAE7] bg-white p-5 shadow-[0_2px_12px_rgba(17,24,39,0.03)] sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="flex items-center gap-2.5 text-xl font-bold text-[#111827]">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F0FDFA] text-[#0F766E]">
              <Layers className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>{copy.breakdownTitle}</span>
          </h2>
          <p className="mt-1.5 text-sm text-[#4B5563] sm:text-[15px]">
            {copy.breakdownSubtitle}
          </p>
        </div>
      </div>

      {/* Horizontal Stacked Bar */}
      {grandTotal > 0 ? (
        <div className="mt-6">
          <div
            role="img"
            aria-label={visibleSegments
              .map(
                (cat) =>
                  `${copy.categoryLabels[cat]} ${Math.round((categoryTotals[cat] / grandTotal) * 100)}%`,
              )
              .join(", ")}
            className="flex h-4 w-full gap-0.5 overflow-hidden rounded-full bg-[#F6F8F7] p-0.5"
          >
            {visibleSegments.map((cat) => {
              const pct = Math.max(2, (categoryTotals[cat] / grandTotal) * 100);
              return (
                <div
                  key={cat}
                  style={{ width: `${pct}%` }}
                  className={`h-full rounded-sm transition-all duration-300 first:rounded-s-full last:rounded-e-full ${CATEGORY_STYLE[cat].bar}`}
                  title={`${copy.categoryLabels[cat]}: ${formatPKR(categoryTotals[cat], language)}`}
                />
              );
            })}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {visibleSegments.map((cat) => {
              const pct = Math.round((categoryTotals[cat] / grandTotal) * 100);
              return (
                <div key={cat} className="rounded-xl bg-[#F6F8F7] px-3.5 py-2.5">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#4B5563]">
                    <span
                      aria-hidden="true"
                      className={`h-2.5 w-2.5 shrink-0 rounded-sm ${CATEGORY_STYLE[cat].dot}`}
                    />
                    <span className="truncate">{copy.categoryLabels[cat]}</span>
                  </div>
                  <div className="mt-1 flex items-baseline justify-between gap-2">
                    <span className="tabular-nums text-sm font-bold text-[#111827]">
                      {formatPKR(categoryTotals[cat], language)}
                    </span>
                    <span className={`tabular-nums text-xs font-semibold ${CATEGORY_STYLE[cat].text}`}>
                      {pct}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="mt-5 rounded-xl bg-[#F6F8F7] px-4 py-3 text-sm text-[#4B5563]">
          {copy.noBreakdownData}
        </div>
      )}

      {/* Charge Rows */}
      {charges.length > 0 && (
        <div className="mt-6 divide-y divide-[#E5EAE7] border-t border-[#E5EAE7]">
          {charges.map((charge) => {
            const isExpanded = expandedIds.has(charge.id);
            const sharePct =
              grandTotal > 0 && charge.isReadable && charge.amount !== null && charge.amount > 0
                ? Math.round((charge.amount / grandTotal) * 100)
                : null;
            const style = CATEGORY_STYLE[charge.category];

            return (
              <div key={charge.id} className="py-1">
                <button
                  type="button"
                  onClick={() => toggleRow(charge.id)}
                  aria-expanded={isExpanded}
                  className="flex min-h-[56px] w-full flex-col gap-1.5 rounded-xl px-2 py-3 text-start transition-colors hover:bg-[#F6F8F7] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0F766E] sm:px-3"
                >
                  <div className="flex w-full items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className={`h-2.5 w-2.5 shrink-0 rounded-sm ${style.dot}`}
                      />
                      <span className="text-[15px] font-bold text-[#111827] sm:text-base">
                        {charge.label[language] || charge.label.en}
                      </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-2.5">
                      {charge.isReadable && charge.amount !== null ? (
                        <div className="text-end">
                          <span className="tabular-nums text-[15px] font-bold text-[#111827] sm:text-base">
                            {formatPKR(charge.amount, language)}
                          </span>
                          {sharePct !== null && sharePct > 0 && (
                            <span className="tabular-nums ms-2 hidden text-xs font-medium text-[#6B7280] sm:inline">
                              {sharePct}%
                            </span>
                          )}
                        </div>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#FDE68A] bg-[#FEF3C7] px-2.5 py-1 text-xs font-semibold text-[#92400E]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{copy.notVisible}</span>
                        </span>
                      )}
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#6B7280] transition-transform duration-200 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  {/* Plain-language 1-line explanation directly underneath */}
                  <p className="ps-5 text-sm leading-relaxed text-[#4B5563]">
                    {charge.explanation[language] || charge.explanation.en}
                  </p>

                  {isExpanded && (
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 ps-5 text-xs text-[#6B7280]">
                      <span>
                        {copy.categoryLabels[charge.category]}
                      </span>
                      {sharePct !== null && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">
                            {language === "ur"
                              ? `کل چارجز کا ${sharePct}%`
                              : `${sharePct}% of itemized charges`}
                          </span>
                        </>
                      )}
                    </div>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
