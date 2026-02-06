"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChartNoAxesGanttIcon, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Work", href: "/projects" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className="border-b-4 border-black p-6 sticky top-0 bg-white z-999 flex justify-between items-center">
      {/* LOGO */}
      <Link href="/">
        <h1 className="text-2xl font-black tracking-tighter uppercase italic cursor-pointer">
          NAME.STUDIO
        </h1>
      </Link>

      {/* DESKTOP MENU */}
      <div className="hidden md:flex space-x-8 font-bold uppercase text-sm tracking-widest">
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="hover:line-through decoration-4"
          >
            {link.name}
          </a>
        ))}
      </div>

      {/* MOBILE HAMBURGER BUTTON */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        // Menghapus bg-active, memperlebar ukuran container tombol (w-12 h-12)
        className="md:hidden relative w-12 h-12 flex items-center justify-center z-1001 bg-transparent transition-colors focus:outline-none"
      >
        {/* IKON HAMBURGER */}
        <div
          className={`absolute transition-all duration-300 transform ${
            isOpen
              ? "opacity-0 rotate-90 scale-50"
              : "opacity-100 rotate-0 scale-100"
          }`}
        >
          {/* Menggunakan size={40} atau sesuai kebutuhan agar terlihat "Gede" */}
          <ChartNoAxesGanttIcon size={40} strokeWidth={2.5} />
        </div>

        {/* IKON SILANG (X) */}
        <div
          className={`absolute transition-all duration-300 transform ${
            isOpen
              ? "opacity-100 rotate-0 scale-100"
              : "opacity-0 -rotate-90 scale-50"
          }`}
        >
          <X size={40} strokeWidth={2.5} />
        </div>
      </button>

      {/* MOBILE MENU OVERLAY */}
      <div
        className={`fixed inset-0 bg-white z-1000 flex flex-col items-center justify-center transition-all duration-500 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col space-y-10 text-center">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-5xl font-black uppercase tracking-tighter hover:italic"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Decorative Element in Mobile Menu */}
        <div className="absolute bottom-10 font-mono text-xs font-bold uppercase">
          © 2026 Edition // Portfolio
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
