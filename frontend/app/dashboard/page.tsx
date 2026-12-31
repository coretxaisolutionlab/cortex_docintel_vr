import Link from "next/link";
import Sidebar from "@/components/Sidebar";

const stats = [
  { label: "Total Documents", value: "0", icon: "▤" },
  { label: "AI Summaries", value: "0", icon: "✎" },
  { label: "Questions Asked", value: "0", icon: "☷" },
  { label: "Data Extracted", value: "0", icon: "▥" },
];

const workspaceTools = [
  {
    title: "PDF Summarizer",
    description: "Generate clear summaries from your documents.",
    icon: "▤",
    href: "/summarizer",
  },
  {
    title: "Chat with PDF",
    description: "Ask questions about your uploaded documents.",
    icon: "☷",
    href: "/chat",
  },
  {
    title: "Data Extraction",
    description: "Extract important information from documents.",
    icon: "⌕",
    href: "/extraction",
  },
  {
    title: "Document Comparison",
    description: "Compare two documents and find differences.",
    icon: "⇄",
    href: "/compare",
  },
];

export default function DashboardPage() {
  return (
    <div className="flex min-h-[calc(100vh-77px)] bg-[#f5efe6] text-[#38271d]">
      {/* SIDEBAR */}
      <div className="hidden w-[260px] shrink-0 lg:block">
        <Sidebar />
      </div>

      {/* MAIN CONTENT */}
      <section className="min-w-0 flex-1 px-5 py-10 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          {/* PAGE HEADER */}
          <div className="flex flex-wrap items-center justify-between gap-5">
            <div>
              <p className="text-sm font-medium text-[#a77b55]">
                Workspace / Dashboard
              </p>
              <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                Welcome to DOCINTEL AI
              </h1>
              <p className="mt-3 text-[#806d5c]">
                Manage your documents and AI tools from one place.
              </p>
            </div>

            <Link
              href="/upload"
              className="rounded-xl bg-[#60432f] px-6 py-3.5 text-sm font-bold text-[#fff8ed] shadow-sm transition hover:bg-[#432e20]"
            >
              + Upload Document
            </Link>
          </div>

          {/* STAT CARDS */}
          <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-[#d8c5b0] bg-[#efe6da] p-6"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-[#806d5c]">
                    {stat.label}
                  </p>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#60432f] text-xl text-[#fff8ed]">
                    {stat.icon}
                  </span>
                </div>
                <p className="mt-5 text-4xl font-extrabold text-[#38271d]">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>

          {/* TOOLS HEADER */}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-extrabold">AI Workspace</h2>
              <p className="mt-2 text-sm text-[#806d5c]">
                Choose a tool to get started.
              </p>
            </div>

            <Link
              href="/tools"
              className="text-sm font-bold text-[#765139] hover:underline"
            >
              View All Tools →
            </Link>
          </div>

          {/* TOOL CARDS */}
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {workspaceTools.map((tool) => (
              <Link
                key={tool.title}
                href={tool.href}
                className="group flex items-center gap-5 rounded-2xl border border-[#d8c5b0] bg-[#efe6da] p-6 transition hover:-translate-y-1 hover:border-[#a77b55] hover:shadow-md"
              >
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#60432f] text-2xl text-[#fff8ed]">
                  {tool.icon}
                </span>

                <div className="min-w-0 flex-1">
                  <h3 className="font-bold text-[#38271d]">{tool.title}</h3>
                  <p className="mt-2 text-sm leading-5 text-[#806d5c]">
                    {tool.description}
                  </p>
                </div>

                <span className="text-xl font-bold text-[#765139] transition group-hover:translate-x-1">
                  →
                </span>
              </Link>
            ))}
          </div>

          {/* GET STARTED */}
          <div className="mt-10 rounded-3xl bg-[#38271d] px-7 py-10 text-[#f5efe6] sm:px-10">
            <h2 className="text-2xl font-extrabold">
              Get Started with DOCINTEL AI
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[#e5d5c4]">
              Upload your first document and explore intelligent document
              summarization, extraction and analysis.
            </p>
            <Link
              href="/upload"
              className="mt-6 inline-flex rounded-xl bg-[#d8b99b] px-6 py-3 font-bold text-[#38271d] transition hover:bg-[#e8ceb5]"
            >
              Upload Your First Document →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
