"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";

interface Message {
  role: "user" | "ai";
  text: string;
}

export default function ChatPage() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [documentName, setDocumentName] = useState("No document selected");

  const sendMessage = () => {
    if (!question.trim()) return;

    const userMessage = question.trim();

    setMessages((prev) => [...prev, { role: "user", text: userMessage }]);
    setQuestion("");

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          text: "Your question has been received. Connect the DOCINTEL AI backend to get answers based on your uploaded document.",
        },
      ]);
    }, 500);
  };

  return (
    <div className="flex min-h-[calc(100vh-77px)] bg-[#f5efe6] text-[#38271d]">
      <div className="hidden w-64 shrink-0 md:block">
        <Sidebar />
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-5 md:p-8">
        <div className="mb-6">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a77b55]">
            AI Workspace / Chat
          </p>
          <h1 className="mt-2 text-3xl font-extrabold text-[#38271d]">
            Chat with your PDF
          </h1>
          <p className="mt-2 text-sm text-[#806d5c]">
            Ask questions and explore information from your documents.
          </p>
        </div>

        <div className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#d8c5b0] bg-[#fbf8f2] p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#ede1d2] text-2xl">
              📄
            </div>
            <div>
              <p className="text-sm font-semibold text-[#38271d]">
                Selected Document
              </p>
              <p className="text-xs text-[#806d5c]">{documentName}</p>
            </div>
          </div>

          <label className="cursor-pointer rounded-xl border border-[#b89b7c] bg-[#efe6da] px-4 py-2 text-sm font-semibold text-[#60432f] transition hover:bg-[#e2d1be]">
            Choose PDF
            <input
              type="file"
              accept=".pdf,application/pdf"
              className="hidden"
              onChange={(e) =>
                setDocumentName(
                  e.target.files?.[0]?.name || "No document selected"
                )
              }
            />
          </label>
        </div>

        <div className="flex min-h-[450px] flex-1 flex-col rounded-2xl border border-[#d8c5b0] bg-[#fbf8f2]">
          <div className="flex items-center gap-3 border-b border-[#e5d8c7] p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#ede1d2] text-xl text-[#765139]">
              ✦
            </div>
            <div>
              <h2 className="font-semibold text-[#38271d]">
                DOCINTEL AI Assistant
              </h2>
              <p className="text-xs font-medium text-[#765139]">Frontend Demo</p>
            </div>
          </div>

          <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-5">
            {messages.length === 0 ? (
              <div className="m-auto max-w-md text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#ede1d2] text-3xl">
                  💬
                </div>
                <h3 className="mt-5 text-xl font-bold text-[#38271d]">
                  What would you like to know?
                </h3>
                <p className="mt-2 text-sm text-[#806d5c]">
                  Select a document and ask your questions here.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-2">
                  {[
                    "Summarize this document",
                    "What are the key points?",
                    "Explain this document",
                  ].map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setQuestion(item)}
                      className="rounded-full border border-[#d8c5b0] bg-[#efe6da] px-3 py-2 text-xs font-medium text-[#60432f] transition hover:border-[#a77b55] hover:bg-[#e2d1be]"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex ${
                    message.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-6 ${
                      message.role === "user"
                        ? "bg-[#60432f] text-[#fff8ed]"
                        : "border border-[#d8c5b0] bg-[#efe6da] text-[#38271d]"
                    }`}
                  >
                    {message.text}
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="border-t border-[#e5d8c7] p-4">
            <div className="flex items-center gap-3 rounded-xl border border-[#d8c5b0] bg-[#f5efe6] p-2 focus-within:border-[#765139]">
              <input
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") sendMessage();
                }}
                placeholder="Ask anything about your document..."
                className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm text-[#38271d] outline-none"
              />
              <button
                type="button"
                onClick={sendMessage}
                className="rounded-lg bg-[#60432f] px-5 py-2.5 text-sm font-semibold text-[#fff8ed] transition hover:bg-[#432e20]"
              >
                Send ↑
              </button>
            </div>
            <p className="mt-2 text-center text-xs text-[#806d5c]">
              AI responses will work after backend integration.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
