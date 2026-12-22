import { ArrowRight, FileText, FileUp, GitBranch, ScanText, ShieldCheck, Sparkles } from "lucide-react";

export function InvoiceWorkflowPreview() {
  return (
    <div
      role="img"
      aria-label="Invoice workflow architecture: upload a PDF and extract text, choose offline rules or Gemini AI, then validate and prepare the structured result for human review."
      className="relative isolate flex h-full min-h-0 w-full flex-col justify-between overflow-hidden bg-[#f5efe7] text-[#28211f] p-[4%]"
      style={{ backgroundImage: "radial-gradient(rgba(125,52,49,.13) .7px, transparent .7px)", backgroundSize: "13px 13px" }}
    >
      <div className="flex items-center justify-between gap-2 border-b border-[#a42b36]/20 pb-[2%]">
        <span className="inline-flex min-w-0 items-center gap-1.5 text-[clamp(9px,1.3vw,15px)] font-semibold tracking-tight">
          <GitBranch className="h-4 w-4 shrink-0 text-[#a42b36]" aria-hidden="true" />
          Invoice processing
        </span>
        <span className="shrink-0 border border-[#a42b36]/25 bg-[#f5efe7] px-1.5 py-1 text-[clamp(7px,0.85vw,10px)] font-mono uppercase tracking-wider text-[#a42b36]">
          Workflow preview
        </span>
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1.1fr)_auto_minmax(0,1fr)] items-center gap-[2%] py-[3%]">
        <div className="flex min-w-0 flex-col items-start gap-1.5 border border-[#a42b36]/30 bg-[#fffbf4] px-[10%] py-[12%] shadow-sm">
          <FileUp className="h-4 w-4 text-[#a42b36] sm:h-6 sm:w-6" aria-hidden="true" />
          <span className="text-[clamp(9px,1.4vw,16px)] font-bold leading-tight">PDF invoice</span>
          <span className="text-[clamp(8px,1vw,12px)] leading-tight text-[#665650]">Upload &amp; extract text</span>
        </div>
        <ArrowRight className="h-3 w-3 shrink-0 text-[#a42b36] sm:h-4 sm:w-4" aria-hidden="true" />

        <div className="grid min-w-0 gap-1.5 sm:gap-2">
          <div className="flex min-w-0 items-center gap-1.5 border border-[#a42b36]/30 bg-[#fffbf4] px-[7%] py-[8%]">
            <ScanText className="h-3.5 w-3.5 shrink-0 text-[#a42b36] sm:h-5 sm:w-5" aria-hidden="true" />
            <span className="min-w-0 text-[clamp(8px,1.15vw,13px)] font-semibold leading-tight">Offline rules</span>
          </div>
          <div className="flex min-w-0 items-center gap-1.5 border border-[#a42b36] bg-[#a42b36] px-[7%] py-[8%] text-white">
            <Sparkles className="h-3.5 w-3.5 shrink-0 sm:h-5 sm:w-5" aria-hidden="true" />
            <span className="min-w-0 text-[clamp(8px,1.15vw,13px)] font-semibold leading-tight">Gemini AI</span>
          </div>
        </div>
        <ArrowRight className="h-3 w-3 shrink-0 text-[#a42b36] sm:h-4 sm:w-4" aria-hidden="true" />

        <div className="flex min-w-0 flex-col items-start gap-1.5 border border-[#a42b36]/30 bg-[#fffbf4] px-[10%] py-[12%] shadow-sm">
          <ShieldCheck className="h-4 w-4 text-[#a42b36] sm:h-6 sm:w-6" aria-hidden="true" />
          <span className="text-[clamp(9px,1.4vw,16px)] font-bold leading-tight">Validate</span>
          <span className="text-[clamp(8px,1vw,12px)] leading-tight text-[#665650]">Structured data &amp; review</span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-[#a42b36]/20 pt-[2%] text-[clamp(8px,1.05vw,12px)] text-[#665650]">
        <span className="inline-flex items-center gap-1">
          <FileText className="h-3.5 w-3.5 shrink-0 text-[#a42b36]" aria-hidden="true" />
          <span>n8n · Gemini · JavaScript</span>
        </span>
        <span className="text-right font-medium text-[#a42b36]">Human review required</span>
      </div>
    </div>
  );
}
