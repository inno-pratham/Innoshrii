"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Calculator,
  Zap,
  TrendingDown,
  Leaf,
  DollarSign,
  ArrowRight,
  ShieldCheck,
  Building,
  Plane,
  Server,
  Activity,
  Calendar,
} from "lucide-react";

interface SectorConfig {
  name: string;
  icon: any;
  defaultSqFt: number;
  baseKwhPerSqFtPerYear: number;
  resilbizEfficiencyGain: number; // e.g. 0.18 = 18%
  desc: string;
}

const SECTORS: Record<string, SectorConfig> = {
  datacentre: {
    name: "Data Centre",
    icon: Server,
    defaultSqFt: 250000,
    baseKwhPerSqFtPerYear: 140,
    resilbizEfficiencyGain: 0.194, // 19.4%
    desc: "Chiller loop optimization, CRAC setpoint tuning, and predictive compressor failure detection.",
  },
  airport: {
    name: "Airport Terminal",
    icon: Plane,
    defaultSqFt: 600000,
    baseKwhPerSqFtPerYear: 90,
    resilbizEfficiencyGain: 0.178, // 17.8%
    desc: "Passenger passenger surge-based HVAC conditioning, gate zoning, and baggage system reliability.",
  },
  commercial: {
    name: "Commercial Real Estate",
    icon: Building,
    defaultSqFt: 400000,
    baseKwhPerSqFtPerYear: 65,
    resilbizEfficiencyGain: 0.165, // 16.5%
    desc: "Occupancy-adaptive ventilation, AHU static pressure control, and peak-demand tariff shaving.",
  },
  pharma: {
    name: "Pharma Cleanrooms",
    icon: Activity,
    defaultSqFt: 180000,
    baseKwhPerSqFtPerYear: 160,
    resilbizEfficiencyGain: 0.152, // 15.2%
    desc: "Precision temperature/humidity control, GMP cleanroom pressure cascade compliance.",
  },
};

export default function RoiCalculator() {
  const [sectorKey, setSectorKey] = useState<string>("datacentre");
  const [sqFt, setSqFt] = useState<number>(250000);
  const [tariffRate, setTariffRate] = useState<number>(9.5); // INR per kWh
  const [currency, setCurrency] = useState<"INR" | "USD">("INR");

  const sector = SECTORS[sectorKey];

  // Mathematical computations
  const totalAnnualKwh = sqFt * sector.baseKwhPerSqFtPerYear;
  const annualKwhSaved = Math.round(totalAnnualKwh * sector.resilbizEfficiencyGain);
  
  // Cost savings
  const costSavingsInr = annualKwhSaved * tariffRate;
  const costSavingsUsd = costSavingsInr / 86; // approximate exchange rate

  // Carbon Abatement: India/Global average grid emission ~0.71 kg CO2 per kWh
  const carbonTonsAbated = Math.round((annualKwhSaved * 0.71) / 1000);
  const equivalentTrees = Math.round(carbonTonsAbated * 45); // approx 45 trees per ton CO2/yr

  // Format currencies
  const formattedSavings =
    currency === "INR"
      ? costSavingsInr >= 10000000
        ? `₹${(costSavingsInr / 10000000).toFixed(2)} Cr`
        : `₹${(costSavingsInr / 100000).toFixed(2)} Lakhs`
      : `$${Math.round(costSavingsUsd).toLocaleString()}`;

  return (
    <section className="py-20 bg-[#07131e] text-white relative overflow-hidden border-t border-slate-800">
      {/* Subtle Glows */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-[#0066ff]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-[1300px] mx-auto px-6 lg:px-12 relative z-10">
        {/* Eyebrow and Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/30 text-[#61aaff] text-xs font-mono uppercase tracking-wider mb-4">
            <Calculator className="w-3.5 h-3.5" />
            <span>Facility Energy Economics</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4">
            Project Your ROI &amp; Carbon Abatement
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            See the quantifiable financial and environmental impact of deploying ResilBiz-AI across your critical infrastructure facilities.
          </p>
        </div>

        {/* 2-Column Calculator Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Interactive Controls (7 cols) */}
          <div className="lg:col-span-7 bg-[#0b1c2b] border border-slate-800 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-[#61aaff] mb-3">
                Step 1 &bull; Select Infrastructure Sector
              </div>

              {/* Sector Selection Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6">
                {Object.entries(SECTORS).map(([key, s]) => {
                  const Icon = s.icon;
                  const isSelected = sectorKey === key;
                  return (
                    <button
                      key={key}
                      onClick={() => {
                        setSectorKey(key);
                        setSqFt(s.defaultSqFt);
                      }}
                      className={`p-3 border text-left transition-all cursor-pointer ${
                        isSelected
                          ? "bg-[#0066ff] border-[#0066ff] text-white shadow-md shadow-blue-900/40"
                          : "bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-800/60"
                      }`}
                    >
                      <Icon className="w-4 h-4 mb-1.5" />
                      <div className="font-semibold text-xs leading-tight">{s.name}</div>
                    </button>
                  );
                })}
              </div>

              <div className="text-xs text-slate-400 italic mb-8 p-3 bg-slate-900/40 border-l-2 border-[#0066ff]">
                {sector.desc}
              </div>

              {/* Slider 1: Facility Area */}
              <div className="space-y-3 mb-8">
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="text-slate-300">Total Built-Up Area</span>
                  <span className="font-mono text-white text-sm font-bold bg-slate-900 px-2.5 py-0.5 border border-slate-700">
                    {sqFt.toLocaleString()} sq. ft
                  </span>
                </div>
                <input
                  type="range"
                  min="50000"
                  max="1500000"
                  step="25000"
                  value={sqFt}
                  onChange={(e) => setSqFt(Number(e.target.value))}
                  className="w-full accent-[#0066ff] cursor-pointer h-2 bg-slate-800 rounded-none"
                />
                <div className="flex justify-between text-[11px] font-mono text-slate-500">
                  <span>50,000 sq.ft</span>
                  <span>750,000 sq.ft</span>
                  <span>1,500,000+ sq.ft</span>
                </div>
              </div>

              {/* Slider 2: Electricity Tariff */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="text-slate-300">Commercial Electricity Tariff</span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-white text-sm font-bold bg-slate-900 px-2.5 py-0.5 border border-slate-700">
                      ₹{tariffRate.toFixed(1)} / kWh
                    </span>
                    <button
                      onClick={() => setCurrency(currency === "INR" ? "USD" : "INR")}
                      className="text-[10px] font-mono uppercase px-2 py-0.5 border border-slate-700 hover:bg-slate-800 text-[#61aaff] cursor-pointer"
                    >
                      {currency === "INR" ? "Switch to $" : "Switch to ₹"}
                    </button>
                  </div>
                </div>
                <input
                  type="range"
                  min="6"
                  max="15"
                  step="0.5"
                  value={tariffRate}
                  onChange={(e) => setTariffRate(Number(e.target.value))}
                  className="w-full accent-[#0066ff] cursor-pointer h-2 bg-slate-800 rounded-none"
                />
                <div className="flex justify-between text-[11px] font-mono text-slate-500">
                  <span>₹6.0 / kWh (Base Industrial)</span>
                  <span>₹10.5 / kWh (Commercial Avg)</span>
                  <span>₹15.0 / kWh (Peak Critical)</span>
                </div>
              </div>
            </div>

            {/* Benchmark Note */}
            <div className="pt-4 border-t border-slate-800/80 text-[11px] text-slate-500 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Calculations calibrated against live telemetry from 100+ deployed industrial facilities.</span>
            </div>
          </div>

          {/* Right Column: Output KPI Dashboard (5 cols) */}
          <div className="lg:col-span-5 bg-gradient-to-b from-[#0e2438] to-[#07131e] border border-blue-500/30 p-6 sm:p-8 flex flex-col justify-between shadow-2xl relative">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  Projected Annual Impact
                </span>
                <span className="text-[11px] font-mono font-semibold px-2 py-0.5 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  {(sector.resilbizEfficiencyGain * 100).toFixed(1)}% Efficiency Boost
                </span>
              </div>

              {/* Main Metric: Financial Savings */}
              <div>
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                  <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Estimated Annual Cost Savings</span>
                </div>
                <div className="text-4xl sm:text-5xl font-black text-white font-mono tracking-tight text-emerald-400">
                  {formattedSavings}
                  <span className="text-xs font-normal text-slate-400 font-sans block sm:inline sm:ml-2">
                    per year
                  </span>
                </div>
              </div>

              {/* Secondary Metrics Grid */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-800/80">
                {/* Metric A: Energy Saved */}
                <div className="p-3 bg-slate-900/60 border border-slate-800">
                  <div className="text-[11px] text-slate-400 flex items-center gap-1 mb-1">
                    <Zap className="w-3.5 h-3.5 text-amber-400" />
                    <span>Energy Conserved</span>
                  </div>
                  <div className="text-xl font-bold font-mono text-white">
                    {(annualKwhSaved / 1000000).toFixed(2)} MWh
                  </div>
                  <div className="text-[10px] text-slate-500 font-mono mt-0.5">
                    {annualKwhSaved.toLocaleString()} kWh/yr
                  </div>
                </div>

                {/* Metric B: Carbon Abatement */}
                <div className="p-3 bg-slate-900/60 border border-slate-800">
                  <div className="text-[11px] text-slate-400 flex items-center gap-1 mb-1">
                    <Leaf className="w-3.5 h-3.5 text-emerald-400" />
                    <span>CO₂ Abatement</span>
                  </div>
                  <div className="text-xl font-bold font-mono text-white">
                    {carbonTonsAbated.toLocaleString()} MT
                  </div>
                  <div className="text-[10px] text-emerald-400 font-mono mt-0.5">
                    &asymp; {equivalentTrees.toLocaleString()} trees planted
                  </div>
                </div>
              </div>

              {/* ROI Payback Period Box */}
              <div className="p-3.5 bg-blue-500/10 border border-blue-500/20 text-xs">
                <div className="flex items-center justify-between text-slate-300 font-medium">
                  <span>Projected Payback Horizon:</span>
                  <span className="font-mono text-white font-bold">&asymp; 3.8 to 5.2 Months</span>
                </div>
                <div className="text-[11px] text-slate-400 mt-1">
                  CapEx recovered rapidly via algorithmic chiller setpoint modulation and peak-shaving.
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-6 mt-6 border-t border-slate-800">
              <Link
                href="/contact"
                className="w-full bg-[#0066ff] hover:bg-[#0052cc] text-white py-3 px-5 text-sm font-semibold flex items-center justify-center gap-2 transition-colors shadow-lg cursor-pointer text-center"
              >
                <span>Request Custom Facility Assessment</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <div className="text-[11px] text-slate-400 text-center mt-2 font-mono">
                Complimentary 48-Hour Technical Feasibility Analysis
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
