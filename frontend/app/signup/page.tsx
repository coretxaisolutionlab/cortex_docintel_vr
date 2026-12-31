"use client";

import Link from "next/link";
import { useState } from "react";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  function handleSignup(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setNotice("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setNotice("Signup UI is ready. Backend authentication is not connected yet.");
  }

  return (
    <div className="flex min-h-[calc(100vh-77px)] items-center justify-center bg-[#f5efe6] px-5 py-12 text-[#38271d]">
      <div className="w-full max-w-md rounded-2xl border border-[#d8c5b0] bg-[#fbf8f2] p-8 shadow-sm">
        <Link href="/" className="text-xl font-black tracking-tight text-[#38271d]">
          DOCINTEL <span className="text-[#a77b55]">AI</span>
        </Link>

        <h1 className="mt-8 text-3xl font-extrabold text-[#38271d]">
          Create your account
        </h1>

        <p className="mt-2 text-sm text-[#806d5c]">
          Join DOCINTEL AI and manage your documents smarter.
        </p>

        <form onSubmit={handleSignup} className="mt-7 space-y-4">
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#38271d]">
              Full Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              className="w-full rounded-xl border border-[#d8c5b0] bg-[#f5efe6] px-4 py-3 text-sm outline-none focus:border-[#765139]"
            />
          </div>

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
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 6 characters"
              className="w-full rounded-xl border border-[#d8c5b0] bg-[#f5efe6] px-4 py-3 text-sm outline-none focus:border-[#765139]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#38271d]">
              Confirm Password
            </label>
            <input
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm your password"
              className="w-full rounded-xl border border-[#d8c5b0] bg-[#f5efe6] px-4 py-3 text-sm outline-none focus:border-[#765139]"
            />
          </div>

          {error && (
            <p className="rounded-xl border border-[#b98a72] bg-[#ead5c6] p-3 text-xs font-semibold text-[#6b3829]">
              {error}
            </p>
          )}

          {notice && (
            <p className="rounded-xl border border-[#d8c5b0] bg-[#ede1d2] p-3 text-xs font-medium text-[#60432f]">
              {notice}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-xl bg-[#60432f] py-3 font-semibold text-[#fff8ed] transition hover:bg-[#432e20]"
          >
            Create Account
          </button>
        </form>

        <Link
          href="/#tools"
          className="mt-6 block text-center text-sm text-[#806d5c] hover:text-[#60432f]"
        >
          ← Back to Tools
        </Link>
      </div>
    </div>
  );
}
