"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CaseStudyItem } from "@/lib/caseStudiesData";
import { ArrowUpRight, Building2, CheckCircle2, ChevronRight, ShieldCheck, Zap } from "lucide-react";

interface CaseStudiesListProps {
  initialStudies: CaseStudyItem[];
}

const CATEGORIES = [
  "All Deployments",
  "Data Centres",
  "Industry",
  "Aviation",
  "Smart Cities",
  "Pharma",
] as const;

export default function CaseStudiesList({ initialStudies }: CaseStudiesListProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All Deployments");

  const filteredStudies =
    selectedCategory === "All Deployments"
      ? initialStudies
      : initialStudies.filter((item) => item.category === selectedCategory);

  return (
    <div className="space-y-10">
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 p-1.5 bg-[#07131e]/90 backdrop-blur-md rounded-full border border-white/10 max-w-2xl mx-auto shadow-lg">
        {CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer ${
                isActive
                  ? "bg-[#0066ff] text-white shadow-[0_2px_12px_rgba(0,102,255,0.4)]"
                  : "text-slate-400 hover:text-white hover:bg-white/5"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Case Studies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredStudies.map((cs) => (
          <article
            key={cs.id}
            className="group relative bg-[#07131e] border border-white/10 rounded-2xl overflow-hidden hover:border-[#0066ff]/50 hover:shadow-[0_8px_32px_rgba(0,102,255,0.15)] transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              {/* Facility Visual Banner */}
              <div className="relative w-full h-[220px] bg-slate-950 overflow-hidden">
                <Image
                  src={cs.heroImage}
                  alt={cs.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07131e] via-[#07131e]/30 to-transparent" />

                {/* Sector Badge */}
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#031723]/90 backdrop-blur-md text-[#61aaff] border border-blue-500/30">
                    {cs.sectorBadge}
                  </span>
                </div>

                {/* Primary Metric Floating Badge */}
                <div className="absolute bottom-3 right-4 bg-slate-900/90 backdrop-blur-md border border-white/15 px-3 py-1.5 rounded-lg text-right">
                  <div className="text-sm font-mono font-extrabold text-[#61aaff]">
                    {cs.primaryMetric.value}
                  </div>
                  <div className="text-[10px] text-slate-400">
                    {cs.primaryMetric.label.slice(0, 24)}...
                  </div>
                </div>
              </div>

              {/* Text Body */}
              <div className="p-6">
                <div className="flex items-center gap-2 text-xs font-mono text-slate-400 mb-2">
                  <span>{cs.client}</span>
                  <span>&bull;</span>
                  <span>{cs.location}</span>
                </div>

                <h3 className="text-lg font-bold text-white mb-2 leading-snug group-hover:text-[#61aaff] transition-colors">
                  <Link href={`/case-studies/${cs.slug}`} className="focus:outline-hidden">
                    {cs.title}
                  </Link>
                </h3>

                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6 line-clamp-3">
                  {cs.summary}
                </p>

                {/* 3 Metric Pills */}
                <div className="grid grid-cols-3 gap-2 p-3 bg-white/5 rounded-xl border border-white/5 mb-6">
                  {cs.metrics.map((m, idx) => (
                    <div key={idx} className="text-center">
                      <div className="text-sm sm:text-base font-extrabold font-mono text-[#61aaff]">
                        {m.value}
                      </div>
                      <div className="text-[10px] text-slate-400 truncate mt-0.5" title={m.label}>
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Software tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {cs.productsUsed.map((prod, pIdx) => (
                    <span
                      key={pIdx}
                      className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-blue-500/10 text-blue-300 border border-blue-500/20"
                    >
                      {prod}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Read Case Study Button: Standardized h-[42px] height */}
            <div className="p-6 pt-0">
              <Link
                href={`/case-studies/${cs.slug}`}
                className="h-[42px] px-5 bg-white/10 hover:bg-[#0066ff] text-white rounded-full text-xs font-semibold inline-flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer w-full group-hover:border-transparent border border-white/10 shadow-sm"
              >
                <span>Read Technical Brief</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
