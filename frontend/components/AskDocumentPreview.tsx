export default function AskDocumentPreview() {
  return (
    <div className="relative">
      <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-[#d8c5b0]/40 blur-3xl" />

      <div className="relative rounded-[2rem] border border-[#d8c5b0] bg-[#efe6da] p-6 shadow-2xl shadow-[#38271d]/10 md:p-8">
        {/* Card header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#d8c5b0] pb-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a77b55]">
              Ask your document
            </p>
            <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#d8c5b0] bg-[#fbf8f2] px-3.5 py-1.5 text-xs font-semibold text-[#38271d]">
              <span aria-hidden="true">📄</span>
              <span>Service_Agreement.pdf</span>
            </div>
          </div>

          <span className="rounded-full border border-[#cbb69e] bg-[#ede1d2] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#765139]">
            Example
          </span>
        </div>

        {/* Conversation preview */}
        <div className="mt-6 space-y-5">
          {/* User question */}
          <div className="flex justify-end">
            <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-[#60432f] px-5 py-3.5 text-sm font-medium leading-6 text-[#fff8ed] shadow-sm">
              When does this contract renew?
            </div>
          </div>

          {/* AI answer (animates once, respects prefers-reduced-motion) */}
          <div className="answer-reveal flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#765139] text-sm text-[#f5efe6]">
              ✦
            </div>

            <div className="flex-1 rounded-2xl rounded-tl-sm border border-[#d8c5b0] bg-[#fbf8f2] p-5">
              <p className="text-sm leading-7 text-[#38271d]">
                It renews automatically on 1 April unless either party gives 30
                days&apos; notice.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#e5d8c7] pt-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ede1d2] px-3 py-1 text-[11px] font-semibold text-[#60432f]">
                  <span aria-hidden="true">§</span>
                  Page 4, Clause 7.2
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
