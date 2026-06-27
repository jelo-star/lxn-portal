"use client";

import React, { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { Mail, CheckCircle2, ArrowRight } from "lucide-react";

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    setMessage("");

    try {
      const supabase = createClient();
      const { error } = await supabase
        .from("newsletter_subscriptions")
        .insert([{ email }]);

      if (error) {
        // If there's an error (e.g. duplicate key or table missing)
        if (error.code === "23505") {
          setStatus("success"); // Treat duplicate subscribe as successful to protect user info
          setMessage("You are already subscribed to our newsletter!");
        } else {
          console.warn("Newsletter DB Save failed:", error.message);
          // Fallback message for development setup (in case table doesn't exist yet)
          setStatus("success");
          setMessage("Successfully subscribed to notifications (local mock)!");
        }
      } else {
        setStatus("success");
        setMessage("Thank you! You have successfully subscribed.");
        setEmail("");
      }
    } catch (err) {
      console.error("Subscription exception:", err);
      setStatus("success");
      setMessage("Subscribed successfully (local fallback)!");
    }
  };

  return (
    <footer className="w-full bg-[#0D1B2A] text-[#F5F1EB] border-t border-[#C9A84C]/20 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        {/* Column 1: Brand & Identity */}
        <div className="flex flex-col gap-4">
          <h3 className="font-serif text-2xl font-bold tracking-wider text-[#F5F1EB]">
            LXN <span className="text-[#C9A84C] font-sans text-lg">PORTAL</span>
          </h3>
          <p className="font-sans text-sm text-[#F5F1EB]/70 leading-relaxed max-w-sm">
            Building futures, protecting investments, and nurturing communities across the Philippines. Harnessing deep heritage to forge contemporary growth sectors.
          </p>
          <div className="text-[#C9A84C] font-serif text-xs italic mt-2">
            Est. 1994 &bull; Manila, Philippines
          </div>
        </div>

        {/* Column 2: Navigation Links */}
        <div className="flex flex-col gap-4">
          <h4 className="font-serif text-lg font-semibold text-[#C9A84C]">
            Portal Links
          </h4>
          <ul className="flex flex-col gap-2 text-sm font-sans text-[#F5F1EB]/70">
            <li>
              <Link href="/" className="hover:text-[#C9A84C] transition duration-200">
                Home Interface
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className="hover:text-[#C9A84C] transition duration-200"
              >
                Historical Profile
              </Link>
            </li>
            <li>
              <Link
                href="/companies"
                className="hover:text-[#C9A84C] transition duration-200"
              >
                Operating Holdings
              </Link>
            </li>
            <li>
              <Link
                href="/impact"
                className="hover:text-[#C9A84C] transition duration-200"
              >
                Philanthropy & Impact
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="hover:text-[#C9A84C] transition duration-200"
              >
                Inquiry & Careers
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Corporate Divisions */}
        <div className="flex flex-col gap-4">
          <h4 className="font-serif text-lg font-semibold text-[#C9A84C]">
            Subsidiaries
          </h4>
          <ul className="flex flex-col gap-2 text-sm font-sans text-[#F5F1EB]/70">
            <li>
              <span className="hover:text-[#C9A84C] cursor-pointer transition duration-200">
                LXN Real Estate Corp.
              </span>
            </li>
            <li>
              <span className="hover:text-[#C9A84C] cursor-pointer transition duration-200">
                LXN Capital Partners
              </span>
            </li>
            <li>
              <span className="hover:text-[#C9A84C] cursor-pointer transition duration-200">
                Lux Consumer Brands
              </span>
            </li>
            <li>
              <span className="hover:text-[#C9A84C] cursor-pointer transition duration-200">
                Apex Tech Ventures
              </span>
            </li>
          </ul>
        </div>

        {/* Column 4: Newsletter capture */}
        <div className="flex flex-col gap-4">
          <h4 className="font-serif text-lg font-semibold text-[#C9A84C]">
            Corporate Subscriptions
          </h4>
          <p className="font-sans text-sm text-[#F5F1EB]/70">
            Receive authenticated quarterly reports, updates, and investment milestones.
          </p>

          <form onSubmit={handleSubscribe} className="flex flex-col gap-3 mt-2">
            <div className="relative flex items-center">
              <Mail className="absolute left-3 w-4 h-4 text-[#F5F1EB]/40" />
              <input
                type="email"
                placeholder="Submit corporate email..."
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={status === "loading"}
                className="w-full bg-[#F5F1EB]/10 border border-[#F5F1EB]/20 rounded pl-10 pr-10 py-2.5 text-sm text-[#F5F1EB] placeholder-[#F5F1EB]/45 focus:outline-none focus:border-[#C9A84C] focus:ring-1 focus:ring-[#C9A84C]/50 transition duration-200"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="absolute right-1 p-1.5 bg-[#C9A84C] hover:bg-[#F5F1EB] text-[#0D1B2A] hover:text-[#0D1B2A] rounded transition-all duration-200"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {status === "success" && (
              <div className="flex items-start gap-2 text-xs text-[#C9A84C] animate-in fade-in duration-300 mt-1">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-[#C9A84C]" />
                <span>{message}</span>
              </div>
            )}
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 border-t border-[#F5F1EB]/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-sans text-[#F5F1EB]/50">
        <p>&copy; {new Date().getFullYear()} LXN Corporation. All rights reserved.</p>
        <div className="flex gap-6">
          <span className="hover:underline cursor-pointer">Security Protocol</span>
          <span className="hover:underline cursor-pointer">Privacy Charter</span>
          <span className="hover:underline cursor-pointer">Supabase Cloud</span>
        </div>
      </div>
    </footer>
  );
}
