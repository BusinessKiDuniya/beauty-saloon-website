"use client";

import React from "react";
import { Calendar } from "lucide-react";
import { useClient, BookingPrefill } from "@/context/ClientContext";

interface BookButtonProps {
  className?: string;
  variant?: "primary" | "light" | "outline" | "sm" | "link" | "white" | "navbar";
  children?: React.ReactNode;
  showIcon?: boolean;
  onClick?: () => void;
  title?: string;
  prefill?: BookingPrefill;
}

export default function BookButton({
  className = "",
  variant = "primary",
  children,
  showIcon = true,
  onClick,
  title = "Open demo appointment request",
  prefill
}: BookButtonProps) {
  const { client, openBookingModal } = useClient();
  const info = client.businessInfo;

  const variantStyles = {
    primary:
      "px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-[#2B4035] hover:bg-[#1E2D25] text-[#FFFDF8] font-semibold text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-md whitespace-nowrap transition-all cursor-pointer",
    navbar:
      "h-10 px-5 rounded-full bg-[#2B4035] hover:bg-[#1E2D25] text-[#FFFDF8] font-semibold text-xs whitespace-nowrap inline-flex items-center justify-center gap-2 shadow-sm shrink-0 transition-all cursor-pointer",
    light:
      "px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-[#EDE7DD] hover:bg-[#DACFC2] text-[#292A27] font-semibold text-sm sm:text-base flex items-center justify-center gap-2 border border-[#DACFC2]/60 whitespace-nowrap transition-all cursor-pointer",
    white:
      "px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-[#FFFDF8] hover:bg-[#F8F6F1] text-[#1E2D25] font-semibold text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg whitespace-nowrap transition-all cursor-pointer",
    outline:
      "px-5 py-2.5 rounded-full border border-[#2B4035] text-[#2B4035] hover:bg-[#2B4035] hover:text-[#FFFDF8] font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 whitespace-nowrap transition-all cursor-pointer",
    sm: "px-3.5 py-1.5 rounded-full bg-[#2B4035] hover:bg-[#1E2D25] text-[#FFFDF8] text-xs font-semibold flex items-center justify-center gap-1.5 shadow-xs whitespace-nowrap shrink-0 transition-all cursor-pointer",
    link: "text-xs font-semibold text-[#292A27] hover:text-[#2B4035] hover:underline inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
  };

  const chosenStyle = variantStyles[variant] || variantStyles.primary;

  if (!info.isBookingDisabled && info.bookingUrl && info.bookingUrl !== "#") {
    return (
      <a
        href={info.bookingUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        className={`${chosenStyle} ${className}`}
      >
        {showIcon && (
          <Calendar className={`${variant === "sm" ? "w-3.5 h-3.5" : "w-4 h-4"} text-[#B5A18D]`} />
        )}
        <span>{children || "Book an Appointment"}</span>
      </a>
    );
  }

  return (
    <button
      type="button"
      title={title}
      onClick={() => {
        if (onClick) onClick();
        openBookingModal(prefill);
      }}
      className={`${chosenStyle} ${className}`}
    >
      {showIcon && (
        <Calendar className={`${variant === "sm" ? "w-3.5 h-3.5" : "w-4 h-4"} text-[#B5A18D]`} />
      )}
      <span>{children || "Book an Appointment"}</span>
    </button>
  );
}
