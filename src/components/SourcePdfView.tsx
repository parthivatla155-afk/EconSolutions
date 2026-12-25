import { FileText, Download } from 'lucide-react';

export function SourcePdfView() {
  const pdfUrl = '/assets/aistudio/QUIZ_I__II_2bd39b80.pdf';

  return (
    <div className="space-y-4 max-w-5xl mx-auto">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4">
        <div className="space-y-1">
          <p className="text-xs font-mono text-slate-500">Original Question Sheet</p>
          <h2 className="text-2xl font-semibold text-slate-900 tracking-tight">
            QUIZ I &amp; II Source Document
          </h2>
        </div>

        <a
          href={pdfUrl}
          download="QUIZ_I_II.pdf"
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-slate-900 bg-white border border-slate-200 rounded-md hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
        >
          <Download className="w-3.5 h-3.5" />
          Download PDF
        </a>
      </header>

      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <div className="flex items-center gap-2 px-4 py-2.5 bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
          <FileText className="w-3.5 h-3.5 text-slate-500" />
          <span className="font-mono">QUIZ_I__II_2bd39b80.pdf</span>
          <span aria-hidden="true">·</span>
          <span>3 pages · 30 questions</span>
        </div>
        <iframe
          src={pdfUrl}
          title="Quiz I and Quiz II Source PDF"
          className="w-full h-[78vh] min-h-[600px] bg-slate-100"
        />
      </div>
    </div>
  );
}
