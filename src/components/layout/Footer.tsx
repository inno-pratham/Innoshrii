"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { MapPin, Phone, Mail, Calendar, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import contentJson from "@/data/content.json";

export default function Footer() {
  const pathname = usePathname();
  const [mobileOpenSection, setMobileOpenSection] = useState<string | null>(null);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const toggleMobileSection = (title: string) => {
    setMobileOpenSection(mobileOpenSection === title ? null : title);
  };

  const sections = contentJson.footer.sections;

  return (
    <footer className="bg-[#161f32] text-white pt-10 pb-4 sm:pb-3 border-t border-slate-800">
      <div className="max-w-[1340px] mx-auto px-6 lg:px-8">
        {/* Main Content Area */}
        <div className="pb-5 border-b border-slate-700/60">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-8 items-start">
            {/* Column 1: Brand & Pune HQ Info (4 cols) */}
            <div className="md:col-span-4 flex flex-col items-start">
              {/* Logo */}
              <Link href="/" className="flex items-center gap-3 mb-4 group">
                <div className="w-[44px] h-[35px] relative transition-transform duration-300 group-hover:scale-105">
                  <Image
                    src="/assets/logo-cube.svg"
                    alt="Innoshri Logo"
                    fill
                    className="object-contain"
                  />
                </div>
                <div className="w-[120px] h-[21px] relative">
                  <Image
                    src="/assets/logo-text.svg"
                    alt="Innoshri Text"
                    fill
                    className="object-contain"
                  />
                </div>
              </Link>

              {/* Address */}
              <div className="flex items-start gap-2.5 text-[13px] text-slate-300 mb-2 max-w-[340px] leading-relaxed">
                <MapPin className="w-4 h-4 text-[#61aaff] shrink-0 mt-0.5" />
                <span>{contentJson.site.address}</span>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-2.5 text-[13px] text-slate-300 mb-2">
                <Phone className="w-4 h-4 text-[#61aaff] shrink-0" />
                <a href={`tel:${contentJson.site.phone.replace(/\s+/g, "")}`} className="hover:text-white transition-colors">
                  {contentJson.site.phone}
                </a>
              </div>

              {/* Email */}
              <div className="flex items-center gap-2.5 text-[13px] text-slate-300">
                <Mail className="w-4 h-4 text-[#61aaff] shrink-0" />
                <a
                  href={`mailto:${contentJson.site.email}`}
                  className="text-white hover:text-[#61aaff] underline underline-offset-4 transition-colors font-medium"
                >
                  {contentJson.site.email}
                </a>
              </div>
            </div>

            {/* Column 2: Navigation Columns (COMPANY, PRODUCTS, LEGAL & POLICIES - 5 cols) */}
            <div className="hidden md:grid md:col-span-5 grid-cols-3 gap-6">
              {sections.map((sec, idx) => (
                <div key={idx} className="flex flex-col gap-2.5">
                  <h4 className="text-[12px] font-bold text-white uppercase tracking-wider font-mono">
                    {sec.title}
                  </h4>
                  <ul className="flex flex-col gap-1.5 text-[13px] text-slate-300">
                    {sec.links.map((link, lIdx) => (
                      <li key={lIdx}>
                        <Link href={link.href} className="hover:text-white transition-colors">
                          {link.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Column 3: Walkthrough & Live Demo CTA - Aligned Right with subtitle */}
            <div className="md:col-span-3 flex flex-col items-start md:items-end justify-start gap-2 text-left md:text-right">
              <span className="text-[12px] font-bold text-white uppercase tracking-wider font-mono">
                Want a walkthrough?
              </span>
              <p className="text-xs text-slate-300 max-w-[280px] leading-relaxed font-inter">
                See ResilBiz-AI model your telemetry &amp; calculate energy savings in a live session.
              </p>
              <Link
                href="/contact"
                className="h-9 px-4 bg-[#0066ff] hover:bg-[#0052cc] text-white rounded-md font-medium text-xs inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm whitespace-nowrap mt-1 font-outfit"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book a live demo now</span>
              </Link>
            </div>
          </div>

          {/* MOBILE ACCORDIONS (Only visible on screens < md) */}
          <div className="md:hidden mt-6 pt-4 border-t border-slate-700/60 divide-y divide-slate-700/50">
            {sections.map((sec, idx) => {
              const isOpen = mobileOpenSection === sec.title;
              return (
                <div key={idx} className="py-2.5">
                  <button
                    type="button"
                    onClick={() => toggleMobileSection(sec.title)}
                    className="w-full flex items-center justify-between text-xs font-bold text-white uppercase tracking-wider py-1.5 text-left cursor-pointer"
                  >
                    <span>{sec.title}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#61aaff]" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden pt-1 pb-2 pl-2"
                      >
                        <ul className="flex flex-col gap-2 text-xs text-slate-300">
                          {sec.links.map((link, lIdx) => (
                            <li key={lIdx}>
                              <Link href={link.href} className="hover:text-white transition-colors block py-1">
                                {link.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Bar: Minimized bottom space as requested */}
        <div className="pt-2 pb-0 flex flex-col md:flex-row items-start md:items-center justify-between gap-2.5 text-xs text-slate-400 pr-16 sm:pr-24">
          {/* Strictly Left-aligned: Copyright + Legal & Policy Links */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-left">
            <span>{contentJson.site.copyright}</span>
            <div className="flex flex-wrap items-center gap-3 text-left">
              <Link
                href="/privacy-policy"
                className="hover:text-white transition-colors underline-offset-4 hover:underline"
              >
                Privacy Policy
              </Link>
              <span className="text-slate-600">|</span>
              <Link
                href="/terms-of-service"
                className="hover:text-white transition-colors underline-offset-4 hover:underline"
              >
                Terms of Services
              </Link>
              <span className="text-slate-600">|</span>
              <Link
                href="/security-compliance"
                className="hover:text-white transition-colors underline-offset-4 hover:underline"
              >
                Compliance Policy
              </Link>
              <span className="text-slate-600">|</span>
              <button
                type="button"
                onClick={() => {
                  if (typeof window !== "undefined") {
                    window.dispatchEvent(new CustomEvent("open_cookie_preferences"));
                  }
                }}
                className="hover:text-white transition-colors underline-offset-4 hover:underline cursor-pointer bg-transparent border-0 p-0 text-inherit text-xs"
              >
                Cookie Preferences
              </button>
            </div>
          </div>

          {/* 4 Social Icons */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Instagram */}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="w-7 h-7 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-[#0066ff] transition-all cursor-pointer"
              aria-label="Instagram"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/company/innoshri/"
              target="_blank"
              rel="noreferrer"
              className="w-7 h-7 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-[#0066ff] transition-all cursor-pointer"
              aria-label="LinkedIn"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>

            {/* X / Twitter */}
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              className="w-7 h-7 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-[#0066ff] transition-all cursor-pointer"
              aria-label="X"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>

            {/* Facebook */}
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="w-7 h-7 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-[#0066ff] transition-all cursor-pointer"
              aria-label="Facebook"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Hidden Crawlable Verification & Ecosystem Links for Search Engine Optimization (Zero visual footprint) */}
        <div className="sr-only">
          <nav aria-label="Ecosystem Partnerships and Verified Directories">
            <h2>Verified Enterprise Partnerships &amp; Industry Directories</h2>
            <p>
              InnoShri Technologies Private Limited (Baner, Pune, India) is an enterprise solution partner in the Siemens Partner Ecosystem.
            </p>
            <ul>
              <li>
                <a href="https://www.siemens.com/en-us/ecosystem/innoshri/" rel="noopener noreferrer">
                  InnoShri on Siemens Partner Ecosystem
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/company/innoshri/" rel="noopener noreferrer">
                  InnoShri Private Limited LinkedIn Profile
                </a>
              </li>
              <li>
                <a href="https://tracxn.com/d/company/innoshri" rel="noopener noreferrer">
                  InnoShri Technologies on Tracxn
                </a>
              </li>
              <li>
                <a href="https://www.zaubacorp.com/company/INNOSHRI-PRIVATE-LIMITED/U72900PN2016PTC158434" rel="noopener noreferrer">
                  InnoShri Private Limited Corporate Registration
                </a>
              </li>
              <li>
                <a href="https://thecompanycheck.com/company/innoshri-private-limited/U72900PN2016PTC158434" rel="noopener noreferrer">
                  InnoShri Company Profile Verification
                </a>
              </li>
            </ul>
            <p>
              Core platforms include ResilBiz-AI WEA, ResilBiz-AI EAM, ResilBiz-AI CBM, ResilBiz-AI OEX, ResilBiz-AI Growth, ResilOps utility monitoring, and Siemens Desigo CC integrations for smart buildings, airports, data centers, and cleanroom facilities.
            </p>
          </nav>
        </div>
      </div>
    </footer>
  );
}
