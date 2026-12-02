"use client";

import { motion } from "framer-motion";
import { Plane, Database, Truck, Building, Building2, Pill } from "lucide-react";

export const INDUSTRIES_DATA = [
  {
    id: "airports",
    title: "Airports",
    icon: Plane,
    description: "Improve energy efficiency, infrastructure visibility and airport operations."
  },
  {
    id: "data-centers",
    title: "Data Centers",
    icon: Database,
    description: "Monitor power, cooling and infrastructure to improve uptime and operational efficiency."
  },
  {
    id: "transport-hubs",
    title: "Transport Hubs",
    icon: Truck,
    description: "Connect facility systems and optimise energy, maintenance and infrastructure operations."
  },
  {
    id: "smart-cities",
    title: "Smart Cities",
    icon: Building,
    description: "Connect urban infrastructure through integrated monitoring and intelligent resource management."
  },
  {
    id: "commercial-buildings",
    title: "Commercial Buildings",
    icon: Building2,
    description: "Improve building performance through energy, occupancy and facility management."
  },
  {
    id: "pharma-industry",
    title: "Pharma Industry",
    icon: Pill,
    description: "Streamline compliance reporting, approvals and facility monitoring."
  }
];

export default function IndustriesSection() {
  return (
    <section id="industries" className="bg-[#131a2a] text-white py-10 sm:py-12 relative">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        {/* Section Heading: Underline equal to text size */}
        <div className="flex flex-col items-center text-center max-w-[1050px] mx-auto mb-8 sm:mb-10">
          <span className="inline-block border-b-2 border-[#045fc8] pb-1 text-[12px] font-bold tracking-[0.2em] text-[#61aaff] uppercase mb-3">
            INDUSTRIES WE SERVE
          </span>

          <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight mb-3">
            Intelligence Built for Complex Industries.
          </h2>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-[900px]">
            ResilBiz-AI supports critical infrastructure across airports, data centres, transport hubs,
            commercial buildings, pharmaceutical facilities and smart cities. Connect operational systems,
            optimise resources and improve infrastructure performance through unified intelligence.
          </p>
        </div>

        {/* 6 Cards Grid (rounded-lg without excessive rounding) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-[1200px] mx-auto">
          {INDUSTRIES_DATA.map((ind, idx) => {
            const Icon = ind.icon;
            return (
              <motion.div
                key={ind.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="bg-[#1a2638] hover:bg-[#1f2d43] border border-[#26354a] hover:border-[#385175] rounded-lg p-6 flex flex-col items-center text-center transition-all duration-300 group shadow-sm"
              >
                {/* Icon Container */}
                <div className="w-16 h-16 rounded-md bg-[#0e1724] border border-blue-500/20 flex items-center justify-center text-[#4da2ff] group-hover:text-white group-hover:bg-[#045fc8] transition-all duration-300 mb-5">
                  <Icon className="w-8 h-8 stroke-[1.75]" />
                </div>

                {/* Title */}
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2.5">
                  {ind.title}
                </h3>

                {/* Description */}
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {ind.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
