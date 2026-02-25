/* ============================================
   Navbar Component
   Fixed top navigation bar with responsive mobile menu.
   Shows company logo + navigation links.
   Uses brand colors: green (#00d596) and dark teal (#004755).
   ============================================ */
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  /* Track mobile menu open/close state */
  const [isOpen, setIsOpen] = useState(false);

  /* Navigation links — easy to extend for future pages */
  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/projet", label: "Projet" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full bg-white/95 backdrop-blur-md shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* ---- Logo & Brand Name ---- */}
          <Link href="/" className="flex items-center gap-3 group">
            <Image
              src="/X001_green_tech.png"
              alt="Green Tech Logo"
              width={45}
              height={45}
              className="transition-transform group-hover:scale-105"
            />
            <span className="text-2xl font-bold text-[#004755]">
              Green <span className="text-[#00d596]">Tech</span>
            </span>
          </Link>

          {/* ---- Desktop Navigation Links ---- */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[#004755] font-medium hover:text-[#00d596] transition-colors duration-300 relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-[#00d596] after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </Link>
            ))}
            {/* CTA button in nav */}
            <Link href="/contact" className="btn-primary text-sm px-5 py-2.5">
              Get Started
            </Link>
          </div>

          {/* ---- Mobile Menu Toggle Button ---- */}
          <button
            className="md:hidden text-[#004755] focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation menu"
          >
            <svg
              className="w-7 h-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                /* X icon when menu is open */
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                /* Hamburger icon when menu is closed */
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* ---- Mobile Navigation Menu (dropdown) ---- */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-gray-100">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block py-3 px-4 text-[#004755] font-medium hover:text-[#00d596] hover:bg-gray-50 rounded-lg transition-colors duration-300"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="px-4 pt-2">
              <Link
                href="/contact"
                className="btn-primary text-sm text-center block"
                onClick={() => setIsOpen(false)}
              >
                Get Started
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
