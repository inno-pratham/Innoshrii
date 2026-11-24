"use client";

import Link from "next/link";
import Image from "next/image";
import { Calendar } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative bg-[#031723] text-white overflow-hidden pt-28 sm:pt-32 pb-4">
      {/* Background Skyscraper perspective image from Figma */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bg-[#031723] inset-0" />
        <Image
          src="/assets/hero-buildings.png"
          alt="Infrastructure Background"
          fill
          className="object-cover opacity-35"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(3,23,35,0.4)] via-[rgba(3,23,35,0.7)] to-[#031723]" />
      </div>

      <div className="max-w-[1440px] mx-auto px-6 lg:px-16 relative z-10 flex flex-col items-center text-center">
        {/* Pill Tagline */}
        <div className="inline-flex items-center justify-center px-6 py-2 rounded-full border border-[#e2e5e8]/60 text-[#e2e5e8] text-sm sm:text-base mb-6 backdrop-blur-sm">
          <span>Trusted by leading enterprises</span>
        </div>

        {/* Title */}
        <h1 className="text-4xl sm:text-6xl lg:text-[70px] font-bold  text-white tracking-tight leading-[1.1] max-w-[1100px] mb-5">
          AI-Powered Intelligence for Critical Infrastructure
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-xl text-[#bac1ca] max-w-[880px] font-medium leading-relaxed mb-8">
          Monitor energy, optimize operations, predict asset issues, and improve sustainability — all in one platform.
        </p>

        {/* Schedule a demo Button: Standardized h-[42px] height matching Navbar Contact us */}
        <Link
          href="/contact"
          className="h-[42px] px-5 bg-[#0066ff] hover:bg-[#0052cc] text-white rounded-full font-medium text-sm inline-flex items-center justify-center gap-2 transition-colors mb-10 cursor-pointer"
        >
          <Calendar className="w-4 h-4" />
          <span>Schedule a demo</span>
        </Link>

        {/* POWERED BY ResilBiz-AI */}
        <div className="flex flex-col items-center gap-1.5">
          <span className="text-[11px] sm:text-xs font-semibold tracking-widest text-[#dde0e3] uppercase">
            POWERED BY
          </span>
          <div className="flex items-center gap-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
            <span className="bg-gradient-to-r from-[#00d2ff] via-[#4ba6ff] to-[#61aaff] bg-clip-text text-transparent ">
              ResilBiz-AI
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#818b98] font-medium">
            A unified intelligence platform for smarter enterprise operations.
          </p>
        </div>
      </div>
    </section>
  );
}
