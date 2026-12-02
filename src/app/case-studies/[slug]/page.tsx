import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CASE_STUDIES } from "@/lib/caseStudiesData";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Layers,
  MapPin,
  Quote,
  AlertCircle,
} from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return CASE_STUDIES.map((cs) => ({
    slug: cs.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cs = CASE_STUDIES.find((item) => item.slug === slug);
  if (!cs) return { title: "Case Study Not Found | InnoShri" };

  return {
    title: `${cs.title} | InnoShri Case Study`,
    description: cs.summary,
  };
}

export default async function CaseStudyDetailPage({ params }: Props) {
  const { slug } = await params;
  const cs = CASE_STUDIES.find((item) => item.slug === slug);

  if (!cs) {
    notFound();
  }

  const otherStudies = CASE_STUDIES.filter((item) => item.slug !== cs.slug).slice(0, 2);

  return (
    <div className="bg-[#031723] text-white min-h-screen">
      {/* 1. HERO SECTION - FULL WIDTH WITH FACILITY BACKGROUND IMAGE */}
      <section className="relative pt-20 sm:pt-24 pb-8 sm:pb-10 border-b border-white/10 overflow-hidden">
        {/* Ambient Facility Background Image */}
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src={cs.heroImage}
            alt={cs.title}
            fill
            className="object-cover opacity-25"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#031723]/60 via-[#031723]/80 to-[#031723]" />
        </div>

        <div className="max-w-[1340px] mx-auto px-6 lg:px-8 space-y-4 relative z-10">
          {/* Breadcrumb Navigation */}
          <div className="flex items-center gap-2 text-xs text-slate-400 font-mono font-inter">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <Link href="/case-studies" className="hover:text-white transition-colors">
              Case Studies
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <span className="text-[#61aaff] truncate">{cs.sectorBadge}</span>
          </div>

          <div className="space-y-3 max-w-4xl">
            <span className="text-xs font-mono font-medium tracking-widest text-[#61aaff] uppercase font-inter">
              {cs.sectorBadge} &bull; Case Brief
            </span>

            <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-bold tracking-tight text-white leading-[1.12] font-manrope">
              {cs.title}
            </h1>

            <p className="text-[#61aaff] text-base sm:text-lg font-medium leading-relaxed font-inter">
              {cs.subtitle}
            </p>

            <p className="text-[#bac1ca] text-sm sm:text-base leading-relaxed font-inter">
              {cs.summary}
            </p>
          </div>

          {/* Client & Deployment Location Meta */}
          <div className="flex flex-wrap items-center gap-4 pt-6 border-t border-white/10 text-xs font-mono text-slate-400">
            <div className="flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-[#61aaff]" />
              <span>Client: <strong className="text-white">{cs.client}</strong></span>
            </div>
            <span>&bull;</span>
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#61aaff]" />
              <span>Location: <strong className="text-white">{cs.location}</strong></span>
            </div>
            <span>&bull;</span>
            <div className="flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-[#61aaff]" />
              <span>Software: <strong className="text-white">{cs.productsUsed.join(", ")}</strong></span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THREE KEY METRIC HUD BLOCKS - CLEAN WHITE BACKGROUND SECTION */}
      <section className="py-8 sm:py-10 bg-white text-slate-900 border-b border-slate-200">
        <div className="max-w-[1340px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {cs.metrics.map((m, i) => (
              <div
                key={i}
                className="p-6 rounded-md bg-slate-50 border border-slate-200 space-y-2 shadow-2xs"
              >
                <div className="text-3xl font-extrabold text-[#0066ff] font-mono">
                  {m.value}
                </div>
                <div className="text-xs font-bold text-slate-900 uppercase tracking-wider">{m.label}</div>
                <div className="text-xs text-slate-600 pt-2 border-t border-slate-200 leading-relaxed">
                  {m.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. MAIN EXECUTIVE BRIEF & DEEP NARRATIVE */}
      <section className="py-10 sm:py-14 bg-[#031723]">
        <div className="max-w-[1340px] mx-auto px-6 lg:px-8">
          <div className="space-y-10">
            {/* Facility Image Banner - Clean rounded-md, widescreen */}
            <div className="relative w-full h-[300px] sm:h-[440px] rounded-md overflow-hidden border border-white/10 bg-slate-950 shadow-xl">
              <Image
                src={cs.heroImage}
                alt={cs.title}
                fill
                className="object-cover"
              />
            </div>

            {/* 1. Operational Challenge (NO RED COLOR - Clean Tech Blue & Slate) */}
            <div className="space-y-6">
              <div>
                <span className="text-xs font-mono font-medium text-slate-400 uppercase tracking-widest">
                  Baseline Diagnostic
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
                  The Operational Challenge
                </h2>
              </div>

              <div className="space-y-3.5">
                {cs.challenge.map((c, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-md bg-[#07131e] border border-white/10 text-slate-300 text-sm leading-relaxed flex items-start gap-3.5"
                  >
                    <AlertCircle className="w-5 h-5 text-[#61aaff] shrink-0 mt-0.5" />
                    <span>{c}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. Engineering Solution */}
            <div className="space-y-6">
              <div>
                <span className="text-xs font-mono font-medium text-[#61aaff] uppercase tracking-widest">
                  Applied Architecture
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
                  The ResilBiz-AI Solution
                </h2>
              </div>

              <div className="space-y-3.5">
                {cs.solution.map((s, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-md bg-[#07131e] border border-white/10 text-slate-300 text-sm leading-relaxed flex items-start gap-3.5"
                  >
                    <Cpu className="w-5 h-5 text-[#61aaff] shrink-0 mt-0.5" />
                    <span>{s}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Verified Business Results */}
            <div className="space-y-6">
              <div>
                <span className="text-xs font-mono font-medium text-emerald-400 uppercase tracking-widest">
                  Audited Verification
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
                  Quantifiable Operational Outcomes
                </h2>
              </div>

              <div className="space-y-3.5">
                {cs.results.map((r, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-md bg-[#07131e] border border-white/10 text-slate-300 text-sm leading-relaxed flex items-start gap-3.5"
                  >
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{r}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Executive Testimonial Quote */}
            <div className="p-8 rounded-md bg-[#07131e] border border-white/10 relative overflow-hidden space-y-4">
              <Quote className="w-8 h-8 text-[#0066ff]/20 absolute top-4 right-4" />
              <p className="text-slate-200 text-base leading-relaxed italic">
                &ldquo;{cs.quote.text}&rdquo;
              </p>
              <div className="border-t border-white/10 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs font-mono">
                <span className="font-bold text-white">{cs.quote.author}</span>
                <span className="text-[#61aaff]">{cs.quote.role}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. OTHER RELATED CASE STUDIES - FULL WIDTH */}
      <section className="py-10 sm:py-12 bg-[#020d18] border-t border-white/10">
        <div className="max-w-[1340px] mx-auto px-6 lg:px-8 space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Explore More Case Studies
            </h2>
            <Link
              href="/case-studies"
              className="text-xs font-mono text-[#61aaff] hover:text-white transition-colors flex items-center gap-1 font-semibold"
            >
              <span>View all deployments</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherStudies.map((s) => (
              <div
                key={s.id}
                className="p-6 rounded-md bg-[#07131e] border border-white/10 hover:border-blue-500/40 transition-all flex flex-col justify-between space-y-4"
              >
                <div>
                  <span className="text-[10px] font-mono font-bold text-[#61aaff] uppercase tracking-wider block mb-2">
                    {s.sectorBadge}
                  </span>
                  <h3 className="text-base font-bold text-white mb-2 leading-snug">
                    <Link href={`/case-studies/${s.slug}`} className="hover:text-[#61aaff] transition-colors">
                      {s.title}
                    </Link>
                  </h3>
                  <p className="text-xs text-slate-400 line-clamp-2">{s.summary}</p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/10 text-xs">
                  <span className="font-mono text-emerald-400 font-bold">{s.primaryMetric.value}</span>
                  <Link
                    href={`/case-studies/${s.slug}`}
                    className="text-[#61aaff] hover:text-white font-medium flex items-center gap-1"
                  >
                    <span>Read Brief</span>
                    <ArrowRight className="w-3 h-3" />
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
