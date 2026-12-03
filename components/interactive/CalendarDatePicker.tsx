"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CalendarDatePickerProps {
  selectedDate: Date;
  onSelectDate: (date: Date) => void;
  closedDays?: string[];
  onClose?: () => void;
}

const WEEKDAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday"
];

const SHORT_HEADERS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

export default function CalendarDatePicker({
  selectedDate,
  onSelectDate,
  closedDays = [],
  onClose
}: CalendarDatePickerProps) {
  const [viewYear, setViewYear] = useState(selectedDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(selectedDate.getMonth());

  const today = new Date();
  const todayMidnight = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );

  const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const monthLabel = new Date(viewYear, viewMonth, 1).toLocaleDateString(
    "en-IN",
    { month: "long", year: "numeric" }
  );

  const canGoPrev =
    viewYear > today.getFullYear() ||
    (viewYear === today.getFullYear() && viewMonth > today.getMonth());

  const handlePrevMonth = () => {
    if (!canGoPrev) return;
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const cells: (number | null)[] = [];
  for (let i = 0; i < firstDayOfMonth; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  return (
    <div className="bg-[#F8F6F1] border border-[#DACFC2] rounded-2xl p-4 space-y-3 shadow-inner">
      {/* Month Navigation */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={handlePrevMonth}
          disabled={!canGoPrev}
          aria-label="Previous month"
          className="p-1.5 rounded-lg bg-[#FFFDF8] border border-[#EDE7DD] text-[#292A27] hover:bg-[#EDE7DD] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <span className="font-serif text-base sm:text-lg font-semibold text-[#2B4035]">
          {monthLabel}
        </span>

        <button
          type="button"
          onClick={handleNextMonth}
          aria-label="Next month"
          className="p-1.5 rounded-lg bg-[#FFFDF8] border border-[#EDE7DD] text-[#292A27] hover:bg-[#EDE7DD] cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Weekday Headers */}
      <div className="grid grid-cols-7 gap-1 text-center text-[10px] uppercase tracking-wider font-bold text-[#5C5E58]">
        {SHORT_HEADERS.map((h) => (
          <div key={h} className="py-1">
            {h}
          </div>
        ))}
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-7 gap-1">
        {cells.map((dayNum, idx) => {
          if (dayNum === null) {
            return <div key={`empty-${idx}`} />;
          }

          const cellDate = new Date(viewYear, viewMonth, dayNum);
          const dayName = WEEKDAY_NAMES[cellDate.getDay()];
          const isPast = cellDate < todayMidnight;
          const isClosed = closedDays.includes(dayName);
          const isDisabled = isPast || isClosed;

          const isSelected =
            selectedDate.getFullYear() === viewYear &&
            selectedDate.getMonth() === viewMonth &&
            selectedDate.getDate() === dayNum;

          const isToday =
            todayMidnight.getFullYear() === viewYear &&
            todayMidnight.getMonth() === viewMonth &&
            todayMidnight.getDate() === dayNum;

          return (
            <button
              key={dayNum}
              type="button"
              disabled={isDisabled}
              onClick={() => {
                onSelectDate(cellDate);
                if (onClose) onClose();
              }}
              title={
                isClosed
                  ? `Salon closed on ${dayName}s`
                  : cellDate.toLocaleDateString("en-IN", {
                      weekday: "short",
                      day: "numeric",
                      month: "short"
                    })
              }
              className={`h-8 sm:h-9 w-full rounded-full text-xs font-semibold flex items-center justify-center transition-all ${
                isSelected
                  ? "bg-[#2B4035] text-[#FFFDF8] shadow-sm cursor-pointer"
                  : isDisabled
                  ? "text-[#A8B39F] line-through opacity-45 cursor-not-allowed"
                  : isToday
                  ? "bg-[#FFFDF8] text-[#2B4035] border border-[#2B4035] hover:bg-[#EDE7DD] cursor-pointer"
                  : "text-[#292A27] hover:bg-[#EDE7DD] cursor-pointer"
              }`}
            >
              {dayNum}
            </button>
          );
        })}
      </div>

      {/* Footer Note */}
      <div className="pt-2 border-t border-[#EDE7DD] flex items-center justify-between text-[10px] text-[#5C5E58]">
        <span>
          {closedDays.length > 0
            ? `Closed: ${closedDays.join(", ")}`
            : "Open all days"}
        </span>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="font-semibold text-[#2B4035] hover:underline cursor-pointer"
          >
            Done
          </button>
        )}
      </div>
    </div>
  );
}
