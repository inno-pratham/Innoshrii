import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CAPABILITIES } from "@/lib/capabilitiesData";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Database,
  Layers,
  Network,
  ShieldCheck,
  Zap,
} from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return CAPABILITIES.map((c) => ({
    slug: c.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cap = CAPABILITIES.find((item) => item.slug === slug);
  if (!cap) return { title: "Capability Not Found | InnoShri" };

  return {
    title: `${cap.title} | ResilBiz-AI Architecture`,
    description: cap.shortDesc,
  };
}

export default async function CapabilityDetailPage({ params }: Props) {
  const { slug } = await params;
  const cap = CAPABILITIES.find((item) => item.slug === slug);

  if (!cap) {
    notFound();
  }

  const otherCapabilities = CAPABILITIES.filter((c) => c.slug !== cap.slug).slice(0, 2);

  return (
    <div className="bg-[#031723] text-white min-h-screen">
      {/* 1. HERO SECTION WITH IMAGE IN BACKGROUND & ARCHITECTURE HUD */}
      <section className="relative pt-20 sm:pt-24 pb-8 sm:pb-10 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src={cap.image}
            alt={cap.title}
            fill
            className="object-cover opacity-25 mix-blend-luminosity"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#031723] via-[#031723]/95 to-[#031723]/80" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#031723] via-transparent to-[#031723]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_80%_20%,rgba(0,102,255,0.2),transparent)]" />
        </div>

        {/* Ambient Grid Accent */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

        <div className="max-w-[1240px] mx-auto px-6 lg:px-8 relative z-10">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-slate-400 mb-6 font-mono font-inter">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <Link href="/capabilities" className="hover:text-white transition-colors">
              Capabilities
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <span className="text-[#61aaff] truncate max-w-xs">{cap.title}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left 7 Cols: Title & Overview */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#e2e5e8]/60 text-[#e2e5e8] text-xs font-inter mb-1 backdrop-blur-sm">
                <Layers className="w-3.5 h-3.5 text-[#61aaff]" />
                <span>Architectural Specification &bull; Core Engine</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-bold tracking-tight text-white leading-[1.12] font-manrope">
                {cap.title}
              </h1>

              <p className="text-[#61aaff] text-base sm:text-lg font-medium leading-snug font-inter">
                {cap.heroHeadline}
              </p>

              <p className="text-[#bac1ca] text-sm sm:text-base leading-relaxed font-inter">
                {cap.heroDescription}
              </p>

              {/* Tags Cloud */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                {cap.tags.map((t, idx) => (
                  <span
                    key={idx}
                    className="text-xs font-mono px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Right 5 Cols: Architecture HUD Panel */}
            <div className="lg:col-span-5">
              <div className="bg-[#07131e]/90 backdrop-blur-md border border-white/15 rounded-md p-6 shadow-[0_12px_40px_rgba(0,0,0,0.6)] space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    <span>Engine Runtime Specs</span>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/10 text-[#61aaff] border border-blue-500/20">
                    Active Module
                  </span>
                </div>

                <div className="space-y-3 font-mono text-xs">
                  <div className="flex flex-wrap justify-between gap-2 py-1 border-b border-white/5">
                    <span className="text-slate-400">Execution Layer:</span>
                    <span className="text-[#61aaff] font-bold text-right">Edge &bull; Air-Gapped Micro-Gateway</span>
                  </div>
                  <div className="flex flex-wrap justify-between gap-2 py-1 border-b border-white/5">
                    <span className="text-slate-400">Security Standard:</span>
                    <span className="text-slate-200 text-right">TLS 1.3 / mTLS Cryptographic Bus</span>
                  </div>
                  <div className="flex flex-wrap justify-between gap-2 py-1 border-b border-white/5">
                    <span className="text-slate-400">Interlock Fail-Safe:</span>
                    <span className="text-emerald-400 font-bold text-right">Hardware Dead-Man Override</span>
                  </div>
                  <div className="flex flex-wrap justify-between gap-2 py-1">
                    <span className="text-slate-400">Audit Compliance:</span>
                    <span className="text-slate-200 text-right">ISO 50001 &bull; 21 CFR Part 11</span>
                  </div>
                </div>

                <div className="pt-2">
                  <div className="text-[11px] font-mono text-slate-400 mb-2">Validated Protocols:</div>
                  <div className="flex flex-wrap gap-1.5">
                    {cap.protocolsAndStandards.slice(0, 4).map((p, idx) => (
                      <span
                        key={idx}
                        className="text-[11px] font-mono px-2.5 py-1 rounded bg-white/5 text-slate-300 border border-white/10"
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THREE OPERATIONAL HUD BENEFIT TILES - CLEAN WHITE BACKGROUND SECTION */}
      <section className="py-8 sm:py-10 bg-white text-slate-900 border-b border-slate-200">
        <div className="max-w-[1240px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {cap.operationalBenefits.map((b, i) => (
              <div
                key={i}
                className="p-6 rounded-md bg-slate-50 border border-slate-200 shadow-2xs space-y-2 hover:border-[#0066ff]/40 transition-colors"
              >
                <div className="text-3xl sm:text-4xl font-extrabold text-[#0066ff] font-mono">
                  {b.metric}
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-900 mt-1">
                  {b.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. MAIN ARCHITECTURE BREAKDOWN */}
      <section className="py-10 sm:py-14 bg-[#031723]">
        <div className="max-w-[1240px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Left 8 Cols: Deep Technical Specifications */}
            <div className="lg:col-span-8 space-y-10">
              {/* Feature Image Banner */}
              <div className="relative w-full h-[320px] sm:h-[420px] rounded-md overflow-hidden border border-white/10 shadow-2xl">
                <Image
                  src={cap.image}
                  alt={cap.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#031723] via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-4 left-6">
                  <span className="text-xs font-mono text-slate-300 bg-slate-900/80 px-3 py-1.5 rounded border border-white/10 backdrop-blur-md">
                    System Architecture Schema &bull; ResilBiz-AI
                  </span>
                </div>
              </div>

              {/* Core Feature Breakdown */}
              <div className="space-y-6">
                <div>
                  <span className="text-xs font-mono font-bold text-[#61aaff] uppercase tracking-wider">
                    Technical Modules
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
                    Key Architectural Modules
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {cap.keyFeatures.map((kf, i) => (
                    <div
                      key={i}
                      className="p-6 rounded-md bg-[#07131e] border border-white/10 hover:border-blue-500/40 transition-colors space-y-3"
                    >
                      <div className="w-8 h-8 rounded bg-blue-500/10 text-[#61aaff] border border-blue-500/20 flex items-center justify-center">
                        <Cpu className="w-4 h-4" />
                      </div>
                      <h3 className="font-bold text-white text-base">{kf.title}</h3>
                      <p className="text-xs text-slate-400 leading-relaxed">{kf.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Execution Pipeline */}
              <div className="space-y-6">
                <div>
                  <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
                    Runtime Flow
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
                    Execution &amp; Telemetry Pipeline
                  </h2>
                </div>

                <div className="space-y-4">
                  {cap.architectureSteps.map((step, i) => (
                    <div
                      key={i}
                      className="p-6 rounded-md bg-white/5 border border-white/10 flex items-start gap-4"
                    >
                      <div className="w-2 h-2 rounded-full bg-[#61aaff] mt-2 shrink-0 shadow-[0_0_8px_rgba(97,170,255,0.6)]" />
                      <div className="space-y-1">
                        <h3 className="font-bold text-white text-base">{step.step}</h3>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Protocols & Standards Full Roster */}
              <div className="space-y-6">
                <div>
                  <span className="text-xs font-mono font-bold text-[#61aaff] uppercase tracking-wider">
                    Interoperability Matrix
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
                    Supported Protocols &amp; Standards
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {cap.protocolsAndStandards.map((proto, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-md bg-white/5 border border-white/10 flex items-center gap-3 text-xs font-mono text-slate-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{proto}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right 4 Cols: Sticky Specification Summary & Action Card */}
            <div className="lg:col-span-4 space-y-6">
              <div className="sticky top-28 space-y-6">
                {/* Specification Summary Card */}
                <div className="p-6 rounded-md bg-[#07131e] border border-white/10 space-y-4 shadow-xl">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-white flex items-center gap-2">
                    <Database className="w-4 h-4 text-[#61aaff]" />
                    <span>Engine Specifications</span>
                  </h3>
                  <div className="text-xs space-y-3 font-mono text-slate-300">
                    <div>
                      <span className="text-slate-400 block text-[11px]">Primary Function:</span>
                      <span className="text-white font-semibold">{cap.title}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[11px]">Architecture Scope:</span>
                      <span className="text-white font-semibold">Multi-facility Edge &amp; Cloud</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[11px]">Fail-Safe Mode:</span>
                      <span className="text-emerald-400 font-bold">100% Autonomous Fallback</span>
                    </div>
                  </div>
                </div>

                {/* Consultation Card */}
                <div className="p-6 rounded-md bg-gradient-to-br from-[#0066ff]/20 to-[#031723] border border-[#0066ff]/30 text-center space-y-4">
                  <h3 className="text-base font-bold text-white">
                    Need To Verify Compatibility With Your BMS?
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Our solutions engineers will evaluate your register map or points list in a dedicated sandbox session.
                  </p>
                  <Link
                    href="/contact"
                    className="h-10 px-5 bg-[#0066ff] hover:bg-[#0052cc] text-white rounded-md font-medium text-xs inline-flex items-center justify-center gap-2 transition-colors cursor-pointer w-full shadow-md whitespace-nowrap shrink-0"
                  >
                    <span>Request Architecture Call</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. OTHER RELATED ARCHITECTURAL PILLARS */}
      <section className="py-10 sm:py-12 bg-[#020d18] border-t border-white/10">
        <div className="max-w-[1240px] mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-xs font-mono font-bold text-[#61aaff] uppercase tracking-wider">
                Platform Architecture
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
                Explore Other Platform Capabilities
              </h2>
            </div>
            <Link
              href="/capabilities"
              className="text-xs font-mono text-[#61aaff] hover:text-white transition-colors flex items-center gap-1 whitespace-nowrap shrink-0"
            >
              <span>View all 4 pillars</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherCapabilities.map((c) => (
              <div
                key={c.id}
                className="p-6 rounded-md bg-[#07131e] border border-white/10 hover:border-blue-500/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    <Link href={`/capabilities/${c.slug}`} className="hover:text-[#61aaff] transition-colors">
                      {c.title}
                    </Link>
                  </h3>
                  <p className="text-xs text-slate-400 line-clamp-2 mb-4">{c.shortDesc}</p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <div className="text-xs font-mono font-bold text-emerald-400">
                    {c.operationalBenefits[0]?.metric} {c.operationalBenefits[0]?.label}
                  </div>
                  <Link
                    href={`/capabilities/${c.slug}`}
                    className="text-xs font-semibold text-[#61aaff] hover:text-white transition-colors flex items-center gap-1 whitespace-nowrap shrink-0"
                  >
                    <span>Read specification</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
