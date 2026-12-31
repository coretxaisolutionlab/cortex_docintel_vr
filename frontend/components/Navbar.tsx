"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Tools", href: "/#tools" },
  { name: "Dashboard", href: "/dashboard" },
  { name: "About", href: "/about" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/#tools") return pathname === "/tools";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#d8c5b0] bg-[#f5efe6]/95 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* LOGO */}
        <Link
          href="/"
          className="flex items-center gap-3"
          onClick={() => setMenuOpen(false)}
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#60432f] text-xl font-bold text-[#fff8ed]">
            D
          </div>

          <div>
            <span className="block text-xl font-black tracking-tight text-[#38271d]">
              DOCINTEL
            </span>
            <p className="text-[10px] font-semibold tracking-[0.2em] text-[#98704f]">
              DOCUMENT INTELLIGENCE
            </p>
          </div>
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden items-center gap-2 md:flex">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                  active
                    ? "bg-[#ede1d2] text-[#38271d]"
                    : "text-[#705844] hover:bg-[#efe6da] hover:text-[#38271d]"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* DESKTOP CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/#tools"
            className="rounded-xl bg-[#60432f] px-5 py-2.5 text-sm font-semibold text-[#fff8ed] transition hover:bg-[#432e20]"
          >
            Get Started →
          </Link>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          className="rounded-lg border border-[#d8c5b0] bg-[#ede1d2] px-4 py-2 text-xl text-[#60432f] md:hidden"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="border-t border-[#d8c5b0] bg-[#f5efe6] px-6 py-5 shadow-lg md:hidden">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-lg px-4 py-3 font-semibold transition ${
                    active
                      ? "bg-[#60432f] text-[#fff8ed]"
                      : "text-[#60432f] hover:bg-[#ede1d2]"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}

            <Link
              href="/#tools"
              onClick={() => setMenuOpen(false)}
              className="mt-3 rounded-xl bg-[#60432f] py-3 text-center font-semibold text-[#fff8ed] transition hover:bg-[#432e20]"
            >
              Get Started →
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
