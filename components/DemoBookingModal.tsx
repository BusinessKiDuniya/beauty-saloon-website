"use client";

import React, { useState, useEffect } from "react";
import {
  Calendar,
  X,
  CheckCircle2,
  Clock,
  Sparkles,
  User,
  Phone,
  MessageCircle,
  Info,
  ChevronDown
} from "lucide-react";
import { useClient } from "@/context/ClientContext";
import CalendarDatePicker from "@/components/interactive/CalendarDatePicker";
import AnalogClockPicker from "@/components/interactive/AnalogClockPicker";

const WEEKDAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday"
];

function getNextDateForDay(targetDay: string | undefined, closedDays: string[]): Date {
  const now = new Date();
  const base = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const normalized = targetDay && targetDay !== "any" ? targetDay.toLowerCase() : null;

  for (let offset = 0; offset < 14; offset++) {
    const candidate = new Date(base);
    candidate.setDate(base.getDate() + offset);
    const dayName = WEEKDAY_NAMES[candidate.getDay()];
    if (closedDays.includes(dayName)) continue;
    if (!normalized || dayName.toLowerCase() === normalized) {
      return candidate;
    }
  }
  return base;
}

export default function DemoBookingModal() {
  const {
    client,
    isBookingOpen,
    bookingPrefill,
    closeBookingModal
  } = useClient();

  const closedDays = client.businessInfo.hours
    .filter((h) => !h.isOpen)
    .map((h) => h.day);

  const [service, setService] = useState(client.services[0]?.slug || "hair");
  const [artist, setArtist] = useState("any");
  const [selectedDate, setSelectedDate] = useState<Date>(
    () => new Date(2026, 11, 5)
  );
  const [hour12, setHour12] = useState(4);
  const [minute, setMinute] = useState(0);
  const [period, setPeriod] = useState<"AM" | "PM">("PM");
  const [activePicker, setActivePicker] = useState<"date" | "time" | null>(null);

  const [guestName, setGuestName] = useState("Guest Sample (Demo)");
  const [guestPhone, setGuestPhone] = useState("8384067060");
  const [notes, setNotes] = useState("Sample demo booking — quiet visit preferred");
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  const [lastPrefillKey, setLastPrefillKey] = useState("");
  const currentPrefillKey = `${isBookingOpen}-${bookingPrefill?.service || ""}-${bookingPrefill?.artist || ""}-${bookingPrefill?.day || ""}-${bookingPrefill?.note || ""}`;

  if (isBookingOpen && currentPrefillKey !== lastPrefillKey) {
    setLastPrefillKey(currentPrefillKey);
    setService(bookingPrefill?.service || client.services[0]?.slug || "hair");
    setArtist(bookingPrefill?.artist || "any");
    setSelectedDate(getNextDateForDay(bookingPrefill?.day, closedDays));
    setNotes(bookingPrefill?.note || "Sample demo booking — quiet visit preferred");
    setConfirmedRef(null);
    setActivePicker(null);
  }

  const resetDemoSlot = () => {
    setConfirmedRef(null);
    setActivePicker(null);
  };

  useEffect(() => {
    if (!isBookingOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeBookingModal();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isBookingOpen, closeBookingModal]);

  if (!isBookingOpen) return null;

  const activeService =
    client.services.find((s) => s.slug === service) || client.services[0];
  const activeArtist = client.team.find((t) => t.id === artist);
  const whatsappDigits = client.businessInfo.phone.replace(/\D/g, "");

  const selectedDayName = WEEKDAY_NAMES[selectedDate.getDay()];
  const dayHoursObj = client.businessInfo.hours.find(
    (h) => h.day === selectedDayName
  );
  const formattedDate = selectedDate.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric"
  });
  const formattedTime = `${hour12}:${String(minute).padStart(2, "0")} ${period}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = `DEMO-${Math.floor(1000 + Math.random() * 9000)}`;
    setActivePicker(null);
    setConfirmedRef(code);
  };

  const handleClose = () => {
    setActivePicker(null);
    setConfirmedRef(null);
    closeBookingModal();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Demo Appointment Request"
      className="fixed inset-0 z-50 bg-[#141F1A]/75 backdrop-blur-sm flex items-start sm:items-center justify-center p-3 sm:p-4 overflow-y-auto"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-xl bg-[#FFFDF8] text-[#292A27] rounded-3xl border border-[#EDE7DD] shadow-2xl p-5 sm:p-8 space-y-5 my-4 sm:my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#EDE7DD] pb-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#B5A18D]/20 text-[#2B4035] border border-[#B5A18D]/50 text-[10px] font-bold uppercase tracking-wider">
              <Sparkles className="w-3 h-3 text-[#B5A18D]" />
              <span>Demo Booking Preview</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#292A27]">
              Request an Appointment at {client.shortName}
            </h2>
            <p className="text-xs text-[#5C5E58]">
              {client.businessInfo.address.city}, {client.businessInfo.address.state} • Sample INR Rates (incl. GST)
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close booking preview"
            className="p-2 rounded-full bg-[#EDE7DD]/70 hover:bg-[#DACFC2] text-[#292A27] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {confirmedRef ? (
          <div className="space-y-5 py-2">
            <div className="p-5 rounded-2xl bg-[#2B4035] text-[#FFFDF8] space-y-3">
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#A8B39F] font-bold">
                <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                <span>Simulated Demo Confirmation</span>
              </div>
              <div className="font-serif text-2xl font-medium">
                Reference #{confirmedRef}
              </div>
              <p className="text-xs text-[#DDE3D9] leading-relaxed">
                This is a demo preview—no personal data was transmitted or stored. In a live deployment, {client.shortName} would confirm your slot via WhatsApp or SMS.
              </p>
              <div className="pt-2 border-t border-[#3D5648] grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                <div>
                  <span className="text-[#A8B39F] block text-[10px] uppercase">Service</span>
                  <span className="font-semibold">{activeService?.title.split("&")[0].trim()}</span>
                </div>
                <div>
                  <span className="text-[#A8B39F] block text-[10px] uppercase">Artist</span>
                  <span className="font-semibold">{activeArtist?.name || "Any Available Artist"}</span>
                </div>
                <div>
                  <span className="text-[#A8B39F] block text-[10px] uppercase">Preferred Date & Time</span>
                  <span className="font-semibold">{formattedDate} • {formattedTime}</span>
                </div>
                <div>
                  <span className="text-[#A8B39F] block text-[10px] uppercase">Guest (Demo)</span>
                  <span className="font-semibold">{guestName || "Guest Sample (Demo)"}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={resetDemoSlot}
                className="text-xs font-semibold text-[#2B4035] hover:underline cursor-pointer"
              >
                Try another demo date / time
              </button>
              <button
                type="button"
                onClick={handleClose}
                className="px-6 py-2.5 rounded-full bg-[#2B4035] hover:bg-[#1E2D25] text-[#FFFDF8] text-xs font-semibold cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="p-3 rounded-xl bg-[#F8F6F1] border border-[#EDE7DD] text-[11px] text-[#5C5E58] flex items-start gap-2">
              <Info className="w-4 h-4 text-[#2B4035] shrink-0 mt-0.5" />
              <span>
                Interactive demo form pre-filled with dummy details. Pick any open calendar date and drag/tap the clock hands to select your preferred time.
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label htmlFor="modal-service" className="block text-[11px] uppercase tracking-wider text-[#5C5E58] font-semibold mb-1">
                  Service Category
                </label>
                <select
                  id="modal-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full bg-[#F8F6F1] border border-[#EDE7DD] rounded-xl px-3 py-2.5 text-xs sm:text-sm font-medium focus:outline-none focus:border-[#2B4035]"
                >
                  {client.services.map((c) => (
                    <option key={c.id} value={c.slug}>
                      {c.title.split("&")[0].trim()}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="modal-artist" className="block text-[11px] uppercase tracking-wider text-[#5C5E58] font-semibold mb-1">
                  Preferred Artist
                </label>
                <select
                  id="modal-artist"
                  value={artist}
                  onChange={(e) => setArtist(e.target.value)}
                  className="w-full bg-[#F8F6F1] border border-[#EDE7DD] rounded-xl px-3 py-2.5 text-xs sm:text-sm font-medium focus:outline-none focus:border-[#2B4035]"
                >
                  <option value="any">Any Available Artist</option>
                  {client.team.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name} ({t.role.split("&")[0].trim()})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Preferred Day (Calendar) & Time Slot (Clock with Hands) */}
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <span className="block text-[11px] uppercase tracking-wider text-[#5C5E58] font-semibold mb-1">
                    <Calendar className="w-3 h-3 inline mr-1" /> Preferred Day
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setActivePicker(activePicker === "date" ? null : "date")
                    }
                    aria-expanded={activePicker === "date"}
                    className={`w-full bg-[#F8F6F1] border rounded-xl px-3 py-2.5 text-xs sm:text-sm font-medium flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                      activePicker === "date"
                        ? "border-[#2B4035] ring-1 ring-[#2B4035]"
                        : "border-[#EDE7DD] hover:border-[#B5A18D]"
                    }`}
                  >
                    <span className="truncate text-left">{formattedDate}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#5C5E58] shrink-0 transition-transform ${
                        activePicker === "date" ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>

                <div>
                  <span className="block text-[11px] uppercase tracking-wider text-[#5C5E58] font-semibold mb-1">
                    <Clock className="w-3 h-3 inline mr-1" /> Time Slot
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setActivePicker(activePicker === "time" ? null : "time")
                    }
                    aria-expanded={activePicker === "time"}
                    className={`w-full bg-[#F8F6F1] border rounded-xl px-3 py-2.5 text-xs sm:text-sm font-medium flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                      activePicker === "time"
                        ? "border-[#2B4035] ring-1 ring-[#2B4035]"
                        : "border-[#EDE7DD] hover:border-[#B5A18D]"
                    }`}
                  >
                    <span className="truncate text-left">{formattedTime}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#5C5E58] shrink-0 transition-transform ${
                        activePicker === "time" ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* Inline Expandable Calendar */}
              {activePicker === "date" && (
                <CalendarDatePicker
                  selectedDate={selectedDate}
                  onSelectDate={(d) => setSelectedDate(d)}
                  closedDays={closedDays}
                  onClose={() => setActivePicker(null)}
                />
              )}

              {/* Inline Expandable Analog Clock with Hands */}
              {activePicker === "time" && (
                <AnalogClockPicker
                  hour12={hour12}
                  minute={minute}
                  period={period}
                  onChange={(h, m, p) => {
                    setHour12(h);
                    setMinute(m);
                    setPeriod(p);
                  }}
                  openHoursNote={
                    dayHoursObj
                      ? `${dayHoursObj.day} ${dayHoursObj.hours}`
                      : undefined
                  }
                  onDone={() => setActivePicker(null)}
                />
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label htmlFor="modal-name" className="block text-[11px] uppercase tracking-wider text-[#5C5E58] font-semibold mb-1">
                  <User className="w-3 h-3 inline mr-1" /> Guest Name (Dummy) *
                </label>
                <input
                  id="modal-name"
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Guest Sample (Demo)"
                  className="w-full bg-[#F8F6F1] border border-[#EDE7DD] rounded-xl px-3 py-2.5 text-xs sm:text-sm focus:outline-none focus:border-[#2B4035]"
                />
              </div>

              <div>
                <label htmlFor="modal-phone" className="block text-[11px] uppercase tracking-wider text-[#5C5E58] font-semibold mb-1">
                  <Phone className="w-3 h-3 inline mr-1" /> Mobile / WhatsApp (Dummy) *
                </label>
                <input
                  id="modal-phone"
                  type="tel"
                  required
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
                  placeholder="8384067060"
                  className="w-full bg-[#F8F6F1] border border-[#EDE7DD] rounded-xl px-3 py-2.5 text-xs sm:text-sm focus:outline-none focus:border-[#2B4035]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="modal-notes" className="block text-[11px] uppercase tracking-wider text-[#5C5E58] font-semibold mb-1">
                Notes / Quiet Visit Preference (Dummy)
              </label>
              <input
                id="modal-notes"
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Sample demo request — quiet visit preferred"
                className="w-full bg-[#F8F6F1] border border-[#EDE7DD] rounded-xl px-3 py-2.5 text-xs sm:text-sm focus:outline-none focus:border-[#2B4035]"
              />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <a
                href={`https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
                  `Hi ${client.shortName} Demo! I'd like to inquire about ${activeService?.title || "an appointment"} on ${formattedDate} at ${formattedTime}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#2B4035] hover:underline"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp Concierge ({client.businessInfo.displayPhone})</span>
              </a>

              <button
                type="submit"
                className="px-6 py-3 rounded-full bg-[#2B4035] hover:bg-[#1E2D25] text-[#FFFDF8] text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 shadow cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-[#B5A18D]" />
                <span>Confirm Demo Request</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
