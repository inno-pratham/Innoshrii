"use client";

import Link from "next/link";
import Image from "next/image";
import { Calendar } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative bg-[#031723] text-white overflow-hidden pt-20 sm:pt-24 pb-12 sm:pb-16">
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
        <div className="inline-flex items-center justify-center px-4 py-1 sm:py-1.5 rounded-full border border-[#e2e5e8]/60 text-[#e2e5e8] text-xs sm:text-sm mb-4 backdrop-blur-sm">
          <span>Trusted by leading enterprises</span>
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-bold text-white tracking-tight leading-[1.12] max-w-[1000px] mb-3.5 font-manrope">
          AI-Powered Intelligence for Critical Infrastructure
        </h1>

        {/* Subtitle */}
        <p className="text-sm sm:text-base lg:text-lg text-[#bac1ca] max-w-[760px] font-medium leading-relaxed mb-6 font-inter">
          Monitor energy, optimize operations, predict asset issues, and improve sustainability — all in one platform.
        </p>

        {/* Schedule a demo Button */}
        <Link
          href="/contact"
          className="h-[40px] px-6 bg-[#0066ff] hover:bg-[#0052cc] text-white rounded-full font-medium text-sm inline-flex items-center justify-center gap-2 transition-colors mb-6 cursor-pointer font-outfit shadow-sm"
        >
          <Calendar className="w-4 h-4" />
          <span>Schedule a demo</span>
        </Link>

        {/* POWERED BY ResilBiz-AI */}
        <div className="flex flex-col items-center gap-1">
          <span className="text-[10px] sm:text-[11px] font-semibold tracking-widest text-[#dde0e3] uppercase">
            POWERED BY
          </span>
          <div className="flex items-center gap-0.5 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
            <span className="text-[#00c2ff]">Resil</span>
            <span className="text-[#2b83ff]">Biz-AI</span>
          </div>
          <p className="text-xs sm:text-sm text-[#818b98] font-medium">
            A unified intelligence platform for smarter enterprise operations.
          </p>
        </div>
      </div>
    </section>
  );
}
