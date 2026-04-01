"use client";

import { useState } from "react";
import Link from "next/link";

const NAV_LINKS = [
  { label: "Destinations", href: "#destinations", highlight: true },
  { label: "Newsletter", href: "#newsletter" },
  { label: "Contact", href: "#newsletter" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-stark-black border-b-[6px] border-concrete flex justify-between items-center px-6 md:px-12 py-4">
      <Link
        href="/"
        className="text-4xl font-bold tracking-tighter text-safety-orange font-headline"
      >
        CHRONOS
      </Link>

      <div className="hidden lg:flex gap-8 items-center font-bold text-xs uppercase tracking-tighter">
        {NAV_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className={
              link.highlight
                ? "bg-safety-orange text-stark-black px-3 py-1 hover:bg-stark-white transition-colors"
                : "hover:text-safety-orange transition-colors"
            }
          >
            {link.label}
          </a>
        ))}
      </div>

      {/* Mobile menu button */}
      <button
        className="lg:hidden border-[3px] border-stark-white bg-stark-white text-stark-black font-bold px-4 py-2 text-sm uppercase"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? "Close" : "Menu"}
      </button>

      <button
        className="hidden lg:block border-[3px] border-stark-white bg-stark-white text-stark-black font-bold px-6 py-2 text-sm uppercase hover:bg-safety-orange hover:border-safety-orange transition-all"
        onClick={() => window.dispatchEvent(new Event("open-chat"))}
      >
        Inquire
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-stark-black border-b-[6px] border-concrete p-6 flex flex-col gap-4 lg:hidden">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-lg font-bold uppercase tracking-tighter hover:text-safety-orange transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <button
            className="border-[3px] border-stark-white bg-stark-white text-stark-black font-bold px-6 py-2 text-sm uppercase hover:bg-safety-orange hover:border-safety-orange transition-all mt-4 w-fit"
            onClick={() => {
              setMenuOpen(false);
              window.dispatchEvent(new Event("open-chat"));
            }}
          >
            Inquire
          </button>
        </div>
      )}
    </nav>
  );
}
