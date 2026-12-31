import Link from "next/link";

const footerLinks = [
  { name: "Home", href: "/" },
  { name: "Tools", href: "/#tools" },
  { name: "Dashboard", href: "/dashboard" },
  { name: "About", href: "/about" },
];

export default function Footer() {
  return (
    <footer className="bg-[#302219] px-6 py-14 text-[#f5efe6]">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="font-serif text-2xl font-semibold tracking-tight text-[#f5efe6]"
            >
              DocIntel
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-6 text-[#d8c5b0]">
              Chat, summarise, extract and compare your documents.
            </p>
            <p className="mt-3 text-xs font-medium tracking-wide text-[#c9a987]">
              A product of Cortex Intelligence &amp; Technologies
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#c9a987]">
              Navigation
            </h2>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-[#e5d5c4]">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="transition hover:text-[#fff8ed] hover:underline"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#c9a987]">
              Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[#e5d5c4]">
              <li>
                <a
                  href="https://www.cortexiat.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-[#fff8ed] hover:underline"
                >
                  https://www.cortexiat.in
                </a>
              </li>
              <li>
                <a
                  href="mailto:cortex.iat@gmail.com"
                  className="transition hover:text-[#fff8ed] hover:underline"
                >
                  cortex.iat@gmail.com
                </a>
              </li>
              <li className="text-[#d8c5b0]">Ahmedabad, Gujarat, India</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-[#f5efe6]/10 pt-6 text-center text-xs text-[#c8b6a3] sm:text-left">
          © 2027 Cortex Intelligence &amp; Technologies. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
