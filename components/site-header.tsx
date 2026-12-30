"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/services", label: "Services" },
    { href: "/blog", label: "Blog" },
  ];

  return (
    <div className="w-full fixed top-0 left-0 z-50">
      {/* Centered pill-shaped nav bar */}
      <div className="flex justify-center px-4">
        <nav className="bg-[#335f92] text-white rounded-b-3xl shadow-lg w-full max-w-3xl">
          {/* Desktop layout */}
          <div className="hidden md:flex items-center justify-between px-6 py-2">
            {/* Logo */}
            <Link href="/" className="flex-shrink-0 flex items-center gap-2">
              <Image
                src="/images/logo.svg"
                alt="SkillKwiz Logo"
                width={180}
                height={50}
                className="h-12 w-auto object-contain"
                priority
              />
            </Link>

            {/* Nav links */}
            <div className="flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative group py-2 px-3 text-sm transition-all rounded-md hover:bg-white/10 ${
                    pathname === link.href
                      ? "text-yellow-400 font-semibold"
                      : "text-white"
                  }`}
                >
                  {link.label}
                  <span className="absolute left-0 bottom-0 w-full h-0.5 bg-gradient-to-r from-blue-400 to-yellow-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100 rounded-full" />
                </Link>
              ))}
            </div>

            {/* Sign Up button */}
            <Link
              href="/services"
              className="bg-[#f73c5c] text-white text-sm px-4 py-2 rounded-full font-medium hover:bg-[#d4304f] transition-colors flex-shrink-0"
            >
              Sign Up
            </Link>
          </div>

          {/* Mobile layout */}
          <div className="md:hidden flex items-center justify-between px-4 py-2">
            {/* Logo */}
            <Link href="/" className="flex items-center">
              <Image
                src="/images/logo.svg"
                alt="SkillKwiz Logo"
                width={140}
                height={40}
                className="h-10 w-auto object-contain"
                priority
              />
            </Link>

            <div className="flex items-center gap-2">
              {/* Mobile Sign Up */}
              <Link
                href="/services"
                className="bg-[#f73c5c] text-white text-xs px-3 py-1.5 rounded-full font-medium hover:bg-[#d4304f] transition-colors"
              >
                Sign Up
              </Link>
              {/* Hamburger */}
              <button
                className="text-white focus:outline-none"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Toggle menu"
              >
                {isMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile dropdown */}
          {isMenuOpen && (
            <div className="md:hidden flex flex-col items-center pb-4 bg-[#335f92] rounded-b-3xl border-t border-white/20">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`w-full text-center py-3 text-base transition-colors hover:bg-white/10 ${
                    pathname === link.href
                      ? "text-yellow-400 font-semibold"
                      : "text-white"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          )}
        </nav>
      </div>
    </div>
  );
}
