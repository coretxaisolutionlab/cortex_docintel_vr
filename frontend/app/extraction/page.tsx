"use client";

import Link from "next/link";
import { useState } from "react";
import { extractFromFile } from "@/lib/api";
import Sidebar from "@/components/Sidebar";

export default function DataExtraction() {
  const [file, setFile] = useState<File | null>(null);
  const [data, setData] = useState<unknown>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleExtract = async () => {
    if (!file) {
      setError("Please upload a PDF or DOCX file.");
      return;
    }

    setLoading(true);
    setError("");
    setData(null);

    try {
      const result = await extractFromFile(file);
      setData(result.extracted_data || result.data || result);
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
        <div className="mx-auto max-w-4xl">
          <Link
            href="/tools"
            className="text-sm font-bold text-[#765139] hover:underline"
          >
            ← Back to Tools
          </Link>

          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-[#a77b55]">
            AI Workspace / Extraction
          </p>
          <h1 className="mt-2 text-3xl font-extrabold text-[#38271d]">
            Data Extraction
          </h1>
          <p className="mt-2 text-[#806d5c]">
            Extract important information, names, dates and key details from
            your documents.
          </p>

          <div className="mt-8 rounded-2xl border border-[#d8c5b0] bg-[#efe6da] p-8 shadow-sm">
            <label
              htmlFor="extraction-file"
              className="flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed border-[#b99b7d] bg-[#f5efe6] p-10 text-center transition hover:bg-[#ede1d2]"
            >
              <div className="mb-4 text-5xl">📊</div>
              <h2 className="text-xl font-bold text-[#38271d]">
                Upload Your Document
              </h2>
              <p className="mt-2 text-sm text-[#806d5c]">
                Select a PDF or DOCX file for data extraction.
              </p>
              <input
                id="extraction-file"
                type="file"
                accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                onChange={(e) => {
                  setFile(e.target.files?.[0] || null);
                  setData(null);
                  setError("");
                }}
                className="hidden"
              />
            </label>

            {file && (
              <p className="mt-4 break-all text-center text-sm font-semibold text-[#765139]">
                Selected: {file.name}
              </p>
            )}

            <button
              type="button"
              onClick={handleExtract}
              disabled={loading || !file}
              className="mt-6 w-full rounded-xl bg-[#60432f] py-3.5 font-semibold text-[#fff8ed] transition hover:bg-[#432e20] disabled:opacity-50"
            >
              {loading ? "Extracting Data..." : "Extract Information →"}
            </button>

            {error && (
              <p className="mt-4 rounded-xl border border-[#b98a72] bg-[#ead5c6] p-4 text-sm font-semibold text-[#6b3829]">
                {error}
              </p>
            )}

            {data !== null && (
              <div className="mt-8 rounded-xl border border-[#d8c5b0] bg-[#fbf8f2] p-6">
                <h2 className="mb-4 text-xl font-bold text-[#60432f]">
                  Extracted Information
                </h2>
                <pre className="whitespace-pre-wrap break-words text-sm leading-6 text-[#38271d]">
                  {typeof data === "string"
                    ? data
                    : JSON.stringify(data, null, 2)}
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
