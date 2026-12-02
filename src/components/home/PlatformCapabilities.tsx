import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function PlatformCapabilities() {
  const cards = [
    {
      id: "integration",
      slug: "unified-infrastructure-integration",
      title: "Unified Infrastructure Integration",
      description:
        "Connect existing BMS, DCIM, IoT sensors, equipment and enterprise systems through standard communication protocols.",
      tags: ["System integration", "Multi-site connectivity", "BMS", "DCIM", "IoT"],
      image: "/assets/capabilities-code.png",
      imagePosition: "left",
    },
    {
      id: "ai",
      slug: "ai-predictive-intelligence",
      title: "AI & Predictive Intelligence",
      description:
        "Use AI/ML to identify anomalies, forecast demand, detect faults and generate actionable insights.",
      tags: ["AI analytics", "Anomaly detection", "Forecasting", "Fault diagnosis"],
      image: "/assets/capabilities-ai.png",
      imagePosition: "right",
    },
    {
      id: "visibility",
      slug: "real-time-operational-visibility",
      title: "Real-Time Operational Visibility",
      description:
        "Monitor infrastructure, equipment and operations through centralised dashboards and performance indicators.",
      tags: ["Real-time monitoring", "Operational dashboards", "Asset visibility", "KPIs"],
      image: "/assets/capabilities-highway.png",
      imagePosition: "left",
    },
    {
      id: "automation",
      slug: "closed-loop-automation",
      title: "Closed-Loop Automation",
      description:
        "Turn insights into actions through workflows, work orders, corrective actions and system-level adjustments.",
      tags: ["Workflow automation", "Corrective actions", "Work orders", "Operational optimisation"],
      image: "/assets/capabilities-laptop.png",
      imagePosition: "right",
    },
  ];

  return (
    <section id="capabilities" className="py-10 sm:py-12 bg-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        {/* Header: Underline equal to text size */}
        <div className="flex flex-col items-center text-center max-w-[950px] mx-auto mb-8 sm:mb-10">
          <div className="inline-block border-b-2 border-[#045fc8] pb-1 text-xs sm:text-sm font-semibold uppercase tracking-widest text-[#2e3338] mb-3">
            PLATFORM CAPABILITIES
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight mb-3">
            Intelligence That Connects Every Operation.
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-[850px]">
            From infrastructure integration to intelligent automation, ResilBiz-AI connects the systems, data and decisions that keep enterprises running.
          </p>
        </div>

        {/* 4 Alternating Cards Grid */}
        <div className="flex flex-col gap-5 max-w-[1054px] mx-auto">
          {cards.map((card) => (
            <div
              key={card.id}
              className="bg-white border-[#c2cbd6] border rounded-lg p-5 sm:p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row items-center gap-6 lg:gap-8"
            >
              {/* Image Left */}
              {card.imagePosition === "left" && (
                <div className="w-full md:w-[280px] h-[190px] sm:h-[210px] relative rounded-md overflow-hidden shrink-0 shadow-sm bg-slate-900">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    className="object-cover"
                  />
                </div>
              )}

              {/* Text Content */}
              <div className="flex-1 flex flex-col justify-center">
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2 font-manrope">
                  <Link
                    href={`/capabilities/${card.slug}`}
                    className="hover:text-slate-700 transition-colors"
                  >
                    {card.title}
                  </Link>
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-4 font-inter">
                  {card.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {card.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-3.5 py-1 rounded-full text-xs font-medium bg-[#f0f6ff] text-[#045fc8] border border-blue-200/60 font-inter"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="pt-2.5 border-t border-slate-100">
                  <Link
                    href={`/capabilities/${card.slug}`}
                    className="text-xs font-semibold text-[#0066ff] hover:underline inline-flex items-center gap-1 group font-outfit"
                  >
                    <span>View Architecture Specification</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>

              {/* Image Right */}
              {card.imagePosition === "right" && (
                <div className="w-full md:w-[280px] h-[190px] sm:h-[210px] relative rounded-md overflow-hidden shrink-0 shadow-sm bg-slate-900 order-first md:order-last">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    className="object-cover"
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* View All Capabilities Hub CTA */}
        <div className="text-center mt-8">
          <Link
            href="/capabilities"
            className="h-[42px] px-6 bg-[#0066ff] hover:bg-[#0052cc] text-white rounded-full font-medium text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm"
          >
            <span>Explore All Platform Capabilities</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
