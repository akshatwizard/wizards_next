// "Quick answer" box: one short, factual, self-contained paragraph near the top
// of a page, written to be quotable by search and AI answer engines.
export default function AnswerBlock({ children }: { children: string }) {
    return (
        <div className="max-w-2xl rounded-xl border border-amber-600/30 bg-zinc-900/60 px-5 py-4">
            <p className="text-[11px] uppercase tracking-widest text-amber-500 mb-1.5">Quick answer</p>
            <p className="text-zinc-200 text-[13.5px] font-light leading-relaxed">{children}</p>
        </div>
    )
}
