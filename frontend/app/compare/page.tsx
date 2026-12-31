"use client";

import Link from "next/link";
import { useState } from "react";
import { compareFiles } from "@/lib/api";
import Sidebar from "@/components/Sidebar";

export default function DocumentComparison() {
  const [file1, setFile1] = useState<File | null>(null);
  const [file2, setFile2] = useState<File | null>(null);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleCompare = async () => {
    if (!file1 || !file2) {
      setError("Please upload both documents.");
      return;
    }

    setLoading(true);
    setError("");
    setResult("");

    try {
      const data = await compareFiles(file1, file2);
      setResult(
        data.comparison || data.result || JSON.stringify(data, null, 2)
      );
    } catch {
      setError(
        "Server connection failed. Please ensure the backend server is running."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-77px)] bg-[#f5efe6] text-[#38271d]">
      <div className="hidden w-64 shrink-0 md:block">
        <Sidebar />
      </div>

      <div className="min-w-0 flex-1 p-6 md:p-10">
        <div className="mx-auto max-w-5xl">
          <Link
            href="/tools"
            className="text-sm font-bold text-[#765139] hover:underline"
          >
            ← Back to Tools
          </Link>

          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-[#a77b55]">
            AI Workspace / Comparison
          </p>
          <h1 className="mt-2 text-3xl font-extrabold text-[#38271d]">
            Document Comparison
          </h1>
          <p className="mt-2 text-[#806d5c]">
            Compare two documents and identify their similarities and
            differences.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {[
              { label: "Document 1", icon: "📄", file: file1, setter: setFile1, id: "compare-file-1" },
              { label: "Document 2", icon: "📑", file: file2, setter: setFile2, id: "compare-file-2" },
            ].map((slot) => (
              <div
                key={slot.id}
                className="rounded-2xl border border-[#d8c5b0] bg-[#efe6da] p-7 shadow-sm"
              >
                <div className="mb-4 text-4xl">{slot.icon}</div>
                <h2 className="text-xl font-bold text-[#38271d]">
                  {slot.label}
                </h2>

                <label
                  htmlFor={slot.id}
                  className="mt-5 flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed border-[#b99b7d] bg-[#f5efe6] px-4 py-8 text-center transition hover:bg-[#ede1d2]"
                >
                  <span className="text-sm font-semibold text-[#60432f]">
                    {slot.file ? "Change file" : "Choose PDF or DOCX"}
                  </span>
                  <input
                    id={slot.id}
                    type="file"
                    accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                    onChange={(e) => {
                      slot.setter(e.target.files?.[0] || null);
                      setResult("");
                      setError("");
                    }}
                    className="hidden"
                  />
                </label>

                {slot.file && (
                  <p className="mt-4 break-all text-sm font-medium text-[#765139]">
                    Selected: {slot.file.name}
                  </p>
                )}
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={handleCompare}
            disabled={loading || !file1 || !file2}
            className="mt-8 w-full rounded-xl bg-[#60432f] py-3.5 font-semibold text-[#fff8ed] transition hover:bg-[#432e20] disabled:opacity-50"
          >
            {loading ? "Comparing Documents..." : "Compare Documents →"}
          </button>

          {error && (
            <p className="mt-4 rounded-xl border border-[#b98a72] bg-[#ead5c6] p-4 text-sm font-semibold text-[#6b3829]">
              {error}
            </p>
          )}

          {result && (
            <div className="mt-8 rounded-2xl border border-[#d8c5b0] bg-[#fbf8f2] p-8 shadow-sm">
              <h2 className="mb-4 text-xl font-bold text-[#60432f]">
                Comparison Results
              </h2>
              <div className="whitespace-pre-wrap break-words text-sm leading-7 text-[#38271d]">
                {result}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
