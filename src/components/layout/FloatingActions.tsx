"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { ArrowUp } from "lucide-react";

export default function FloatingActions() {
  const pathname = usePathname();
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTopBtn(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Do not render floating widgets inside the admin portal
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <aside
      aria-label="Quick Actions"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-center gap-2.5 select-none pointer-events-auto"
    >
      {/* Scroll to Top Button (Smooth Fade & Slide) */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        className={`w-10 h-10 rounded-full bg-[#07131e]/90 hover:bg-[#0066ff] text-white border border-white/20 shadow-xl backdrop-blur-md flex items-center justify-center transition-all duration-300 cursor-pointer group hover:scale-105 active:scale-95 ${
          showTopBtn
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <ArrowUp className="w-4 h-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
        {/* Tooltip */}
        <span className="absolute right-12 bg-slate-900 text-white text-[11px] font-medium py-1 px-2.5 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-md pointer-events-none border border-slate-700 font-sans">
          Back to top
        </span>
      </button>

      {/* Floating WhatsApp Action */}
      <a
        href="https://wa.me/919876543210?text=Hello%20InnoShri%20Team%2C%20I%20would%20like%20to%20learn%20more%20about%20ResilBiz-AI%20solutions."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with InnoShri on WhatsApp"
        className="relative w-12 h-12 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white flex items-center justify-center shadow-[0_4px_20px_rgba(37,211,102,0.4)] hover:shadow-[0_6px_24px_rgba(37,211,102,0.6)] transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer group"
      >
        {/* WhatsApp Official Vector Logo */}
        <svg
          className="w-6 h-6 fill-current"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M17.472 14.382c-.301-.15-1.78-.879-2.056-.98-.276-.1-.476-.15-.677.15-.2.301-.777.98-.953 1.18-.175.2-.351.226-.652.075-.301-.15-1.272-.469-2.423-1.496-.895-.798-1.5-1.783-1.676-2.084-.175-.301-.019-.464.132-.614.135-.135.301-.351.451-.527.151-.175.201-.301.301-.502.1-.2.05-.376-.025-.526-.075-.15-.677-1.632-.928-2.235-.245-.587-.494-.508-.677-.517-.176-.01-.376-.01-.577-.01-.201 0-.527.075-.803.376-.276.301-1.054 1.03-1.054 2.511s1.079 2.912 1.23 3.113c.15.201 2.122 3.24 5.141 4.544.718.31 1.279.495 1.716.634.721.23 1.378.197 1.897.12.578-.087 1.78-.727 2.03-1.43.251-.703.251-1.305.176-1.43-.076-.126-.276-.201-.577-.352z" />
          <path d="M12 0C5.373 0 0 5.373 0 12c0 2.115.549 4.103 1.512 5.831L.429 23.084l5.376-1.411A11.936 11.936 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.84c-1.847 0-3.578-.49-5.075-1.344l-.364-.208-3.766.988 1.006-3.67-.23-.366A9.814 9.814 0 012.16 12c0-5.426 4.414-9.84 9.84-9.84s9.84 4.414 9.84 9.84-4.414 9.84-9.84 9.84z" />
        </svg>

        {/* Pulse Indicator */}
        <span className="absolute top-0 right-0 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 border-2 border-white" />
        </span>

        {/* Tooltip */}
        <span className="absolute right-14 bg-slate-900 text-white text-[11px] font-medium py-1.5 px-3 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-lg pointer-events-none border border-slate-700 font-sans flex items-center gap-1.5">
          <span>Chat with us on WhatsApp</span>
        </span>
      </a>
    </aside>
  );
}
