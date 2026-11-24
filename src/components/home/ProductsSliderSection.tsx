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
      className="pt-6 sm:pt-8 pb-16 sm:pb-24 bg-[#031723] text-white relative overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        {/* Section Heading: Number updates with active product, underline equal to text size */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-12">
          <div className="flex items-center gap-4">
            <span className="text-4xl sm:text-5xl font-bold text-[#61aaff] leading-none min-w-[50px] transition-all">
              {String(activeIndex + 1).padStart(2, "0")}
            </span>
            <div className="w-[1.5px] h-9 bg-slate-700" />
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-wider uppercase inline-block border-b-2 border-[#0066ff] pb-1">
              OUR PRODUCTS
            </h2>
          </div>

          <div className="text-slate-400 text-sm sm:text-base max-w-[280px] md:text-right font-medium">
            Each higher tier includes the capabilities below it
          </div>
        </div>

        {/* Main Slider Row: Tracker + Content + Square Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Vertical Capsule Tracker: Pure GPU CSS Top-to-Bottom Time Flow */}
          <div className="hidden lg:flex lg:col-span-1 justify-center">
            <div className="flex flex-col items-center gap-3.5 py-2">
              {PRODUCTS_SLIDER_DATA.map((_, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => handleSelect(idx)}
                    className="relative w-2 h-14 sm:h-16 rounded-full bg-[#182334] overflow-hidden cursor-pointer hover:bg-slate-700 transition-colors"
                    aria-label={`Switch to product ${idx + 1}`}
                  >
                    {isActive ? (
                      <div
                        key={`fill-${activeIndex}`}
                        className="absolute top-0 left-0 w-full bg-[#38bdf8] rounded-full shadow-[0_0_12px_#38bdf8] animate-fill-down"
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
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: "easeInOut" }}
                className="w-full flex flex-col items-start"
              >
                {/* Product Name with ResilBiz-AI prefix */}
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2 tracking-tight font-manrope">
                  <span className="text-white">ResilBiz-AI </span>
                  <span className="text-[#61aaff]">{current.code}</span>
                </h3>

                {/* Subtitle */}
                <div className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-slate-400 mb-6">
                  {current.subtitle}
                </div>

                {/* Description */}
                <p className="text-base sm:text-lg text-slate-200 leading-relaxed mb-8 max-w-[560px]">
                  {current.description}
                </p>

                {/* 3 Checkmark bullets */}
                <div className="flex flex-col gap-4 mb-10 w-full">
                  {current.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-3.5">
                      <div className="w-5 h-5 rounded-full bg-[#0570eb] flex items-center justify-center text-white shrink-0">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                      <span className="text-base sm:text-lg text-slate-200">{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Explore Button: Standardized h-[42px] height matching Navbar Contact us */}
                <Link
                  href={`/products/${current.slug}`}
                  className="h-[42px] px-5 bg-[#0066ff] hover:bg-[#0052cc] text-white rounded-full font-medium text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>{current.ctaText}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Image / Visualization: Plain, Simple, Slightly Smaller, No Shadow */}
          <div className="lg:col-span-6 flex justify-center items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.45, ease: "easeInOut" }}
                className="relative w-full max-w-[380px] lg:max-w-[420px] aspect-square rounded-none overflow-hidden flex items-center justify-center"
              >
                <Image
                  src={current.image}
                  alt={current.name}
                  fill
                  className="object-cover"
                  priority
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile Horizontal Switcher */}
        <div className="flex lg:hidden items-center justify-center gap-2.5 mt-10">
          {PRODUCTS_SLIDER_DATA.map((p, idx) => (
            <button
              key={p.id}
              onClick={() => handleSelect(idx)}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                activeIndex === idx ? "w-8 bg-[#38bdf8]" : "w-2.5 bg-slate-700"
              }`}
              aria-label={`Slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
