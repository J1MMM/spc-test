"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [isMenuOpen]);

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/news", label: "News" },
    { href: "/about-us", label: "About Us" },
    { href: "/disclosure-portal", label: "Disclosure Portal" },
    { href: "/forms", label: "Forms" },
  ];

  return (
    <header className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-5xl px-4">
      <div className="bg-white rounded-full shadow-xl border border-gray-100 px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center justify-center"
          prefetch={false}
        >
          <Image
            src="/seal.png"
            alt="City of San Pablo Logo"
            width={48}
            height={48}
          />
          <span className="ml-2 text-2xl font-bold text-gray-900">
            City of San Pablo
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex gap-6 items-center" role="navigation">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium hover:text-primary-600 transition-colors text-gray-600"
              prefetch={false}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          className="lg:hidden"
          onClick={toggleMenu}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          <span className="sr-only">Toggle menu</span>
        </Button>
      </div>

      {/* ---------------- */}
      {/* OPTION 1: FULLSCREEN OVERLAY */}
      {/* ---------------- */}
      {/* <div
        id="mobile-menu"
        className={`lg:hidden fixed top-0 left-0 w-full h-full bg-white/95 backdrop-blur-sm transition-transform duration-300 ease-in-out ${
          isMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full relative">
          <Button
            variant="ghost"
            className="absolute top-6 right-6"
            onClick={toggleMenu}
          >
            <X className="h-6 w-6" />
            <span className="sr-only">Close menu</span>
          </Button>
          <nav className="flex flex-col gap-6 text-center" role="navigation">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-lg font-medium hover:text-primary-600 transition-colors text-gray-600"
                prefetch={false}
                onClick={toggleMenu}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div> */}

      {/* ---------------- */}
      {/* OPTION 2: DROPDOWN MENU */}
      {/* Uncomment this block if you prefer dropdown instead of fullscreen */}
      {
      <div
        id="mobile-menu"
        className={`rounded-xs lg:hidden absolute top-18 lg:top-15 right-10 lg:right-5 w-xs lg:w-xl bg-white shadow-md transition-all duration-300 ease-in-out overflow-hidden ${
          isMenuOpen ? "max-h-96" : "max-h-0"
        }`}
      >
        <nav className="flex flex-col gap-4 p-6" role="navigation">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-base font-medium text-gray-600 hover:text-primary-600 transition-colors"
              prefetch={false}
              onClick={toggleMenu}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
      }
    </header>
  );
}
