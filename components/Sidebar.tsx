"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import {
  Home,
  Info,
  Building2,
  Heart,
  Mail,
  LogOut,
  Edit,
  User,
} from "lucide-react";

interface SidebarProps {
  isAdmin: boolean;
  userEmail: string | null;
}

export function Sidebar({ userEmail }: SidebarProps) {
  const pathname = usePathname();

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    window.location.href = "/";
  };

  const menuItems = [
    { label: "Home Interface", href: "/", icon: Home },
    { label: "About Us Profile", href: "/#about", icon: Info },
    { label: "Our Companies", href: "/#companies", icon: Building2 },
    { label: "Social Impact", href: "/#impact", icon: Heart },
    { label: "Inquiry & Careers", href: "/#contact", icon: Mail },
    { label: "Content Editor", href: "/protected/editor", icon: Edit },
  ];

  return (
    <aside className="w-64 bg-[#0D1B2A] border-r border-[#C9A84C]/20 text-[#F5F1EB] flex flex-col justify-between p-6 shrink-0 sticky top-0 h-screen z-40 hidden md:flex">
      <div className="flex flex-col gap-8">
        {/* Brand & Logo Header */}
        <div className="flex flex-col gap-2 pb-4 border-b border-[#F5F1EB]/10">
          <Link href="/" className="font-serif text-2xl font-bold tracking-wider text-white hover:text-[#C9A84C] transition duration-200">
            LXN <span className="text-[#C9A84C] font-sans text-lg">PORTAL</span>
          </Link>
          <span className="text-[9px] font-montserrat uppercase font-bold tracking-widest text-[#C9A84C] mt-0.5">
            Administrative Console
          </span>
        </div>

        {/* User Session Info */}
        {userEmail && (
          <div className="flex items-center gap-2 bg-[#F5F1EB]/5 border border-[#F5F1EB]/10 rounded-lg p-3">
            <div className="w-8 h-8 rounded-full bg-[#C9A84C] text-[#0D1B2A] flex items-center justify-center font-bold">
              <User className="w-4 h-4" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-[9px] uppercase font-bold text-[#C9A84C] font-montserrat">
                Session Active
              </span>
              <span className="text-[10px] text-[#F5F1EB]/75 font-sans truncate">
                {userEmail}
              </span>
            </div>
          </div>
        )}

        {/* Menu Links */}
        <nav className="flex flex-col gap-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-2.5 rounded text-xs font-montserrat uppercase tracking-wider font-semibold transition-all duration-150 ${
                  isActive
                    ? "bg-[#C9A84C] text-[#0D1B2A]"
                    : "text-[#F5F1EB]/80 hover:bg-[#F5F1EB]/10 hover:text-white"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Admin Controls & Logout */}
      <div className="flex flex-col gap-4 border-t border-[#F5F1EB]/10 pt-6">

        <button
          onClick={handleSignOut}
          className="flex items-center justify-center gap-2 w-full text-xs font-montserrat uppercase tracking-wider font-semibold border border-[#F5F1EB]/20 hover:border-[#C9A84C] hover:text-[#C9A84C] py-2.5 rounded transition duration-150"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out Session</span>
        </button>
      </div>
    </aside>
  );
}
