import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck,
  Cpu,
  Layers,
  MapPin,
  Zap,
  ArrowRight,
} from "lucide-react";
import contentJson from "@/data/content.json";

export const metadata: Metadata = {
  title: "About Us | InnoShri Technologies",
  description:
    "Learn about InnoShri Technologies, our mission to pioneer physics-informed AI for critical infrastructure and our engineering R&D centre in Pune, India.",
};

const VALUE_ICONS = [Cpu, Layers, ShieldCheck, Zap];

export default function AboutPage() {
  const { aboutPage } = contentJson;

  return (
    <div className="bg-[#031723] text-white min-h-screen">
      {/* 1. HERO SECTION WITH INFRASTRUCTURE BG IMAGE */}
      <section className="relative pt-20 sm:pt-24 pb-8 sm:pb-10 overflow-hidden border-b border-white/10">
        {/* Background perspective infrastructure image */}
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src="/assets/wea-smart-building.png"
            alt="InnoShri Infrastructure Engineering Facility"
            fill
            className="object-cover opacity-30"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#031723]/60 via-[#031723]/80 to-[#031723]" />
        </div>

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10 space-y-4">
          <span className="text-xs font-mono font-medium tracking-widest text-[#61aaff] uppercase font-inter">
            About InnoShri Technologies
          </span>

          <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-bold tracking-tight text-white leading-[1.12] font-manrope">
            Engineering Physics-Informed Intelligence for Mission-Critical Infrastructure
          </h1>

          <p className="text-[#bac1ca] text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl mx-auto font-inter">
            We bridge the gap between legacy operational technology (BMS/SCADA) and modern edge AI to eliminate unplanned outages, slash carbon footprints, and automate facility efficiency.
          </p>

          {/* Clean Metric Counters */}
          <div className="pt-6 grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-white/10 text-center">
            {aboutPage.stats.map((st, i) => (
              <div key={i} className="space-y-1">
                <div className="text-2xl sm:text-3xl font-extrabold font-mono text-white">
                  {st.value}
                </div>
                <div className="text-xs text-slate-400 font-inter leading-tight">
                  {st.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. OUR MISSION & PHILOSOPHY - CLEAN FULL WIDTH WHITE BACKGROUND SECTION */}
      <section className="py-10 sm:py-12 border-b border-slate-200 bg-white text-slate-900">
        <div className="max-w-[1340px] mx-auto px-6 lg:px-8 space-y-6 text-center">
          <span className="text-xs font-mono font-bold tracking-widest text-[#0066ff] uppercase">
            Our Purpose
          </span>

          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900">
            {aboutPage.mission.title}
          </h2>

          <p className="text-slate-700 text-base sm:text-lg leading-relaxed text-left sm:text-center font-sans">
            {aboutPage.mission.statement}
          </p>
        </div>
      </section>

      {/* 3. PUNE R&D CENTRE - DEEP TECH ENGINEERING FACILITY (FULL WIDTH) */}
      <section className="py-10 sm:py-12 border-b border-white/10 bg-[#031723] text-white">
        <div className="max-w-[1340px] mx-auto px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-3">
            <span className="text-xs font-mono font-medium tracking-widest text-[#61aaff] uppercase">
              Deep-Tech Engineering Facility
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
              {aboutPage.lab.title}
            </h2>
            <div className="flex items-center justify-center gap-1.5 text-xs text-slate-400 font-mono">
              <MapPin className="w-3.5 h-3.5 text-[#61aaff]" />
              <span>{aboutPage.lab.location}</span>
            </div>
          </div>

          <div className="p-8 sm:p-10 rounded-md bg-[#07131e] border border-white/10 text-slate-300 text-sm sm:text-base leading-relaxed space-y-4">
            <p>{aboutPage.lab.description}</p>
            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-slate-400">
              <div className="flex flex-wrap gap-2">
                <span className="px-2.5 py-1 rounded bg-white/5 border border-white/5 text-slate-300">BACnet/Modbus Taps</span>
                <span className="px-2.5 py-1 rounded bg-white/5 border border-white/5 text-slate-300">Thermodynamic Simulation</span>
                <span className="px-2.5 py-1 rounded bg-white/5 border border-white/5 text-slate-300">Air-Gapped Testbeds</span>
              </div>
              <Link href="/contact" className="text-[#61aaff] hover:text-white transition-colors inline-flex items-center gap-1 font-semibold">
                <span>Request Facility Visit</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. GUIDING ENGINEERING PRINCIPLES - FULL WIDTH CLEAN WHITE BACKGROUND */}
      <section className="py-10 sm:py-12 border-b border-slate-200 bg-white text-slate-900">
        <div className="max-w-[1340px] mx-auto px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-mono font-bold tracking-widest text-[#0066ff] uppercase">
              Architectural Values
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Guiding Engineering Principles
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {aboutPage.values.map((v, i) => {
              const Icon = VALUE_ICONS[i % VALUE_ICONS.length];
              return (
                <div
                  key={i}
                  className="p-8 rounded-md bg-slate-50 border border-slate-200 hover:border-[#0066ff]/40 transition-colors space-y-3 shadow-2xs"
                >
                  <div className="w-10 h-10 rounded-md bg-blue-50 border border-blue-100 text-[#0066ff] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{v.title}</h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">{v.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. BOTTOM CALL TO ACTION */}
      <section className="py-10 sm:py-12 bg-[#031723] text-white text-center">
        <div className="max-w-2xl mx-auto px-6 space-y-6">
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
            Partner With InnoShri's Engineering Team
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Speak directly with our solutions architects to assess non-invasive brownfield integration and AI supervisory control for your facility.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/contact"
              className="h-[42px] px-6 bg-[#0066ff] hover:bg-[#0052cc] text-white rounded-full font-medium text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>Schedule Architecture Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/careers"
              className="h-[42px] px-6 bg-white/10 hover:bg-white/15 text-white rounded-full font-medium text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer border border-white/10"
            >
              <span>Explore Careers</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
