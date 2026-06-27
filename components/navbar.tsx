"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useSiteContent } from "./site-content-provider";
import { Menu, X, Edit, LogOut, ShieldAlert } from "lucide-react";

interface NavbarProps {
  userEmail: string | null;
  isAdmin: boolean;
}

export function Navbar({ userEmail, isAdmin }: NavbarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { isEditMode, setIsEditMode } = useSiteContent();

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.refresh();
  };

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Our Companies", href: "/companies" },
    { label: "Impact", href: "/impact" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-[#0D1B2A] shadow-lg border-b border-[#C9A84C]/20 py-3"
          : "bg-[#0D1B2A]/90 backdrop-blur-md border-b border-transparent py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <span className="font-serif text-2xl font-bold tracking-wider text-[#F5F1EB] group-hover:text-[#C9A84C] transition duration-200">
            LXN <span className="text-[#C9A84C] font-sans text-lg">PORTAL</span>
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`font-sans text-sm font-medium tracking-wide uppercase transition-colors duration-200 ${
                  isActive
                    ? "text-[#C9A84C]"
                    : "text-[#F5F1EB]/85 hover:text-[#C9A84C]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions & Auth Status */}
        <div className="hidden md:flex items-center gap-6">
          {/* Admin Live Editor Controls */}
          {isAdmin && (
            <div className="flex items-center gap-2 bg-[#F5F1EB]/10 border border-[#C9A84C]/30 rounded-full px-3 py-1">
              <ShieldAlert className="w-4 h-4 text-[#C9A84C] animate-pulse" />
              <span className="text-xs text-[#F5F1EB]/80 font-medium font-sans">
                Admin Panel:
              </span>
              <button
                onClick={() => setIsEditMode(!isEditMode)}
                className={`flex items-center gap-1.5 text-xs font-semibold px-2 py-0.5 rounded-full transition-all duration-200 ${
                  isEditMode
                    ? "bg-[#C9A84C] text-[#0D1B2A]"
                    : "bg-[#0D1B2A] text-[#C9A84C] hover:bg-[#F5F1EB]/20"
                }`}
              >
                <Edit className="w-3.5 h-3.5" />
                {isEditMode ? "Edit Mode: ON" : "Live Edit"}
              </button>
            </div>
          )}

          {/* User auth state */}
          {userEmail ? (
            <div className="flex items-center gap-4">
              <span className="text-xs font-sans text-[#F5F1EB]/75">
                {userEmail}
              </span>
              <button
                onClick={handleSignOut}
                className="flex items-center gap-1.5 text-xs font-sans font-medium uppercase tracking-wider text-[#F5F1EB]/80 hover:text-[#C9A84C] border border-[#F5F1EB]/20 hover:border-[#C9A84C]/50 px-3 py-1.5 rounded transition duration-200"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign Out
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                href="/auth/login"
                className="text-xs font-sans font-medium uppercase tracking-wider text-[#F5F1EB]/80 hover:text-[#C9A84C] px-2 py-1.5 transition duration-200"
              >
                Sign In
              </Link>
              <Link
                href="/auth/sign-up"
                className="text-xs font-sans font-medium uppercase tracking-wider bg-[#C9A84C] text-[#0D1B2A] hover:bg-white hover:text-[#0D1B2A] px-4 py-1.5 rounded transition duration-200"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-4 md:hidden">
          {isAdmin && (
            <button
              onClick={() => setIsEditMode(!isEditMode)}
              className={`p-1.5 rounded-full border transition duration-200 ${
                isEditMode
                  ? "bg-[#C9A84C] border-[#C9A84C] text-[#0D1B2A]"
                  : "bg-transparent border-[#C9A84C]/40 text-[#C9A84C]"
              }`}
              title="Toggle Live Editor"
            >
              <Edit className="w-4 h-4" />
            </button>
          )}

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-[#F5F1EB] hover:text-[#C9A84C] transition duration-200"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      {mobileMenuOpen && (
        <div className="md:hidden w-full bg-[#0D1B2A] border-t border-[#C9A84C]/10 px-6 py-4 flex flex-col gap-4 animate-in slide-in-from-top duration-200">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium tracking-wide uppercase text-[#F5F1EB]/85 hover:text-[#C9A84C]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <hr className="border-[#C9A84C]/10" />

          {/* User Account Controls in Mobile */}
          {userEmail ? (
            <div className="flex flex-col gap-3">
              <span className="text-xs font-sans text-[#F5F1EB]/60">
                User: {userEmail}
              </span>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleSignOut();
                }}
                className="flex items-center justify-center gap-1.5 w-full text-xs font-sans font-medium uppercase tracking-wider text-center text-[#F5F1EB] border border-[#F5F1EB]/20 py-2 rounded"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign Out
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              <Link
                href="/auth/login"
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs font-sans font-medium uppercase tracking-wider text-center text-[#F5F1EB] border border-[#F5F1EB]/20 py-2 rounded transition duration-200"
              >
                Sign In
              </Link>
              <Link
                href="/auth/sign-up"
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs font-sans font-medium uppercase tracking-wider text-center bg-[#C9A84C] text-[#0D1B2A] py-2 rounded font-semibold transition duration-200"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
