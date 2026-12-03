"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  Phone,
  MessageCircle
} from "lucide-react";
import { businessInfo as defaultBusinessInfo } from "@/data/siteData";
import { useClient } from "@/context/ClientContext";
import BookButton from "@/components/BookButton";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const pathname = usePathname();
  const [lastPathname, setLastPathname] = useState(pathname);
  const { client } = useClient();

  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    if (isOpen) setIsOpen(false);
    if (servicesDropdown) setServicesDropdown(false);
  }

  const info = client?.businessInfo || defaultBusinessInfo;
  const shortName = client?.shortName || "Demo Salon";
  const brandInitial = shortName.charAt(0);
  const whatsappDigits = info.phone.replace(/\D/g, "");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock page scroll & handle Escape while right-side drawer is open
  useEffect(() => {
    if (!isOpen) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const navLinks = [
    {
      label: "Services",
      href: "/services",
      isDropdown: true,
      subItems: [
        { title: "All Services Overview", href: "/services", desc: "Complete service directory & pricing" },
        { title: "Hair Services & Healing Colour", href: "/services/hair", desc: "Balayage, blonding & plant-based colour" },
        { title: "Ayurvedic Skincare", href: "/services/skincare", desc: "Dosha facials, Kansa wand & Marma therapy" },
        { title: "Therapeutic & Prenatal Massage", href: "/services/massage", desc: "Abhyanga herbal oils & deep tissue" },
        { title: "Clean Nail Lounge", href: "/services/nails", desc: "9-Free quick-dry, Gel-X & Russian manicures" },
        { title: "Lashes, Brows & Waxing", href: "/services/lashes-brows-waxing", desc: "Faux mink lashes & brow lamination" },
        { title: "Makeup Artistry & Lessons", href: "/services/makeup", desc: "Event makeup & 1-on-1 technique classes" },
        { title: "Bridal Experience", href: "/services/bridal", desc: "Luxury wedding packages & on-location travel" }
      ]
    },
    { label: `${shortName} Plans`, href: "/plans" },
    { label: "About", href: "/about" },
    { label: "Artists", href: "/team" },
    { label: "Contact", href: "/contact" }
  ];

  const mobileServiceLinks = [
    { label: "Hair Services & Healing Colour", href: "/services/hair" },
    { label: "Ayurvedic Skincare & Facials", href: "/services/skincare" },
    { label: "Therapeutic & Prenatal Massage", href: "/services/massage" },
    { label: "Clean Nail Lounge (9-Free & Gel-X)", href: "/services/nails" },
    { label: "Lashes, Brows & Waxing", href: "/services/lashes-brows-waxing" },
    { label: "Makeup Artistry & Lessons", href: "/services/makeup" },
    { label: "Bridal & Wedding Experiences", href: "/services/bridal" }
  ];

  const mobileInfoLinks = [
    { title: `${shortName} Plans`, sub: "Monthly VIP perks", href: "/plans" },
    { title: "Our Artists", sub: "Meet our specialists", href: "/team" },
    { title: `About ${shortName}`, sub: "Our story & vision", href: "/about" },
    { title: "Join Our Team", sub: "Chair rental & jobs", href: "/careers" },
    { title: "Contact & Visit", sub: "Hours & location", href: "/contact" }
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-[#F8F6F1]/95 backdrop-blur-md shadow-sm border-b border-[#EDE7DD]"
            : "bg-[#F8F6F1] border-b border-[#EDE7DD]/60"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 gap-4 xl:gap-8">
            {/* Logo & Brand Wordmark */}
            <Link href="/" className="group flex items-center gap-2.5 sm:gap-3 shrink-0 min-w-0">
              <div
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-[#FFFDF8] font-serif text-lg sm:text-xl group-hover:scale-105 transition-transform shrink-0 shadow-xs"
                style={{ backgroundColor: client?.accentColor || "#2B4035" }}
              >
                {brandInitial}
              </div>
              <div className="flex flex-col shrink-0 min-w-0">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className="font-serif text-lg sm:text-2xl tracking-wider text-[#292A27] font-semibold group-hover:text-[#2B4035] transition-colors leading-none">
                    {shortName.toUpperCase()}
                  </span>
                  <span className="inline-flex items-center px-1.5 sm:px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold uppercase tracking-wider bg-[#B5A18D]/25 text-[#2B4035] border border-[#B5A18D]/60">
                    Demo
                  </span>
                </div>
                <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.15em] sm:tracking-[0.2em] text-[#5C5E58] font-medium mt-1 truncate max-w-[160px] sm:max-w-none">
                  {client?.tagline?.split("•")[0]?.trim() || "Beauty & Wellness"}
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              {navLinks.map((link) => {
                if (link.isDropdown) {
                  return (
                    <div
                      key={link.label}
                      className="relative group"
                      onMouseEnter={() => setServicesDropdown(true)}
                      onMouseLeave={() => setServicesDropdown(false)}
                    >
                      <Link
                        href={link.href}
                        className={`inline-flex items-center gap-1 px-3 py-2 text-xs xl:text-sm font-medium transition-colors rounded-md whitespace-nowrap ${
                          pathname.startsWith("/services")
                            ? "text-[#2B4035] font-semibold"
                            : "text-[#292A27] hover:text-[#2B4035]"
                        }`}
                      >
                        <span>{link.label}</span>
                        <ChevronDown className="w-3.5 h-3.5 opacity-70 group-hover:rotate-180 transition-transform shrink-0" />
                      </Link>

                      {/* Mega Dropdown Menu */}
                      <div
                        className={`absolute top-full left-0 w-80 bg-[#FFFDF8] border border-[#EDE7DD] shadow-xl rounded-xl p-3 transition-all duration-200 z-50 ${
                          servicesDropdown
                            ? "opacity-100 translate-y-0 pointer-events-auto"
                            : "opacity-0 -translate-y-2 pointer-events-none"
                        }`}
                      >
                        <div className="space-y-1">
                          {link.subItems?.map((sub) => (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              className={`block p-2.5 rounded-lg transition-colors ${
                                pathname === sub.href
                                  ? "bg-[#EDE7DD] text-[#2B4035]"
                                  : "hover:bg-[#F8F6F1] text-[#292A27] hover:text-[#2B4035]"
                              }`}
                            >
                              <div className="text-xs font-semibold">{sub.title}</div>
                              <div className="text-[11px] text-[#5C5E58] mt-0.5 line-clamp-1">{sub.desc}</div>
                            </Link>
                          ))}
                        </div>
                        <div className="mt-2 pt-2 border-t border-[#EDE7DD] flex items-center justify-between px-2 text-[11px]">
                          <span className="text-[#A8B39F] font-medium">Eco-friendly salon</span>
                          <Link
                            href="/services"
                            className="text-[#2B4035] font-semibold hover:underline inline-flex items-center gap-1"
                          >
                            All services <ArrowRight className="w-3 h-3" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={`px-3 py-2 text-xs xl:text-sm font-medium transition-colors rounded-md relative whitespace-nowrap ${
                      pathname === link.href
                        ? "text-[#2B4035] font-semibold"
                        : "text-[#292A27] hover:text-[#2B4035]"
                    }`}
                  >
                    {link.label}
                    {pathname === link.href && (
                      <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#2B4035] rounded-full" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Right Actions: Phone + Booking Button */}
            <div className="hidden lg:flex items-center gap-3 xl:gap-5 shrink-0">
              <a
                href={`tel:${info.phone}`}
                className="hidden xl:flex items-center gap-1.5 text-xs text-[#5C5E58] hover:text-[#2B4035] transition-colors font-medium whitespace-nowrap shrink-0"
                title="Call or WhatsApp salon directly"
              >
                <span>{info.displayPhone}</span>
              </a>

              <BookButton variant="navbar" className="shrink-0 whitespace-nowrap">
                Book Appointment
              </BookButton>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center space-x-2 lg:hidden">
              <BookButton variant="sm" className="px-3 py-1.5 text-xs">
                Book
              </BookButton>
              <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="p-2 rounded-lg text-[#292A27] hover:text-[#2B4035] hover:bg-[#EDE7DD] transition-colors cursor-pointer"
                aria-label="Open Navigation Menu"
                aria-expanded={isOpen}
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Backdrop with Background Blur */}
      <div
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
        className={`lg:hidden fixed inset-0 z-50 bg-[#141F1A]/55 backdrop-blur-md transition-opacity duration-300 ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Mobile Right-Side Slide-Over Drawer */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
        aria-hidden={!isOpen}
        className={`lg:hidden fixed top-0 right-0 bottom-0 z-50 w-[86vw] max-w-sm bg-[#FFFDF8] border-l border-[#EDE7DD] shadow-2xl flex flex-col justify-between overflow-y-auto overscroll-contain transition-transform duration-300 ease-out ${
          isOpen
            ? "translate-x-0 pointer-events-auto"
            : "translate-x-full pointer-events-none"
        }`}
      >
        {/* Drawer Header */}
        <div>
          <div className="sticky top-0 z-10 bg-[#FFFDF8]/95 backdrop-blur-sm border-b border-[#EDE7DD] px-5 py-4 flex items-center justify-between">
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-2.5 min-w-0"
            >
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#FFFDF8] font-serif text-base shrink-0"
                style={{ backgroundColor: client?.accentColor || "#2B4035" }}
              >
                {brandInitial}
              </div>
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="font-serif text-lg tracking-wider text-[#292A27] font-semibold truncate">
                  {shortName.toUpperCase()}
                </span>
                <span className="inline-flex items-center px-1.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-[#B5A18D]/25 text-[#2B4035] border border-[#B5A18D]/60 shrink-0">
                  Demo
                </span>
              </div>
            </Link>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-2 rounded-full bg-[#EDE7DD]/70 hover:bg-[#DACFC2] text-[#292A27] transition-colors cursor-pointer"
              aria-label="Close Navigation Menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-5 space-y-6">
            {/* Services Links */}
            <div className="space-y-2">
              <div className="text-[11px] uppercase tracking-wider text-[#B5A18D] font-bold">
                Explore Services
              </div>
              <div className="grid grid-cols-1 gap-1">
                <Link
                  href="/services"
                  onClick={() => setIsOpen(false)}
                  className={`px-3.5 py-2.5 text-sm font-semibold rounded-xl flex items-center justify-between transition-colors ${
                    pathname === "/services"
                      ? "bg-[#2B4035] text-[#FFFDF8]"
                      : "text-[#2B4035] bg-[#EDE7DD]/60 hover:bg-[#EDE7DD]"
                  }`}
                >
                  <span>Services Directory</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                {mobileServiceLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`px-3.5 py-2 text-sm rounded-xl transition-colors ${
                      pathname === item.href
                        ? "bg-[#EDE7DD] text-[#2B4035] font-semibold"
                        : "text-[#292A27] hover:bg-[#EDE7DD]/40"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Salon Information Links */}
            <div className="space-y-2 pt-4 border-t border-[#EDE7DD]">
              <div className="text-[11px] uppercase tracking-wider text-[#B5A18D] font-bold">
                Salon Information
              </div>
              <div className="grid grid-cols-2 gap-2 text-sm">
                {mobileInfoLinks.map((card) => (
                  <Link
                    key={card.href}
                    href={card.href}
                    onClick={() => setIsOpen(false)}
                    className={`p-3 rounded-xl font-medium flex flex-col justify-between transition-colors border ${
                      pathname === card.href
                        ? "bg-[#2B4035] text-[#FFFDF8] border-[#2B4035]"
                        : "bg-[#EDE7DD]/40 hover:bg-[#EDE7DD]/70 text-[#292A27] border-[#EDE7DD]"
                    }`}
                  >
                    <span
                      className={`font-semibold text-xs ${
                        pathname === card.href ? "text-[#FFFDF8]" : "text-[#2B4035]"
                      }`}
                    >
                      {card.title}
                    </span>
                    <span
                      className={`text-[11px] mt-1 ${
                        pathname === card.href ? "text-[#DDE3D9]" : "text-[#5C5E58]"
                      }`}
                    >
                      {card.sub}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Drawer Footer CTA */}
        <div className="p-5 border-t border-[#EDE7DD] bg-[#F8F6F1] space-y-3">
          <BookButton
            variant="primary"
            className="w-full py-3 text-sm"
            onClick={() => setIsOpen(false)}
          >
            Book an Appointment
          </BookButton>
          <div className="flex items-center justify-center gap-4 text-xs text-[#5C5E58]">
            <a
              href={`tel:${info.phone}`}
              className="font-semibold text-[#2B4035] hover:underline inline-flex items-center gap-1"
            >
              <Phone className="w-3.5 h-3.5" /> {info.displayPhone}
            </a>
            <span>•</span>
            <a
              href={`https://wa.me/${whatsappDigits}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#2B4035] hover:underline inline-flex items-center gap-1"
            >
              <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
            </a>
          </div>
        </div>
      </aside>
    </>
  );
}
