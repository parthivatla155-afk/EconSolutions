import {
  Check,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  Info,
} from 'lucide-react';
import type { QuestionSolution } from '../types/quiz';
import { PPFTableChart } from './diagrams/PPFTableChart';
import { PPFShiftChart } from './diagrams/PPFShiftChart';
import { IndifferenceCurveChart } from './diagrams/IndifferenceCurveChart';
import { BudgetConstraintChart } from './diagrams/BudgetConstraintChart';
import { MarginalAirlineSim } from './diagrams/MarginalAirlineSim';

interface Props {
  solution: QuestionSolution;
  isReviewed: boolean;
  onToggleReviewed: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  prevLabel?: string;
  nextLabel?: string;
  compactPrintMode?: boolean;
}

export function SolutionView({
  solution,
  isReviewed,
  onToggleReviewed,
  onPrev,
  onNext,
  prevLabel,
  nextLabel,
  compactPrintMode = false,
}: Props) {
  const verdictStyles =
    solution.verdictTone === 'positive'
      ? {
          wrap: 'border-emerald-200 bg-emerald-50/70 text-emerald-950',
          label: 'text-emerald-800',
          Icon: CheckCircle2,
        }
      : solution.verdictTone === 'negative'
      ? {
          wrap: 'border-rose-200 bg-rose-50/70 text-rose-950',
          label: 'text-rose-800',
          Icon: XCircle,
        }
      : {
          wrap: 'border-blue-200 bg-blue-50/60 text-slate-900',
          label: 'text-blue-800',
          Icon: Info,
        };

  const VerdictIcon = verdictStyles.Icon;

  return (
    <article className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-7 print-full print-break-avoid">
      {/* Header Metadata (Unboxed, Zero-Pill) */}
      <header className="space-y-3 border-b border-slate-200 pb-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="font-mono font-semibold text-slate-800">
              {solution.quiz === 'quiz1' ? 'Quiz I' : 'Quiz II'} · Question {solution.number}
            </span>
            <span aria-hidden="true">·</span>
            <span>{solution.topic}</span>
          </div>

          {!compactPrintMode && (
            <button
              type="button"
              onClick={onToggleReviewed}
              className={`no-print inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isReviewed
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Check className="w-3.5 h-3.5" />
              {isReviewed ? 'Reviewed' : 'Mark Reviewed'}
            </button>
          )}
        </div>

        <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 leading-snug tracking-tight">
          {solution.shortTitle}
        </h2>

        <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed max-w-[74ch]">
          {solution.questionText}
        </p>

        {solution.pdfNote && (
          <p className="text-xs text-slate-500 italic">
            Note: {solution.pdfNote}
          </p>
        )}
      </header>

      {/* Final Answer / Verdict Summary (Hairline border, NO thick left bar) */}
      <section
        aria-label="Key Answer"
        className={`rounded-lg border p-4 sm:p-5 space-y-2 ${verdictStyles.wrap}`}
      >
        <div className={`flex items-center gap-2 text-sm font-semibold ${verdictStyles.label}`}>
          <VerdictIcon className="w-4 h-4 shrink-0" />
          <span>Answer: {solution.verdictLabel}</span>
        </div>
        <p className="text-sm text-slate-800 leading-relaxed">
          {solution.verdictSummary}
        </p>
        {solution.keyFormula && (
          <div className="pt-1 font-mono text-xs sm:text-[13px] text-slate-900 tabular-nums">
            {solution.keyFormula}
          </div>
        )}
      </section>

      {/* Interactive Diagram Stage */}
      {solution.diagram && (
        <section aria-label="Diagram" className="space-y-3">
          <h3 className="text-sm font-semibold text-slate-900">
            Graphical Analysis
          </h3>
          {solution.diagram.kind === 'ppf-table' && (
            <PPFTableChart config={solution.diagram} />
          )}
          {solution.diagram.kind === 'ppf-shift' && (
            <PPFShiftChart config={solution.diagram} />
          )}
          {solution.diagram.kind === 'ic-proof' && (
            <IndifferenceCurveChart config={solution.diagram} />
          )}
          {solution.diagram.kind === 'budget' && (
            <BudgetConstraintChart config={solution.diagram} />
          )}
          {solution.diagram.kind === 'marginal-airline' && (
            <MarginalAirlineSim config={solution.diagram} />
          )}
        </section>
      )}

      {/* Data Table */}
      {solution.table && (
        <section aria-label="Schedule and Calculations" className="space-y-2.5">
          <h3 className="text-sm font-semibold text-slate-900">
            {solution.table.caption}
          </h3>
          <div className="overflow-x-auto rounded-lg border border-slate-200">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  {solution.table.columns.map((col) => (
                    <th
                      key={col.key}
                      className={`px-3.5 py-2.5 text-xs font-semibold text-slate-700 whitespace-nowrap ${
                        col.align === 'right'
                          ? 'text-right'
                          : col.align === 'center'
                          ? 'text-center'
                          : 'text-left'
                      }`}
                    >
                      {col.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {solution.table.rows.map((row, idx) => {
                  const firstVal = row[solution.table!.columns[0].key] || '';
                  const isHighlight =
                    firstVal.includes('Test') ||
                    firstVal.includes('Crossover') ||
                    firstVal.startsWith('Net marginal');
                  return (
                    <tr
                      key={idx}
                      className={isHighlight ? 'bg-blue-50/50 font-medium' : 'bg-white'}
                    >
                      {solution.table!.columns.map((col) => (
                        <td
                          key={col.key}
                          className={`px-3.5 py-2 text-[13px] text-slate-800 whitespace-nowrap ${
                            col.align === 'right'
                              ? 'text-right font-mono tabular-nums'
                              : col.align === 'center'
                              ? 'text-center font-mono'
                              : 'text-left'
                          }`}
                        >
                          {row[col.key]}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Step-by-Step Analysis */}
      <section aria-label="Step-by-Step Analysis" className="space-y-4">
        <h3 className="text-sm font-semibold text-slate-900">
          Step-by-Step Analysis
        </h3>
        <ol className="space-y-4">
          {solution.steps.map((step, idx) => (
            <li key={idx} className="grid grid-cols-[28px_1fr] gap-3 items-start">
              <span className="font-mono text-xs font-semibold text-blue-700 pt-0.5 tabular-nums">
                {String(idx + 1).padStart(2, '0')}.
              </span>
              <div className="space-y-1.5">
                <h4 className="text-sm font-semibold text-slate-900">
                  {step.heading}
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed max-w-[72ch]">
                  {step.body}
                </p>
                {step.formula && (
                  <p className="font-mono text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded px-3 py-2 inline-block max-w-full overflow-x-auto tabular-nums">
                    {step.formula}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Conclusion */}
      <section className="border-t border-slate-200 pt-5 space-y-1.5">
        <h3 className="text-xs font-semibold text-slate-500">
          Exam-Ready Conclusion
        </h3>
        <p className="text-sm font-medium text-slate-900 leading-relaxed max-w-[74ch]">
          {solution.conclusion}
        </p>
      </section>

      {/* Previous / Next Navigation */}
      {!compactPrintMode && (onPrev || onNext) && (
        <nav
          aria-label="Question navigation"
          className="no-print border-t border-slate-200 pt-5 flex items-center justify-between gap-4"
        >
          {onPrev ? (
            <button
              type="button"
              onClick={onPrev}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 border border-slate-200 rounded-md hover:bg-slate-50 transition-colors cursor-pointer min-w-0"
            >
              <ChevronLeft className="w-4 h-4 shrink-0" />
              <span className="truncate max-w-[180px] sm:max-w-[260px]">
                {prevLabel || 'Previous'}
              </span>
            </button>
          ) : (
            <div />
          )}

          {onNext ? (
            <button
              type="button"
              onClick={onNext}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-slate-900 rounded-md hover:bg-slate-800 transition-colors cursor-pointer min-w-0"
            >
              <span className="truncate max-w-[180px] sm:max-w-[260px]">
                {nextLabel || 'Next'}
              </span>
              <ChevronRight className="w-4 h-4 shrink-0" />
            </button>
          ) : (
            <div />
          )}
        </nav>
      )}
    </article>
  );
}
