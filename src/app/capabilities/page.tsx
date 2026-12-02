import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { CAPABILITIES } from "@/lib/capabilitiesData";
import { ArrowRight, Network } from "lucide-react";

export const metadata: Metadata = {
  title: "Platform Capabilities | ResilBiz-AI Infrastructure Platform",
  description:
    "Explore the architectural capabilities of ResilBiz-AI: Unified Integration, AI & Predictive Intelligence, Real-Time Visibility, and Closed-Loop Automation.",
};

const PROTOCOL_MATRIX = [
  { protocol: "BACnet/IP (ANSI/ASHRAE 135)", type: "Building Automation", latency: "< 50ms", mode: "Read / Write Bi-Directional" },
  { protocol: "Modbus RTU & TCP (RS-485)", type: "Industrial Power & Meters", latency: "< 20ms", mode: "High-Speed Polling" },
  { protocol: "OPC Unified Architecture (IEC 62541)", type: "SCADA & Industrial PLCs", latency: "< 35ms", mode: "Event-Driven & Polling" },
  { protocol: "MQTT v3.1.1 / v5.0 (TLS 1.3)", type: "Distributed IoT Edge", latency: "< 15ms", mode: "Lightweight Publish/Subscribe" },
  { protocol: "SNMP v2c / v3", type: "IT & Data Centre PDUs", latency: "< 50ms", mode: "Trap & Polling Telemetry" },
  { protocol: "RESTful Webhooks & gRPC", type: "ERP & CMMS Integration", latency: "< 100ms", mode: "Enterprise Cloud Sync" },
];

export default function CapabilitiesPage() {
  return (
    <div className="bg-[#031723] text-white min-h-screen">
      {/* 1. HERO HEADER WITH PERSPECTIVE INFRASTRUCTURE BG IMAGE */}
      <section className="relative pt-20 sm:pt-24 pb-8 sm:pb-10 border-b border-white/10 overflow-hidden">
        {/* Background infrastructure perspective image */}
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src="/assets/capabilities-highway.png"
            alt="Infrastructure Architecture & Telemetry Grid"
            fill
            className="object-cover opacity-30"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#031723]/60 via-[#031723]/80 to-[#031723]" />
        </div>

        <div className="max-w-4xl mx-auto px-6 text-center space-y-4 relative z-10">
          <span className="text-xs font-mono font-medium tracking-widest text-[#61aaff] uppercase font-inter">
            Platform Capabilities &amp; Architecture
          </span>

          <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-bold tracking-tight text-white leading-[1.12] font-manrope">
            Hardware-Agnostic Intelligence for Critical Facilities
          </h1>

          <p className="text-[#bac1ca] text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl mx-auto font-inter">
            From raw protocol sensor ingestion to autonomous closed-loop supervisory control, explore how ResilBiz-AI transforms mission-critical facilities without rip-and-replace retrofits.
          </p>

          {/* Quick jump navigation pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2 text-xs font-mono">
            {CAPABILITIES.map((c) => (
              <a
                key={c.id}
                href={`#${c.id}`}
                className="px-4 py-2 bg-white/5 hover:bg-[#0066ff] border border-white/10 rounded-full transition-all text-slate-300 hover:text-white cursor-pointer"
              >
                {c.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 2. THE CAPABILITIES - ALTERNATING CARDS (ONE CONTENT ON LEFT, NEXT ON RIGHT) */}
      <section className="py-10 sm:py-12 bg-[#020d18] border-b border-white/10">
        <div className="max-w-[1340px] mx-auto px-6 lg:px-8 space-y-6">
          {CAPABILITIES.map((cap, idx) => {
            const isImageLeft = idx % 2 === 1;
            return (
              <article
                key={cap.id}
                id={cap.id}
                className="relative scroll-mt-32 rounded-lg overflow-hidden border border-white/10 bg-[#07131e]/90 hover:border-[#0066ff]/50 transition-all duration-300 group shadow-lg p-6 sm:p-8"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  {/* Image Column */}
                  <div className={`lg:col-span-5 ${isImageLeft ? "lg:order-1" : "lg:order-2"}`}>
                    <div className="relative w-full aspect-[16/11] rounded-md overflow-hidden bg-slate-900 border border-white/10 group-hover:border-[#0066ff]/40 transition-colors">
                      <Image
                        src={cap.image}
                        alt={cap.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-all duration-700 opacity-90"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#031723]/60 via-transparent to-transparent pointer-events-none" />
                    </div>
                  </div>

                  {/* Content Column */}
                  <div className={`lg:col-span-7 flex flex-col justify-between gap-5 ${isImageLeft ? "lg:order-2" : "lg:order-1"}`}>
                    {/* Top Row: Tags & CTA Button */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {cap.tags.slice(0, 3).map((t, tIdx) => (
                          <span
                            key={tIdx}
                            className="text-[10px] font-mono text-slate-300 bg-white/5 border border-white/10 px-2.5 py-0.5 rounded"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <Link
                        href={`/capabilities/${cap.slug}`}
                        className="h-8 px-3.5 bg-white/10 hover:bg-[#0066ff] text-white rounded-md text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer border border-white/10 whitespace-nowrap shrink-0 font-outfit"
                      >
                        <span>Explore Specification</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>

                    {/* Title & Description */}
                    <div className="space-y-1.5">
                      <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-snug font-manrope">
                        <Link href={`/capabilities/${cap.slug}`} className="hover:text-[#61aaff] transition-colors">
                          {cap.title}
                        </Link>
                      </h2>
                      <p className="text-[#61aaff] text-xs sm:text-sm font-medium font-inter">
                        {cap.heroHeadline}
                      </p>
                      <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-2xl pt-1 font-inter">
                        {cap.heroDescription}
                      </p>
                    </div>

                    {/* Bottom Row: Metrics & Standards */}
                    <div className="pt-3 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                        {cap.operationalBenefits.map((b, bIdx) => (
                          <div key={bIdx} className="space-y-0.5">
                            <div className="text-lg sm:text-xl font-extrabold text-white font-mono">
                              {b.metric}
                            </div>
                            <div className="text-[11px] text-slate-400 leading-tight font-inter">
                              {b.label}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5 sm:justify-end">
                        <span className="text-[10px] font-mono text-slate-500 mr-1">Standards:</span>
                        {cap.protocolsAndStandards.slice(0, 3).map((proto, pIdx) => (
                          <span
                            key={pIdx}
                            className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-slate-300 border border-white/10"
                          >
                            {proto}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. MULTI-PROTOCOL COMPATIBILITY MATRIX - FULL WIDTH CLEAN WHITE BACKGROUND */}
      <section className="py-10 sm:py-12 bg-white text-slate-900 border-b border-slate-200">
        <div className="max-w-[1340px] mx-auto px-6 lg:px-8 space-y-6 sm:space-y-8">
          <div className="text-center space-y-3">
            <span className="text-xs font-mono font-bold tracking-widest text-[#0066ff] uppercase">
              Interoperability
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Industrial &amp; Facility Protocol Compatibility
            </h2>
            <p className="text-slate-600 text-sm max-w-xl mx-auto">
              Non-invasive integration with every major building management system and industrial controller.
            </p>
          </div>

          <div className="overflow-x-auto rounded-md border border-slate-200 bg-white shadow-sm">
            <table className="w-full text-left text-xs font-mono">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase tracking-wider">
                <tr>
                  <th className="py-3.5 px-5 font-semibold">Protocol</th>
                  <th className="py-3.5 px-5 font-semibold">Subsystem Category</th>
                  <th className="py-3.5 px-5 font-semibold">Latency</th>
                  <th className="py-3.5 px-5 font-semibold">Capability</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {PROTOCOL_MATRIX.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-5 text-slate-900 font-bold flex items-center gap-2">
                      <Network className="w-3.5 h-3.5 text-[#0066ff]" />
                      <span>{row.protocol}</span>
                    </td>
                    <td className="py-3.5 px-5 text-slate-500">{row.type}</td>
                    <td className="py-3.5 px-5 text-emerald-600 font-bold">{row.latency}</td>
                    <td className="py-3.5 px-5 text-slate-800">{row.mode}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. BOTTOM CONSULTATION CTA */}
      <section className="py-10 sm:py-12 bg-[#031723] text-white text-center">
        <div className="max-w-2xl mx-auto px-6 space-y-6">
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
            Verify Compatibility With Your Facility Infrastructure
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Our systems engineering team can evaluate your BACnet points list or historical Modbus register map in a dedicated sandbox session.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="h-[42px] px-6 bg-[#0066ff] hover:bg-[#0052cc] text-white rounded-full font-medium text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-md"
            >
              <span>Request Protocol Sandbox Session</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
