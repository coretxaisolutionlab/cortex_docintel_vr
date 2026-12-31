"use client";

import { useState } from "react";
import Toolcard from "@/components/Toolcard";
import { toolCategories as categories, tools } from "@/lib/tools";

export default function ToolsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Tools");

  const filteredTools = tools.filter((tool) => {
    const matchesCategory = category === "All Tools" || tool.category === category;
    const matchesSearch =
      tool.title.toLowerCase().includes(search.toLowerCase()) ||
      tool.description.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-[calc(100vh-77px)] bg-[#f5efe6] px-5 py-14 text-[#38271d]">
      <div className="mx-auto max-w-7xl">
        <header className="mb-10 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#a77b55]">
            DOCINTEL AI
          </p>
          <h1 className="mb-4 text-4xl font-extrabold md:text-5xl">
            Explore Our Tools
          </h1>
          <p className="text-[#806d5c]">
            Everything you need to understand and analyze your documents.
          </p>
        </header>

        <form
          className="mx-auto mb-8 flex max-w-2xl gap-3"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tools..."
            className="min-w-0 flex-1 rounded-xl border border-[#d8c5b0] bg-[#fbf8f2] px-5 py-3 outline-none focus:border-[#765139]"
          />
          <button
            type="submit"
            className="rounded-xl bg-[#60432f] px-6 py-3 font-semibold text-[#fff8ed] transition hover:bg-[#432e20]"
          >
            Search
          </button>
        </form>

        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
                category === item
                  ? "border-[#60432f] bg-[#60432f] text-[#fff8ed]"
                  : "border-[#d8c5b0] bg-[#fbf8f2] text-[#806d5c] hover:bg-[#ede1d2] hover:text-[#38271d]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-bold">Available Tools</h2>
          <span className="text-sm text-[#806d5c]">
            {filteredTools.length} {filteredTools.length === 1 ? "tool" : "tools"} found
          </span>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredTools.map((tool) => (
            <Toolcard
              key={tool.title}
              title={tool.title}
              description={tool.description}
              category={tool.category}
              icon={tool.icon}
              href={tool.href}
            />
          ))}
        </div>

        {filteredTools.length === 0 && (
          <p className="py-16 text-center text-[#806d5c]">
            No tools found. Try another search.
          </p>
        )}
      </div>
    </div>
  );
}
