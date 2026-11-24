"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const PRODUCTS_SLIDER_DATA = [
  {
    id: "wea",
    slug: "wea",
    code: "WEA",
    name: "ResilBiz-AI WEA",
    subtitle: "WATER, ENERGY & AIR MANAGEMENT",
    description:
      "Monitor and optimise water, energy and air consumption across your facilities. Identify inefficiencies, reduce utility costs and support sustainable operations.",
    features: [
      "Reduce utility costs.",
      "Improve resource efficiency.",
      "Track sustainability and carbon impact."
    ],
    ctaText: "Explore WEA",
    image: "/assets/wea-square.png"
  },
  {
    id: "eam",
    slug: "eam",
    code: "EAM",
    name: "ResilBiz-AI EAM",
    subtitle: "ENTERPRISE ASSET MANAGEMENT",
    description:
      "Track, maintain and manage critical enterprise assets across their lifecycle. Streamline work orders, preventive schedules and operational compliance.",
    features: [
      "Maximise asset reliability and uptime.",
      "Standardise maintenance workflows.",
      "Lower total cost of asset ownership."
    ],
    ctaText: "Explore EAM",
    image: "/assets/eam-square.png"
  },
  {
    id: "cbm",
    slug: "cbm",
    code: "CBM",
    name: "ResilBiz-AI CBM",
    subtitle: "CONDITION BASED MONITORING",
    description:
      "Detect equipment anomalies and mechanical stress before failure occurs. Deploy real-time vibration, temperature and health analytics on critical machinery.",
    features: [
      "Eliminate unexpected equipment downtime.",
      "Transition from reactive to predictive maintenance.",
      "Protect high-value capital assets."
    ],
    ctaText: "Explore CBM",
    image: "/assets/cbm-square.png"
  },
  {
    id: "oex",
    slug: "oex",
    code: "OEX",
    name: "ResilBiz-AI OEX",
    subtitle: "OPERATIONAL EXCELLENCE",
    description:
      "Unify operational metrics, facility KPIs and multi-site performance into unified dashboards. Drive data-driven standardisation across all enterprise teams.",
    features: [
      "Centralise operational visibility across sites.",
      "Automate reporting and executive dashboards.",
      "Accelerate incident response resolution."
    ],
    ctaText: "Explore OEX",
    image: "/assets/oex-square.png"
  },
  {
    id: "growth",
    slug: "growth",
    code: "Growth",
    name: "ResilBiz-AI Growth",
    subtitle: "SCALABLE INTELLIGENCE FOR TOMORROW",
    description:
      "Scale operations seamlessly across new buildings, regions and infrastructure networks with unified AI modules and extensible integrations.",
    features: [
      "Deploy scalable multi-region architectures.",
      "Integrate legacy BMS and modern IoT effortlessly.",
      "Accelerate enterprise sustainability goals."
    ],
    ctaText: "Explore Growth",
    image: "/assets/growth-square.png"
  }
];

const SLIDE_DURATION = 4500; // 4.5 seconds per product

export default function ProductsSliderSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Automatic slide progression every 4.5s
  useEffect(() => {
    const timer = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % PRODUCTS_SLIDER_DATA.length);
    }, SLIDE_DURATION);

    return () => clearTimeout(timer);
  }, [activeIndex]);

  const handleSelect = (idx: number) => {
    setActiveIndex(idx);
  };

  const current = PRODUCTS_SLIDER_DATA[activeIndex];

  return (
    <section
      id="products"
      className="pt-10 sm:pt-14 pb-12 sm:pb-16 bg-[#031723] text-white relative overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16 relative z-10">
        {/* Section Heading: Compact */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-6 sm:mb-8">
          <div className="flex items-center gap-3">
            <span className="text-3xl sm:text-4xl font-bold text-[#61aaff] leading-none min-w-[42px] transition-all font-manrope">
              {String(activeIndex + 1).padStart(2, "0")}
            </span>
            <div className="w-[1.5px] h-7 bg-slate-700" />
            <h2 className="text-lg sm:text-xl font-bold text-white tracking-wider uppercase inline-block border-b-2 border-[#0066ff] pb-0.5 font-manrope">
              OUR PRODUCTS
            </h2>
          </div>

          <div className="text-slate-400 text-xs sm:text-sm max-w-[280px] md:text-right font-normal font-inter">
            Each higher tier includes the capabilities below it
          </div>
        </div>

        {/* Main Slider Row: Tracker + Content + Square Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Vertical Capsule Tracker */}
          <div className="hidden lg:flex lg:col-span-1 justify-center">
            <div className="flex flex-col items-center gap-2.5 py-1">
              {PRODUCTS_SLIDER_DATA.map((_, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => handleSelect(idx)}
                    className="relative w-1.5 h-10 sm:h-12 rounded-full bg-[#182334] overflow-hidden cursor-pointer hover:bg-slate-700 transition-colors"
                    aria-label={`Switch to product ${idx + 1}`}
                  >
                    {isActive ? (
                      <div
                        key={`fill-${activeIndex}`}
                        className="absolute top-0 left-0 w-full bg-[#38bdf8] rounded-full shadow-[0_0_10px_#38bdf8] animate-fill-down"
                      />
                    ) : (
                      <div className="w-full h-full bg-[#182334]" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Left Content Column */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="w-full flex flex-col items-start"
              >
                {/* Product Name with ResilBiz-AI prefix */}
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-1 tracking-tight font-manrope">
                  <span className="text-white">ResilBiz-AI </span>
                  <span className="text-[#61aaff]">{current.code}</span>
                </h3>

                {/* Subtitle */}
                <div className="text-[11px] sm:text-xs font-semibold tracking-wider uppercase text-slate-400 mb-3 font-inter">
                  {current.subtitle}
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-4 max-w-[520px] font-inter">
                  {current.description}
                </p>

                {/* 3 Checkmark bullets */}
                <div className="flex flex-col gap-2 mb-5 w-full">
                  {current.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-2.5">
                      <div className="w-4 h-4 rounded-full bg-[#0570eb] flex items-center justify-center text-white shrink-0">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </div>
                      <span className="text-xs sm:text-sm text-slate-200 font-inter">{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Explore Button */}
                <Link
                  href={`/products/${current.slug}`}
                  className="h-9 px-5 bg-[#0066ff] hover:bg-[#0052cc] text-white rounded-full font-medium text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer font-outfit shadow-sm"
                >
                  <span>{current.ctaText}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Image / Visualization with Smooth Gradient Edge Masking on all sides */}
          <div className="lg:col-span-6 flex justify-center items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="relative w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[420px] aspect-square flex items-center justify-center group"
              >
                {/* Image Container with Smooth 360 Radial & 4-Side Feathering into #031723 */}
                <div className="relative w-full h-full overflow-hidden [mask-image:radial-gradient(ellipse_at_center,rgba(0,0,0,1)_50%,rgba(0,0,0,0)_90%)] [-webkit-mask-image:radial-gradient(ellipse_at_center,rgba(0,0,0,1)_50%,rgba(0,0,0,0)_90%)]">
                  <Image
                    src={current.image}
                    alt={current.name}
                    fill
                    className="object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-300"
                    priority
                  />

                  {/* 4-Side Gradient Vignette - Smooth blend from all sides into #031723 */}
                  <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#031723] via-[#031723]/60 to-transparent pointer-events-none" />
                  <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#031723] via-[#031723]/60 to-transparent pointer-events-none" />
                  <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#031723] via-[#031723]/60 to-transparent pointer-events-none" />
                  <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#031723] via-[#031723]/60 to-transparent pointer-events-none" />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile Horizontal Switcher */}
        <div className="flex lg:hidden items-center justify-center gap-2 mt-6">
          {PRODUCTS_SLIDER_DATA.map((p, idx) => (
            <button
              key={p.id}
              onClick={() => handleSelect(idx)}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                activeIndex === idx ? "w-6 bg-[#38bdf8]" : "w-2 bg-slate-700"
              }`}
              aria-label={`Slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
