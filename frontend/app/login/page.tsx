"use client";

import Link from "next/link";
import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [notice, setNotice] = useState("");

  function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setNotice("Login UI is ready. Backend authentication is not connected yet.");
  }

  return (
    <div className="flex min-h-[calc(100vh-77px)] items-center justify-center bg-[#f5efe6] px-5 py-12 text-[#38271d]">
      <div className="w-full max-w-md rounded-2xl border border-[#d8c5b0] bg-[#fbf8f2] p-8 shadow-sm">
        <Link href="/" className="text-xl font-black tracking-tight text-[#38271d]">
          DOCINTEL <span className="text-[#a77b55]">AI</span>
        </Link>

        <h1 className="mt-8 text-3xl font-extrabold text-[#38271d]">
          Welcome back
        </h1>
        <p className="mt-2 text-sm text-[#806d5c]">
          Sign in to continue to your workspace.
        </p>

        <form onSubmit={handleLogin} className="mt-8 space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#38271d]">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-[#d8c5b0] bg-[#f5efe6] px-4 py-3 text-sm outline-none focus:border-[#765139]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#38271d]">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full rounded-xl border border-[#d8c5b0] bg-[#f5efe6] px-4 py-3 text-sm outline-none focus:border-[#765139]"
            />
          </div>

          {notice && (
            <p className="rounded-xl border border-[#d8c5b0] bg-[#ede1d2] p-3 text-xs font-medium text-[#60432f]">
              {notice}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-xl bg-[#60432f] py-3 font-semibold text-[#fff8ed] transition hover:bg-[#432e20]"
          >
            Sign In
          </button>
        </form>

        <p className="mt-7 text-center text-sm text-[#806d5c]">
          Don&apos;t have an account?{" "}
          <Link href="/signup" className="font-semibold text-[#765139] hover:underline">
            Create Account
          </Link>
        </p>

        <Link
          href="/"
          className="mt-6 block text-center text-sm text-[#806d5c] hover:text-[#60432f]"
        >
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}
