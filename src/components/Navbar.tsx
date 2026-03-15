"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const NAV_LINKS = [
  { href: "#hero", label: "Trang chủ" },
  { href: "#products", label: "Sản phẩm" },
  { href: "#story", label: "Câu chuyện" },
  { href: "#awards", label: "Giải thưởng" },
  { href: "#contact", label: "Liên hệ" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "glass-strong py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="#hero" className="flex items-center gap-3 group cursor-pointer">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold to-champagne flex items-center justify-center">
            <span className="text-dark-900 font-bold text-lg font-(family-name:--font-playfair)">N</span>
          </div>
          <div>
            <h1 className="text-cream text-sm font-semibold tracking-wider uppercase">
              Ngọc Yến
            </h1>
            <p className="text-gold text-[10px] tracking-[0.2em] uppercase">
              Vua Muối Sấy
            </p>
          </div>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-warm-gray text-sm hover:text-gold transition-colors duration-300 tracking-wide cursor-pointer"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="tel:0855335155"
              className="btn-gold text-sm !py-2.5 !px-6 inline-block"
            >
              Đặt hàng ngay
            </a>
          </li>
        </ul>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 cursor-pointer"
          aria-label="Menu"
        >
          <span
            className={`block w-6 h-0.5 bg-cream transition-all duration-300 ${
              mobileOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-cream transition-all duration-300 ${
              mobileOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-cream transition-all duration-300 ${
              mobileOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden glass-strong absolute top-full left-0 right-0 overflow-hidden transition-all duration-500 ${
          mobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="p-6 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-cream text-lg hover:text-gold transition-colors block cursor-pointer"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a
              href="tel:0855335155"
              className="btn-gold text-center block"
            >
              Đặt hàng ngay
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
