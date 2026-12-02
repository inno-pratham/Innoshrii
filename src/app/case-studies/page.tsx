import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { CASE_STUDIES } from "@/lib/caseStudiesData";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Case Studies & Client Deployments | InnoShri Technologies",
  description:
    "Explore proven enterprise deployments of ResilBiz-AI across hyperscale data centres, civil airports, smart cities, heavy industrial plants, and pharmaceutical facilities.",
};

const COMPARISONS = [
  {
    feature: "Alarm Detection",
    legacy: "Reactive threshold alarms trigger only AFTER thermal excursion or equipment damage occurs.",
    resilbiz: "Physics-informed AI forecasts anomalies weeks prior to mechanical or thermal breakdown.",
  },
  {
    feature: "System Integration",
    legacy: "Disjointed protocols (BACnet, Modbus, SNMP) trapped in vendor-locked proprietary software.",
    resilbiz: "Zero rip-and-replace: Non-invasive gateway taps ingest all protocols into one unified streaming pane.",
  },
  {
    feature: "Setpoint Tuning",
    legacy: "Manual chiller sequencing causing Delta-T syndrome and 15-25% wasted compressor power.",
    resilbiz: "Autonomous closed-loop supervisory control safely optimizing water, energy, and air in real time.",
  },
  {
    feature: "Audit & Compliance",
    legacy: "Manual paper and spreadsheet logging prone to omissions and delayed regulatory filing.",
    resilbiz: "Automated ISO 50001, ASHRAE, and US FDA 21 CFR Part 11 compliant digital audit reporting.",
  },
];

export default function CaseStudiesPage() {
  return (
    <div className="bg-[#031723] text-white min-h-screen">
      {/* 1. HERO HEADER WITH PERSPECTIVE INFRASTRUCTURE BG IMAGE */}
      <section className="relative pt-20 sm:pt-24 pb-8 sm:pb-10 border-b border-white/10 overflow-hidden">
        {/* Background infrastructure perspective image */}
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src="/assets/case-study-datacentre.jpg"
            alt="Hyperscale Data Centre Telemetry & Deployment Operations"
            fill
            className="object-cover opacity-30"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#031723]/60 via-[#031723]/80 to-[#031723]" />
        </div>

        <div className="max-w-4xl mx-auto px-6 text-center space-y-4 relative z-10">
          <span className="text-xs font-mono font-medium tracking-widest text-[#61aaff] uppercase font-inter">
            Field Deployments &amp; Case Studies
          </span>

          <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-bold tracking-tight text-white leading-[1.12] font-manrope">
            Real Facilities. Verified Metrics. Zero Unplanned Downtime.
          </h1>

          <p className="text-[#bac1ca] text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl mx-auto font-inter">
            Discover how mission-critical infrastructure operators deploy ResilBiz-AI to eliminate thermal outages, extend asset lifespan, and achieve quantifiable energy conservation.
          </p>
        </div>
      </section>

      {/* 2. CASE STUDIES - ALTERNATING CARDS (ONE CONTENT ON LEFT, NEXT ON RIGHT) */}
      <section className="py-10 sm:py-12 bg-[#020d18] border-b border-white/10">
        <div className="max-w-[1340px] mx-auto px-6 lg:px-8 space-y-6">
          {CASE_STUDIES.map((cs, idx) => {
            const isImageLeft = idx % 2 === 1;
            return (
              <article
                key={cs.id}
                className="relative rounded-lg overflow-hidden border border-white/10 bg-[#07131e]/90 hover:border-[#0066ff]/50 transition-all duration-300 group shadow-lg p-6 sm:p-8"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  {/* Image Column */}
                  <div className={`lg:col-span-5 ${isImageLeft ? "lg:order-1" : "lg:order-2"}`}>
                    <div className="relative w-full aspect-[16/11] rounded-md overflow-hidden bg-slate-900 border border-white/10 group-hover:border-[#0066ff]/40 transition-colors">
                      <Image
                        src={cs.heroImage}
                        alt={cs.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-all duration-700 opacity-90"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#031723]/70 via-transparent to-transparent pointer-events-none" />
                      <div className="absolute top-3 left-3">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-slate-950/80 backdrop-blur-md text-white border border-white/10">
                          {cs.sectorBadge}
                        </span>
                      </div>
                      <div className="absolute bottom-2.5 left-3 text-[11px] font-mono text-slate-200">
                        {cs.client} &bull; {cs.location}
                      </div>
                    </div>
                  </div>

                  {/* Content Column */}
                  <div className={`lg:col-span-7 flex flex-col justify-between gap-5 ${isImageLeft ? "lg:order-2" : "lg:order-1"}`}>
                    {/* Top Row: Sector Badge, Location & Modules */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-blue-500/10 text-[#61aaff] border border-blue-500/20">
                          {cs.sectorBadge}
                        </span>
                        <span className="text-xs font-mono text-slate-400">
                          {cs.client} &bull; {cs.location}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                        <span className="text-slate-500">Modules:</span>
                        <span className="text-white font-medium">{cs.productsUsed.join(", ")}</span>
                      </div>
                    </div>

                    {/* Middle: Title, Subtitle & Summary */}
                    <div className="space-y-2">
                      <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-snug font-manrope">
                        <Link href={`/case-studies/${cs.slug}`} className="hover:text-[#61aaff] transition-colors">
                          {cs.title}
                        </Link>
                      </h2>
                      <p className="text-[#61aaff] text-xs sm:text-sm font-medium font-inter">
                        {cs.subtitle}
                      </p>
                      <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-2xl font-inter">
                        {cs.summary}
                      </p>
                    </div>

                    {/* Bottom: Highlight Metric & Single-Line CTA Button */}
                    <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
                      <div>
                        <div className="text-2xl sm:text-3xl font-extrabold font-mono text-[#0066ff]">
                          {cs.primaryMetric.value}
                        </div>
                        <div className="text-xs text-slate-300 font-medium font-inter">
                          {cs.primaryMetric.label}
                        </div>
                      </div>

                      <Link
                        href={`/case-studies/${cs.slug}`}
                        className="h-8 px-4 bg-white/10 hover:bg-[#0066ff] text-white rounded-md text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer border border-white/10 whitespace-nowrap shrink-0 font-outfit"
                      >
                        <span>Read Case Study</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. OPERATIONAL COMPARISON - FULL WIDTH CLEAN WHITE BACKGROUND */}
      <section className="py-10 sm:py-12 bg-white text-slate-900 border-b border-slate-200">
        <div className="max-w-[1340px] mx-auto px-6 lg:px-8 space-y-6 sm:space-y-8">
          <div className="text-center space-y-3">
            <span className="text-xs font-mono font-bold tracking-widest text-[#0066ff] uppercase">
              Operational Comparison
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Legacy BMS Monitoring vs. ResilBiz-AI
            </h2>
            <p className="text-slate-600 text-sm max-w-xl mx-auto">
              How autonomous supervisory intelligence compares with traditional building management silos.
            </p>
          </div>

          <div className="border border-slate-200 rounded-md overflow-hidden bg-white shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-12 bg-slate-50 p-4 text-xs font-mono uppercase tracking-wider text-slate-600 border-b border-slate-200 font-semibold">
              <div className="md:col-span-3">Capability</div>
              <div className="md:col-span-4 mt-2 md:mt-0 text-slate-600">Legacy BMS Silos</div>
              <div className="md:col-span-5 mt-2 md:mt-0 text-[#0066ff]">ResilBiz-AI Platform</div>
            </div>

            <div className="divide-y divide-slate-100 text-xs sm:text-sm">
              {COMPARISONS.map((row, idx) => (
                <div key={idx} className="grid grid-cols-1 md:grid-cols-12 p-5 gap-3 hover:bg-slate-50/80 transition-colors">
                  <div className="md:col-span-3 font-semibold text-slate-900 font-mono text-xs">
                    {row.feature}
                  </div>
                  <div className="md:col-span-4 text-slate-600 text-xs sm:text-[13px] leading-relaxed">
                    {row.legacy}
                  </div>
                  <div className="md:col-span-5 text-slate-900 text-xs sm:text-[13px] leading-relaxed font-medium flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#0066ff] shrink-0 mt-0.5" />
                    <span>{row.resilbiz}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. BOTTOM CONSULTATION CTA */}
      <section className="py-10 sm:py-12 bg-[#031723] text-white text-center">
        <div className="max-w-2xl mx-auto px-6 space-y-6">
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
            Evaluate Your Facility's Quantifiable Energy Payback
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Connect directly with an InnoShri enterprise solutions architect to model your site's telemetry topology and simulate your potential PUE/KW reduction.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="h-[42px] px-6 bg-[#0066ff] hover:bg-[#0052cc] text-white rounded-full font-medium text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-md"
            >
              <span>Request Facility Assessment</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
