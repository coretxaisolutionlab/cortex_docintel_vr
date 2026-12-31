import Link from "next/link";
import AskDocumentPreview from "@/components/AskDocumentPreview";
import { tools } from "@/lib/tools";

export default function HomePage() {
  return (
    <div className="overflow-hidden bg-[#f5efe6] text-[#38271d]">
      {/* HERO SECTION */}
      <section className="px-5 pb-20 pt-16 md:px-10 md:pb-28 md:pt-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d8c5b0] bg-[#efe6da] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#765139]">
              <span className="h-2 w-2 rounded-full bg-[#a77b55]" />
              Intelligent Document Workspace
            </span>

            <h1 className="mt-7 max-w-2xl text-5xl font-semibold leading-[1.12] tracking-tight text-[#38271d] md:text-7xl">
              Your documents.
              <br />
              <span className="font-serif italic text-[#a77b55]">
                Smarter than ever.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-[#806d5c] md:text-lg">
              Discover a smarter way to work with documents. Upload, analyse,
              summarise and find the information you need with the power of AI.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/#tools"
                className="rounded-xl bg-[#765139] px-7 py-4 text-sm font-semibold text-[#f5efe6] shadow-lg shadow-[#765139]/15 transition hover:-translate-y-1 hover:bg-[#5d3e2b]"
              >
                Get Started →
              </Link>

              <Link
                href="/#tools"
                className="rounded-xl border border-[#cdb69e] px-7 py-4 text-sm font-semibold text-[#765139] transition hover:bg-[#efe6da]"
              >
                Explore AI Tools
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap gap-8 border-t border-[#d8c5b0] pt-7">
              <div>
                <p className="text-2xl font-semibold text-[#38271d]">01</p>
                <p className="mt-1 text-xs tracking-wide text-[#806d5c]">
                  Upload documents
                </p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-[#38271d]">02</p>
                <p className="mt-1 text-xs tracking-wide text-[#806d5c]">
                  Analyse with AI
                </p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-[#38271d]">03</p>
                <p className="mt-1 text-xs tracking-wide text-[#806d5c]">
                  Get insights
                </p>
              </div>
            </div>
          </div>

          {/* ASK YOUR DOCUMENT PREVIEW CARD */}
          <AskDocumentPreview />
        </div>
      </section>

      {/* DIVIDER */}
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="h-px bg-[#d8c5b0]" />
      </div>

      {/* ALL TOOLS SECTION */}
      <section id="tools" className="scroll-mt-24 px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#a77b55]">
                All tools
              </p>
              <h2 className="mt-4 max-w-xl text-4xl font-semibold tracking-tight text-[#38271d] md:text-5xl">
                A better way to work with information.
              </h2>
            </div>

            <Link
              href="/tools"
              className="text-sm font-semibold text-[#765139] transition hover:text-[#a77b55]"
            >
              Search &amp; filter tools →
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tools.map((tool) => (
              <Link
                key={tool.title}
                href={tool.href}
                className="group flex h-full flex-col rounded-2xl border border-[#d8c5b0] bg-[#efe6da] p-7 transition duration-300 hover:-translate-y-1.5 hover:border-[#a77b55] hover:shadow-xl hover:shadow-[#38271d]/10"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#fbf8f2] text-2xl">
                    {tool.icon}
                  </div>
                  <span className="text-xl text-[#765139] transition group-hover:translate-x-1">
                    ↗
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-semibold text-[#38271d]">
                  {tool.title}
                </h3>

                <p className="mt-2 flex-1 truncate text-sm leading-6 text-[#806d5c]">
                  {tool.description}
                </p>

                <span className="mt-5 inline-flex text-sm font-semibold text-[#765139] group-hover:underline">
                  Open Tool →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-[#ede1d2] px-5 py-20 md:px-10 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#a77b55]">
              The process
            </p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-[#38271d] md:text-5xl">
              Three steps. More clarity.
            </h2>
            <p className="mt-5 leading-7 text-[#806d5c]">
              Get more from your documents without the complicated workflow.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Upload",
                description:
                  "Choose your document and add it to your workspace.",
              },
              {
                number: "02",
                title: "Explore",
                description:
                  "Select an AI tool to analyse and understand your content.",
              },
              {
                number: "03",
                title: "Get Results",
                description:
                  "Find answers, summaries and useful insights in less time.",
              },
            ].map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-[#d8c5b0] bg-[#f5efe6] p-8"
              >
                <p className="font-serif text-4xl italic text-[#a77b55]">
                  {step.number}
                </p>
                <h3 className="mt-8 text-2xl font-semibold text-[#38271d]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#806d5c]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#38271d] px-7 py-16 text-center md:px-16 md:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#c9a987]">
            Make your next document count
          </p>

          <h2 className="mx-auto mt-6 max-w-3xl font-serif text-4xl italic leading-tight text-[#f5efe6] md:text-6xl">
            Less searching. More understanding.
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-[#d8c5b0]">
            Bring your documents into one intelligent workspace and discover
            what you can do with them.
          </p>

          <Link
            href="/#tools"
            className="mt-9 inline-flex rounded-xl bg-[#d8c5b0] px-8 py-4 text-sm font-semibold text-[#38271d] transition hover:bg-[#f5efe6]"
          >
            Start Exploring →
          </Link>
        </div>
      </section>
    </div>
  );
}
