import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CASE_STUDIES } from "@/lib/caseStudiesData";

export default function CaseStudies() {
  const topFour = CASE_STUDIES.slice(0, 4);
  const fifthStudy = CASE_STUDIES[4] || CASE_STUDIES[0];

  return (
    <section id="case-studies" className="py-10 sm:py-14 bg-white text-slate-900 border-b border-slate-100">
      <div className="max-w-[1340px] mx-auto px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <span className="text-xs font-mono font-semibold tracking-widest text-[#0066ff] uppercase mb-2.5">
            Our Work in Action
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 mb-3">
            Intelligence at Work. Impact Across Critical Facilities.
          </h2>

          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            From hyperscale server halls to international passenger terminals, explore how ResilBiz-AI powers autonomous operations and quantifiable energy conservation.
          </p>
        </div>

        {/* 1. TOP GRID: 2 LEFT, 2 RIGHT (4 CARDS TOTAL) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
          {topFour.map((cs) => (
            <article
              key={cs.id}
              className="border border-slate-200 rounded-md overflow-hidden bg-white hover:border-slate-400 hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Visual Header */}
                <div className="relative w-full h-[180px] sm:h-[195px] bg-slate-900 overflow-hidden">
                  <Image
                    src={cs.heroImage}
                    alt={cs.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105 opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-slate-950/80 backdrop-blur-md text-white border border-white/10">
                      {cs.sectorBadge}
                    </span>
                  </div>
                  <div className="absolute bottom-2.5 left-3 text-[11px] font-mono text-slate-200">
                    {cs.client} &bull; {cs.location}
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 sm:p-5 space-y-3">
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug group-hover:text-slate-950 transition-colors font-manrope">
                    <Link href={`/case-studies/${cs.slug}`}>
                      {cs.title}
                    </Link>
                  </h3>

                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed line-clamp-2 font-inter">
                    {cs.summary}
                  </p>

                  {/* Primary Highlight Metric Tile */}
                  <div className="p-3 rounded-md bg-slate-50 border border-slate-200 flex items-center justify-between">
                    <div>
                      <div className="text-xl font-extrabold font-mono text-[#0066ff]">
                        {cs.primaryMetric.value}
                      </div>
                      <div className="text-[11px] text-slate-600 font-medium">
                        {cs.primaryMetric.label}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Modules & Action */}
              <div className="p-4 sm:p-5 pt-3 border-t border-slate-100 mt-2 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
                <div className="text-[11px] font-mono text-slate-500 truncate min-w-0 flex-1" title={cs.productsUsed.join(", ")}>
                  <span>Modules: </span>
                  <span className="text-slate-800 font-semibold">{cs.productsUsed.join(", ")}</span>
                </div>

                <Link
                  href={`/case-studies/${cs.slug}`}
                  className="h-8 px-3.5 bg-slate-900 hover:bg-[#0066ff] text-white rounded-md text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 font-outfit"
                >
                  <span>Read Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* 2. BOTTOM CARD: ONE BIG RECTANGLE CONNECTING BOTH LEFT AND RIGHT SECTIONS */}
        {fifthStudy && (
          <article className="border border-slate-200 rounded-md overflow-hidden bg-white hover:border-slate-300 hover:shadow-lg transition-all duration-300 group">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              {/* Left 5 Cols: Full Facility Image */}
              <div className="lg:col-span-5 relative w-full h-[280px] sm:h-[340px] lg:h-[400px] bg-slate-900 overflow-hidden">
                <Image
                  src={fifthStudy.heroImage}
                  alt={fifthStudy.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105 opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded bg-slate-950/80 backdrop-blur-md text-white border border-white/10">
                    {fifthStudy.sectorBadge} &bull; Featured Deployment
                  </span>
                </div>
                <div className="absolute bottom-4 left-6 text-xs font-mono text-slate-200">
                  {fifthStudy.client} &bull; {fifthStudy.location}
                </div>
              </div>

              {/* Right 7 Cols: Narrative & Full Metrics Strip */}
              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <div className="text-xs font-mono text-[#0066ff] font-semibold uppercase tracking-wider">
                    Critical Environment Verification
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-snug group-hover:text-[#0066ff] transition-colors">
                    <Link href={`/case-studies/${fifthStudy.slug}`}>
                      {fifthStudy.title}
                    </Link>
                  </h3>

                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                    {fifthStudy.summary}
                  </p>

                  {/* 3 Metrics Strip */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 pt-2">
                    {fifthStudy.metrics.map((m, idx) => (
                      <div key={idx} className="p-3.5 rounded-md bg-slate-50 border border-slate-200 text-left">
                        <div className="text-xl sm:text-2xl font-extrabold font-mono text-[#0066ff]">
                          {m.value}
                        </div>
                        <div className="text-[11px] text-slate-600 font-medium truncate mt-0.5" title={m.label}>
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
                    <span>Modules:</span>
                    <span className="text-slate-800 font-semibold">{fifthStudy.productsUsed.join(", ")}</span>
                  </div>

                  <Link
                    href={`/case-studies/${fifthStudy.slug}`}
                    className="h-10 px-5 bg-slate-900 hover:bg-[#0066ff] text-white rounded-md text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-sm"
                  >
                    <span>Read Full Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </article>
        )}
      </div>
    </section>
  );
}
