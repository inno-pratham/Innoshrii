"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ArrowUpRight, ChevronRight, Layers } from "lucide-react";
import { PRODUCTS_DATA } from "@/lib/products-data";

export default function AnimatedProductsFlow() {
  const [activeTab, setActiveTab] = useState(0);
  const activeProduct = PRODUCTS_DATA[activeTab];

  return (
    <section id="products-flow" className="bg-[#131a2a] text-white py-24 border-b border-slate-800 relative">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 text-[#61aaff] text-sm font-semibold uppercase tracking-wider mb-2">
              <Layers className="w-4 h-4" />
              <span>THE RESILBIZ-AI SUITE</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold  text-white tracking-tight">
              Our Products
            </h2>
          </div>
          <div className="text-slate-400 text-sm sm:text-base max-w-[320px] font-medium leading-relaxed">
            Each higher tier includes the capabilities and data connectors below it.
          </div>
        </div>

        {/* Tier Selector Pills */}
        <div className="flex items-center gap-2 sm:gap-4 overflow-x-auto pb-4 mb-12 scrollbar-none border-b border-slate-800">
          {PRODUCTS_DATA.map((product, idx) => (
            <button
              key={product.id}
              onClick={() => setActiveTab(idx)}
              className={`relative px-5 py-3 rounded-full text-base font-semibold transition-all shrink-0 cursor-pointer flex items-center gap-2.5 ${
                activeTab === idx
                  ? "text-white bg-[#045fc8] shadow-[0px_4px_16px_rgba(4,95,200,0.4)]"
                  : "text-slate-400 hover:text-white bg-slate-900/60 hover:bg-slate-800"
              }`}
            >
              <span className="text-xs font-mono opacity-80">{product.tierNumber}</span>
              <span>{product.code}</span>
              {activeTab === idx && (
                <motion.div
                  layoutId="activeTabPill"
                  className="absolute inset-0 border-2 border-[#61aaff] rounded-full pointer-events-none"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Animated Container (Figma Node 372:4033) */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-lg p-6 sm:p-10 lg:p-14 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-6 flex flex-col items-start">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProduct.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.35 }}
                  className="flex flex-col items-start w-full"
                >
                  {/* Badge & Code */}
                  <div className="flex items-baseline gap-4 mb-2">
                    <span className="text-xs font-mono text-slate-500 uppercase">
                      Tier {activeProduct.tierNumber}
                    </span>
                    <h3 className="text-5xl sm:text-6xl font-bold  text-[#61aaff]">
                      {activeProduct.code}
                    </h3>
                  </div>

                  {/* Subtitle */}
                  <div className="text-slate-400 text-sm sm:text-base uppercase tracking-wider font-semibold mb-6">
                    {activeProduct.name}
                  </div>

                  {/* Description */}
                  <p className="text-lg sm:text-xl text-slate-200 leading-relaxed mb-8">
                    {activeProduct.shortDesc}
                  </p>

                  {/* Feature Checkmarks with #0570eb round badges */}
                  <div className="flex flex-col gap-3.5 w-full mb-10">
                    {activeProduct.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-3.5">
                        <div className="w-7 h-7 rounded-full bg-[#0570eb] flex items-center justify-center text-white shrink-0 shadow-sm">
                          <Check className="w-4 h-4 stroke-[3]" />
                        </div>
                        <span className="text-base text-slate-300 font-medium">{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Button: Explore Product */}
                  <Link
                    href={`/products/${activeProduct.slug}`}
                    className="h-[42px] px-5 bg-[#0066ff] hover:bg-[#0052cc] text-white rounded-full font-medium text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm"
                  >
                    <span>Explore {activeProduct.code}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Dashboard Preview Column */}
            <div className="lg:col-span-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProduct.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.4 }}
                  className="relative aspect-[16/11] rounded-lg overflow-hidden border border-slate-700/80 shadow-2xl bg-slate-950 group"
                >
                  <Image
                    src={activeProduct.dashboardImage}
                    alt={`${activeProduct.name} Dashboard`}
                    fill
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Glass Metrics Overlay */}
                  <div className="absolute inset-x-4 bottom-4 grid grid-cols-3 gap-2 bg-slate-950/85 backdrop-blur-md p-3.5 rounded-xl border border-white/10">
                    {activeProduct.metrics.map((m, mIdx) => (
                      <div key={mIdx} className="text-center">
                        <div className="text-lg sm:text-xl font-bold text-[#61aaff] ">
                          {m.value}
                        </div>
                        <div className="text-[11px] text-slate-400 leading-tight truncate">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
