"use client";

import React, { useState, useEffect } from "react";
import { Calendar, Phone, X, Sparkles, MessageCircle } from "lucide-react";
import { useClient } from "@/context/ClientContext";
import { businessInfo as defaultBusinessInfo } from "@/data/siteData";

export default function StickyQuickBooking() {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const { client, openBookingModal } = useClient();
  const info = client?.businessInfo || defaultBusinessInfo;
  const whatsappDigits = info.phone.replace(/\D/g, "");

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky bar after scrolling down 300px
      if (window.scrollY > 300 && !isDismissed) {
        setIsVisible(true);
      } else if (window.scrollY <= 300) {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isDismissed]);

  if (!isVisible || isDismissed) return null;

  return (
    <aside aria-label="Quick booking shortcuts" className="fixed bottom-3 right-3 sm:bottom-4 sm:right-6 z-40 max-w-md print:hidden">
      <div className="bg-[#1E2D25]/95 backdrop-blur-md text-[#FFFDF8] rounded-full sm:rounded-2xl px-2.5 py-2 sm:p-4 shadow-2xl border border-[#3D5648] flex items-center justify-between gap-2 sm:gap-3">
        {/* Left Info (Desktop & Tablet) */}
        <div className="hidden sm:flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-[#2B4035] flex items-center justify-center text-[#B5A18D] shrink-0 border border-[#3D5648]">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-semibold text-[#FFFDF8]">
              Ready to Reserve?
            </div>
            <div className="text-[10px] text-[#A8B39F] truncate">
              {info.address.city}, {info.address.state} • Free Consult
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <a
            href={`tel:${info.phone}`}
            className="p-2 rounded-full sm:rounded-xl bg-[#2B4035] hover:bg-[#3D5648] text-[#DDE3D9] hover:text-[#FFFDF8] transition-colors"
            title="Call salon directly"
            aria-label="Call salon"
          >
            <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </a>

          <a
            href={`https://wa.me/${whatsappDigits}`}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full sm:rounded-xl bg-[#2B4035] hover:bg-[#3D5648] text-[#DDE3D9] hover:text-[#FFFDF8] transition-colors"
            title="WhatsApp concierge"
            aria-label="WhatsApp salon"
          >
            <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </a>

          <button
            type="button"
            onClick={() => openBookingModal()}
            className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full sm:rounded-xl bg-[#FFFDF8] hover:bg-[#F8F6F1] text-[#1E2D25] text-[11px] sm:text-xs font-bold shadow flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
            title="Open demo booking request"
          >
            <Calendar className="w-3.5 h-3.5 text-[#2B4035]" />
            <span>Book</span>
          </button>

          <button
            onClick={() => setIsDismissed(true)}
            className="text-[#A8B39F] hover:text-[#FFFDF8] p-1 transition-colors cursor-pointer"
            aria-label="Close booking shortcut"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
}
