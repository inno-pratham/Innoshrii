"use client";

import { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, Mail, ArrowRight, ArrowDown, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const pathname = usePathname();
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  const toggleMobileDropdown = (name: string) => {
    setMobileDropdown(mobileDropdown === name ? null : name);
  };

  const isLightPage =
    pathname === "/contact" ||
    pathname?.startsWith("/careers") ||
    pathname?.startsWith("/apply") ||
    pathname?.startsWith("/privacy-policy") ||
    pathname?.startsWith("/terms-of-service") ||
    pathname?.startsWith("/terms-of-services") ||
    pathname?.startsWith("/security-compliance");

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleDropdown = (name: string) => {
    setActiveDropdown(activeDropdown === name ? null : name);
  };

  // If in admin dashboard, do not show public website navbar
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const isScrolled = mounted && scrolled;
  const isLightNav = isLightPage && !isScrolled;

  return (
    <header
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 h-[80px] transition-all duration-300 ${isScrolled
        ? "bg-[#031723] border-b border-white/10 shadow-[0px_4px_24px_rgba(0,0,0,0.6)]"
        : isLightNav
          ? "bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm"
          : "bg-transparent border-b border-transparent"
        }`}
    >
      <div className="max-w-[1440px] mx-auto h-full px-6 lg:px-12 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-[46px] h-[38px] relative transition-transform duration-300 group-hover:scale-105">
            <Image
              src="/assets/logo-cube.svg"
              alt="Innoshri Logo Cube"
              fill
              className="object-contain"
              priority
            />
          </div>
          <div className="w-[124px] h-[22px] relative">
            <Image
              src="/assets/logo-text.svg"
              alt="Innoshri"
              fill
              className="object-contain"
              priority
            />
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-7 lg:gap-9">
          {/* Products Dropdown */}
          <div className="relative">
            <button
              onClick={() => toggleDropdown("products")}
              onMouseEnter={() => setActiveDropdown("products")}
              className={`flex items-center gap-1.5 py-2 text-[15px] font-medium transition-colors cursor-pointer ${isLightNav
                ? "text-slate-800 hover:text-[#0066ff]"
                : "text-white/90 hover:text-white"
                }`}
            >
              <span>Products</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === "products"
                  ? "rotate-180 text-[#0066ff]"
                  : isLightNav
                    ? "text-slate-500"
                    : "text-white/60"
                  }`}
              />
            </button>

            <AnimatePresence>
              {activeDropdown === "products" && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.15 }}
                  onMouseLeave={() => setActiveDropdown(null)}
                  className="absolute top-full left-0 mt-1.5 w-[220px] bg-white rounded-lg shadow-[0px_12px_32px_rgba(0,0,0,0.18)] border border-slate-100 overflow-hidden z-50 divide-y divide-slate-100"
                >
                  <Link
                    href="/products/wea"
                    onClick={() => setActiveDropdown(null)}
                    className="flex items-center justify-between px-3.5 py-2 hover:bg-[#f5faff] transition-colors group"
                  >
                    <div>
                      <div className="text-[13px] font-semibold text-slate-900 group-hover:text-[#045fc8] transition-colors">
                        ResilBiz-AI WEA
                      </div>
                      <div className="text-[11px] text-slate-500 leading-tight mt-0.5">
                        Water, Energy &amp; Air Management
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#045fc8] group-hover:translate-x-0.5 transition-all shrink-0 ml-2" />
                  </Link>

                  <Link
                    href="/products/eam"
                    onClick={() => setActiveDropdown(null)}
                    className="flex items-center justify-between px-3.5 py-2 hover:bg-[#f5faff] transition-colors group"
                  >
                    <div>
                      <div className="text-[13px] font-semibold text-slate-900 group-hover:text-[#045fc8] transition-colors">
                        ResilBiz-AI EAM
                      </div>
                      <div className="text-[11px] text-slate-500 leading-tight mt-0.5">
                        Enterprise Asset Management
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#045fc8] group-hover:translate-x-0.5 transition-all shrink-0 ml-2" />
                  </Link>

                  <Link
                    href="/products/cbm"
                    onClick={() => setActiveDropdown(null)}
                    className="flex items-center justify-between px-3.5 py-2 hover:bg-[#f5faff] transition-colors group"
                  >
                    <div>
                      <div className="text-[13px] font-semibold text-slate-900 group-hover:text-[#045fc8] transition-colors">
                        ResilBiz-AI CBM
                      </div>
                      <div className="text-[11px] text-slate-500 leading-tight mt-0.5">
                        Condition-Based Monitoring
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#045fc8] group-hover:translate-x-0.5 transition-all shrink-0 ml-2" />
                  </Link>

                  <Link
                    href="/products/oex"
                    onClick={() => setActiveDropdown(null)}
                    className="flex items-center justify-between px-3.5 py-2 hover:bg-[#f5faff] transition-colors group"
                  >
                    <div>
                      <div className="text-[13px] font-semibold text-slate-900 group-hover:text-[#045fc8] transition-colors">
                        ResilBiz-AI OEX
                      </div>
                      <div className="text-[11px] text-slate-500 leading-tight mt-0.5">
                        Operational Excellence
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#045fc8] group-hover:translate-x-0.5 transition-all shrink-0 ml-2" />
                  </Link>

                  <Link
                    href="/products/growth"
                    onClick={() => setActiveDropdown(null)}
                    className="flex items-center justify-between px-3.5 py-2 hover:bg-[#f5faff] transition-colors group"
                  >
                    <div>
                      <div className="text-[13px] font-semibold text-slate-900 group-hover:text-[#045fc8] transition-colors">
                        ResilBiz-AI Growth
                      </div>
                      <div className="text-[11px] text-slate-500 leading-tight mt-0.5">
                        Growth &amp; Sustainability
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#045fc8] group-hover:translate-x-0.5 transition-all shrink-0 ml-2" />
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Solutions Dropdown */}
          <div className="relative">
            <button
              onClick={() => toggleDropdown("solutions")}
              onMouseEnter={() => setActiveDropdown("solutions")}
              className={`flex items-center gap-1.5 py-2 text-[15px] font-medium transition-colors cursor-pointer ${isLightNav
                ? "text-slate-800 hover:text-[#0066ff]"
                : "text-white/90 hover:text-white"
                }`}
            >
              <span>Solutions</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === "solutions"
                  ? "rotate-180 text-[#0066ff]"
                  : isLightNav
                    ? "text-slate-500"
                    : "text-white/60"
                  }`}
              />
            </button>

            <AnimatePresence>
              {activeDropdown === "solutions" && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.15 }}
                  onMouseLeave={() => setActiveDropdown(null)}
                  className="absolute top-full left-0 mt-1.5 w-[220px] bg-white rounded-lg shadow-[0px_12px_32px_rgba(0,0,0,0.18)] border border-slate-100 overflow-hidden z-50 divide-y divide-slate-100"
                >
                  <Link
                    href="/capabilities"
                    onClick={() => setActiveDropdown(null)}
                    className="flex items-center justify-between px-3.5 py-2 hover:bg-[#f5faff] transition-colors group"
                  >
                    <div>
                      <div className="text-[13px] font-semibold text-slate-900 group-hover:text-[#045fc8] transition-colors">
                        Platform Capabilities
                      </div>
                      <div className="text-[11px] text-slate-500 leading-tight mt-0.5">
                        Core pillars powering smarter operations.
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#045fc8] group-hover:translate-x-0.5 transition-all shrink-0 ml-2" />
                  </Link>

                  <a
                    href="/#advantages"
                    onClick={() => setActiveDropdown(null)}
                    className="flex items-center justify-between px-3.5 py-2 hover:bg-[#f5faff] transition-colors group"
                  >
                    <div>
                      <div className="text-[13px] font-semibold text-slate-900 group-hover:text-[#045fc8] transition-colors">
                        Platform Advantages
                      </div>
                      <div className="text-[11px] text-slate-500 leading-tight mt-0.5">
                        Value of unified, AI-driven intelligence.
                      </div>
                    </div>
                    <ArrowDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#045fc8] group-hover:translate-y-0.5 transition-all shrink-0 ml-2" />
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Industries Anchor */}
          <a
            href="/#industries"
            className={`py-2 text-[15px] font-medium transition-colors ${isLightNav
              ? "text-slate-800 hover:text-[#0066ff]"
              : "text-white/90 hover:text-white"
              }`}
          >
            Industries
          </a>

          {/* Company Dropdown */}
          <div className="relative">
            <button
              onClick={() => toggleDropdown("company")}
              onMouseEnter={() => setActiveDropdown("company")}
              className={`flex items-center gap-1.5 py-2 text-[15px] font-medium transition-colors cursor-pointer ${isLightNav
                ? "text-slate-800 hover:text-[#0066ff]"
                : "text-white/90 hover:text-white"
                }`}
            >
              <span>Company</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === "company"
                  ? "rotate-180 text-[#0066ff]"
                  : isLightNav
                    ? "text-slate-500"
                    : "text-white/60"
                  }`}
              />
            </button>

            <AnimatePresence>
              {activeDropdown === "company" && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.15 }}
                  onMouseLeave={() => setActiveDropdown(null)}
                  className="absolute top-full left-0 mt-1.5 w-[220px] bg-white rounded-lg shadow-[0px_12px_32px_rgba(0,0,0,0.18)] border border-slate-100 overflow-hidden z-50 divide-y divide-slate-100"
                >
                  <Link
                    href="/about"
                    onClick={() => setActiveDropdown(null)}
                    className="flex items-center justify-between px-3.5 py-2 hover:bg-[#f5faff] transition-colors group"
                  >
                    <div>
                      <div className="text-[13px] font-semibold text-slate-900 group-hover:text-[#045fc8] transition-colors">
                        About InnoShri
                      </div>
                      <div className="text-[11px] text-slate-500 leading-tight mt-0.5">
                        Mission, leadership &amp; Pune R&amp;D centre.
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#045fc8] group-hover:translate-x-0.5 transition-all shrink-0 ml-2" />
                  </Link>

                  <Link
                    href="/case-studies"
                    onClick={() => setActiveDropdown(null)}
                    className="flex items-center justify-between px-3.5 py-2 hover:bg-[#f5faff] transition-colors group"
                  >
                    <div>
                      <div className="text-[13px] font-semibold text-slate-900 group-hover:text-[#045fc8] transition-colors">
                        Case Studies
                      </div>
                      <div className="text-[11px] text-slate-500 leading-tight mt-0.5">
                        Verified enterprise deployments &amp; ROI.
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#045fc8] group-hover:translate-x-0.5 transition-all shrink-0 ml-2" />
                  </Link>

                  <Link
                    href="/careers"
                    onClick={() => setActiveDropdown(null)}
                    className="flex items-center justify-between px-3.5 py-2 hover:bg-[#f5faff] transition-colors group"
                  >
                    <div>
                      <div className="text-[13px] font-semibold text-slate-900 group-hover:text-[#045fc8] transition-colors">
                        Careers
                      </div>
                      <div className="text-[11px] text-slate-500 leading-tight mt-0.5">
                        Find opportunities to grow with InnoShri.
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#045fc8] group-hover:translate-x-0.5 transition-all shrink-0 ml-2" />
                  </Link>

                  <a
                    href="/#deployments"
                    onClick={() => setActiveDropdown(null)}
                    className="flex items-center justify-between px-3.5 py-2 hover:bg-[#f5faff] transition-colors group"
                  >
                    <div>
                      <div className="text-[13px] font-semibold text-slate-900 group-hover:text-[#045fc8] transition-colors">
                        Our Deployment
                      </div>
                      <div className="text-[11px] text-slate-500 leading-tight mt-0.5">
                        Explore where our solutions are deployed.
                      </div>
                    </div>
                    <ArrowDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#045fc8] group-hover:translate-y-0.5 transition-all shrink-0 ml-2" />
                  </a>

                  <a
                    href="/#global"
                    onClick={() => setActiveDropdown(null)}
                    className="flex items-center justify-between px-3.5 py-2 hover:bg-[#f5faff] transition-colors group"
                  >
                    <div>
                      <div className="text-[13px] font-semibold text-slate-900 group-hover:text-[#045fc8] transition-colors">
                        Global Presence
                      </div>
                      <div className="text-[11px] text-slate-500 leading-tight mt-0.5">
                        Discover our international footprint.
                      </div>
                    </div>
                    <ArrowDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#045fc8] group-hover:translate-y-0.5 transition-all shrink-0 ml-2" />
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        {/* Contact Us Button: Standardized h-[42px] height */}
        <div className="hidden md:flex items-center">
          <Link
            href="/contact"
            className="h-[42px] px-5 bg-[#0066ff] hover:bg-[#0052cc] text-white rounded-full font-medium text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Mail className="w-4 h-4" />
            <span>Contact us</span>
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`md:hidden p-2 transition-colors ${isLightNav ? "text-slate-800 hover:text-black" : "text-white hover:text-slate-200"
            }`}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#031723] border-b border-white/10 px-5 py-6 overflow-x-hidden max-h-[calc(100dvh-80px)] overflow-y-auto"
          >
            <div className="flex flex-col gap-2 text-white text-base">
              {/* 1. Products Accordion */}
              <div className="border-b border-white/10 pb-2">
                <button
                  type="button"
                  onClick={() => toggleMobileDropdown("products")}
                  className="w-full flex items-center justify-between py-2.5 font-medium text-slate-100 hover:text-white transition-colors cursor-pointer text-left"
                >
                  <span className="text-base font-semibold">Products</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${mobileDropdown === "products" ? "rotate-180 text-[#0066ff]" : ""
                      }`}
                  />
                </button>

                <AnimatePresence>
                  {mobileDropdown === "products" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="pl-3 pr-1 py-1 flex flex-col gap-2.5 overflow-hidden"
                    >
                      <Link
                        href="/products/wea"
                        onClick={() => {
                          setMobileMenuOpen(false);
                          setMobileDropdown(null);
                        }}
                        className="py-1.5 flex flex-col text-slate-300 hover:text-white"
                      >
                        <span className="text-sm font-medium text-white">ResilBiz-AI WEA</span>
                        <span className="text-xs text-slate-400">Water, Energy &amp; Air Analytics</span>
                      </Link>

                      <Link
                        href="/products/eam"
                        onClick={() => {
                          setMobileMenuOpen(false);
                          setMobileDropdown(null);
                        }}
                        className="py-1.5 flex flex-col text-slate-300 hover:text-white"
                      >
                        <span className="text-sm font-medium text-white">ResilBiz-AI EAM</span>
                        <span className="text-xs text-slate-400">Enterprise Asset Management</span>
                      </Link>

                      <Link
                        href="/products/cbm"
                        onClick={() => {
                          setMobileMenuOpen(false);
                          setMobileDropdown(null);
                        }}
                        className="py-1.5 flex flex-col text-slate-300 hover:text-white"
                      >
                        <span className="text-sm font-medium text-white">ResilBiz-AI CBM</span>
                        <span className="text-xs text-slate-400">Condition-Based Monitoring</span>
                      </Link>

                      <Link
                        href="/products/oex"
                        onClick={() => {
                          setMobileMenuOpen(false);
                          setMobileDropdown(null);
                        }}
                        className="py-1.5 flex flex-col text-slate-300 hover:text-white"
                      >
                        <span className="text-sm font-medium text-white">ResilBiz-AI OEX</span>
                        <span className="text-xs text-slate-400">Operational Excellence &amp; Control</span>
                      </Link>

                      <Link
                        href="/products/growth"
                        onClick={() => {
                          setMobileMenuOpen(false);
                          setMobileDropdown(null);
                        }}
                        className="py-1.5 flex flex-col text-slate-300 hover:text-white"
                      >
                        <span className="text-sm font-medium text-white">ResilBiz-AI Growth</span>
                        <span className="text-xs text-slate-400">Multi-Tenant Infrastructure Scale</span>
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* 2. Solutions Accordion */}
              <div className="border-b border-white/10 pb-2">
                <button
                  type="button"
                  onClick={() => toggleMobileDropdown("solutions")}
                  className="w-full flex items-center justify-between py-2.5 font-medium text-slate-100 hover:text-white transition-colors cursor-pointer text-left"
                >
                  <span className="text-base font-semibold">Solutions</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${mobileDropdown === "solutions" ? "rotate-180 text-[#0066ff]" : ""
                      }`}
                  />
                </button>

                <AnimatePresence>
                  {mobileDropdown === "solutions" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="pl-3 pr-1 py-1 flex flex-col gap-2.5 overflow-hidden"
                    >
                      <Link
                        href="/capabilities"
                        onClick={() => {
                          setMobileMenuOpen(false);
                          setMobileDropdown(null);
                        }}
                        className="py-1.5 flex flex-col text-slate-300 hover:text-white"
                      >
                        <span className="text-sm font-medium text-white">Platform Capabilities</span>
                        <span className="text-xs text-slate-400">Hardware-Agnostic Telemetry &amp; Ingestion</span>
                      </Link>

                      <a
                        href="/#advantages"
                        onClick={() => {
                          setMobileMenuOpen(false);
                          setMobileDropdown(null);
                        }}
                        className="py-1.5 flex flex-col text-slate-300 hover:text-white"
                      >
                        <span className="text-sm font-medium text-white">Platform Advantages</span>
                        <span className="text-xs text-slate-400">Why Mission-Critical Sites Choose Us</span>
                      </a>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* 3. Company Accordion */}
              <div className="border-b border-white/10 pb-2">
                <button
                  type="button"
                  onClick={() => toggleMobileDropdown("company")}
                  className="w-full flex items-center justify-between py-2.5 font-medium text-slate-100 hover:text-white transition-colors cursor-pointer text-left"
                >
                  <span className="text-base font-semibold">Company</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${mobileDropdown === "company" ? "rotate-180 text-[#0066ff]" : ""
                      }`}
                  />
                </button>

                <AnimatePresence>
                  {mobileDropdown === "company" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="pl-3 pr-1 py-1 flex flex-col gap-2.5 overflow-hidden"
                    >
                      <Link
                        href="/about"
                        onClick={() => {
                          setMobileMenuOpen(false);
                          setMobileDropdown(null);
                        }}
                        className="py-1.5 flex flex-col text-slate-300 hover:text-white"
                      >
                        <span className="text-sm font-medium text-white">About InnoShri</span>
                        <span className="text-xs text-slate-400">Mission, Leadership &amp; Pune R&amp;D Centre</span>
                      </Link>

                      <Link
                        href="/case-studies"
                        onClick={() => {
                          setMobileMenuOpen(false);
                          setMobileDropdown(null);
                        }}
                        className="py-1.5 flex flex-col text-slate-300 hover:text-white"
                      >
                        <span className="text-sm font-medium text-white">Case Studies</span>
                        <span className="text-xs text-slate-400">Verified Enterprise Deployments &amp; ROI</span>
                      </Link>

                      <Link
                        href="/careers"
                        onClick={() => {
                          setMobileMenuOpen(false);
                          setMobileDropdown(null);
                        }}
                        className="py-1.5 flex flex-col text-slate-300 hover:text-white"
                      >
                        <span className="text-sm font-medium text-white">Careers</span>
                        <span className="text-xs text-slate-400">Join our engineering team</span>
                      </Link>

                      <a
                        href="/#deployments"
                        onClick={() => {
                          setMobileMenuOpen(false);
                          setMobileDropdown(null);
                        }}
                        className="py-1.5 flex flex-col text-slate-300 hover:text-white"
                      >
                        <span className="text-sm font-medium text-white">Our Deployment</span>
                        <span className="text-xs text-slate-400">Live operational sites</span>
                      </a>

                      <a
                        href="/#global"
                        onClick={() => {
                          setMobileMenuOpen(false);
                          setMobileDropdown(null);
                        }}
                        className="py-1.5 flex flex-col text-slate-300 hover:text-white"
                      >
                        <span className="text-sm font-medium text-white">Global Presence</span>
                        <span className="text-xs text-slate-400">International coverage</span>
                      </a>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* 4. Industries Direct Link */}
              <a
                href="/#industries"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setMobileDropdown(null);
                }}
                className="py-2.5 border-b border-white/10 text-base font-semibold hover:text-[#0066ff] transition-colors"
              >
                Industries
              </a>

              {/* 5. Contact Us Standardized Button */}
              <div className="pt-3">
                <Link
                  href="/contact"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setMobileDropdown(null);
                  }}
                  className="h-[42px] px-5 bg-[#0066ff] hover:bg-[#0052cc] text-white rounded-full font-medium text-sm flex items-center justify-center gap-2 transition-colors w-full cursor-pointer shadow-md"
                >
                  <Mail className="w-4 h-4" />
                  <span>Contact us</span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
