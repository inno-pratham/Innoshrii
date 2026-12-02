"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Pin } from "lucide-react";

export const REGIONS_DATA = [
  {
    id: "middle-east",
    name: "Middle East",
    tagline: "Powering smart cities and infrastructure",
    completed: "30+ Projects Completed",
    leftCol: ["United Arab Emirates", "Qatar"],
    rightCol: ["United Arab Emirates", "Saudi Arabia"]
  },
  {
    id: "apac",
    name: "Asia Pacific",
    tagline: "Leading innovation across hyperscale technology hubs",
    completed: "15+ Projects Completed",
    leftCol: ["India", "Singapore"],
    rightCol: ["Malaysia"]
  },
  {
    id: "oceania",
    name: "Oceania",
    tagline: "Sustainable energy & infrastructure solutions",
    completed: "5+ Projects Completed",
    leftCol: ["Australia"],
    rightCol: ["New Zealand"]
  }
];

function CounterNumber({
  target,
  suffix = "",
  decimals = 0
}: {
  target: number;
  suffix?: string;
  decimals?: number;
}) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const duration = 1800; // 1.8s smooth transition
          const startTime = performance.now();

          const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const currentVal = easeOut * target;
            setCount(currentVal);

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setCount(target);
            }
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.2 }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [hasAnimated, target]);

  return (
    <span ref={ref}>
      {decimals > 0 ? count.toFixed(decimals) : Math.floor(count)}
      {suffix}
    </span>
  );
}

export default function GlobalFootprint() {
  return (
    <section id="global" className="py-10 sm:py-12 bg-[#f3f7fc] text-slate-900 overflow-hidden relative">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        {/* Section Heading: Underline equal to text size */}
        <div className="flex flex-col items-center text-center max-w-[1100px] mx-auto mb-6 sm:mb-8">
          <span className="inline-block border-b-2 border-[#0066ff] pb-1 text-[12px] font-bold tracking-[0.2em] text-[#0066ff] uppercase mb-3">
            OUR GLOBAL FOOTPRINT
          </span>

          <h2 className="text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight mb-3">
            Technology That Connects Operations Across Borders.
          </h2>

          <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-[950px]">
            Our solutions support critical infrastructure and enterprise operations across multiple regions,
            with deployment experience spanning the Middle East, Asia-Pacific and beyond.
          </p>
        </div>

        {/* Map directly on the light blue background with balanced card alignment */}
        <div className="relative w-full aspect-[2174/1100] min-h-[180px] sm:min-h-[340px]">
          <Image
            src="/assets/world-map.svg"
            alt="Global Footprint Map"
            fill
            className="object-contain opacity-80"
            priority
          />

          {/* Desktop Overlaid Region Cards with Exact Figma Alignment */}
          <div className="hidden lg:block absolute inset-0 pointer-events-none">
            {/* 1. Middle East Card (Aligned above Gulf region) */}
            <div className="absolute top-[6%] left-[30%] pointer-events-auto w-[320px] bg-white rounded-lg border-2 border-[#045fc8] p-5 shadow-lg">
              <h3 className="text-xl font-bold text-slate-900">Middle East</h3>
              <p className="text-xs text-slate-600 mb-3">Powering smart cities and infrastructure</p>

              <div className="border-t border-slate-200 pt-3 pb-3 grid grid-cols-2 gap-2 text-xs">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-1.5 text-slate-900 font-medium">
                    <Pin className="w-3.5 h-3.5 text-[#045fc8] shrink-0" />
                    <span>United Arab Emirates</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-900 font-medium">
                    <Pin className="w-3.5 h-3.5 text-[#045fc8] shrink-0" />
                    <span>Qatar</span>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-1.5 text-slate-900 font-medium">
                    <Pin className="w-3.5 h-3.5 text-[#045fc8] shrink-0" />
                    <span>United Arab Emirates</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-900 font-medium">
                    <Pin className="w-3.5 h-3.5 text-[#045fc8] shrink-0" />
                    <span>Saudi Arabia</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-200 pt-3 text-base font-bold text-slate-900">
                30+ Projects Completed
              </div>

              {/* Dashed pointer line */}
              <div className="absolute -bottom-12 left-[50%] w-3 h-3 rounded-full bg-[#045fc8] -translate-x-1/2" />
              <div className="absolute -bottom-12 left-[50%] h-12 w-[2px] border-l-2 border-dashed border-[#045fc8] -translate-x-1/2" />
            </div>

            {/* 2. Asia Pacific Card (Aligned below South & Southeast Asia) */}
            <div className="absolute bottom-[4%] left-[48%] pointer-events-auto w-[320px] bg-white rounded-lg border-2 border-[#045fc8] p-5 shadow-lg">
              <h3 className="text-xl font-bold text-slate-900">Asia Pacific</h3>
              <p className="text-xs text-slate-600 mb-3">Leading innovation in technology hubs</p>

              <div className="border-t border-slate-200 pt-3 pb-3 grid grid-cols-2 gap-2 text-xs">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-1.5 text-slate-900 font-medium">
                    <Pin className="w-3.5 h-3.5 text-[#045fc8] shrink-0" />
                    <span>India</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-900 font-medium">
                    <Pin className="w-3.5 h-3.5 text-[#045fc8] shrink-0" />
                    <span>Singapore</span>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-1.5 text-slate-900 font-medium">
                    <Pin className="w-3.5 h-3.5 text-[#045fc8] shrink-0" />
                    <span>Malaysia</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-200 pt-3 text-base font-bold text-slate-900">
                15+ Projects Completed
              </div>

              {/* Dashed pointer line */}
              <div className="absolute -top-12 left-[30%] w-3 h-3 rounded-full bg-[#045fc8] -translate-x-1/2" />
              <div className="absolute -top-12 left-[30%] h-12 w-[2px] border-l-2 border-dashed border-[#045fc8] -translate-x-1/2" />
            </div>

            {/* 3. Oceania Card (Aligned over Australia / New Zealand) */}
            <div className="absolute top-[38%] right-[4%] pointer-events-auto w-[310px] bg-white rounded-lg border-2 border-[#045fc8] p-5 shadow-lg">
              <h3 className="text-xl font-bold text-slate-900">Oceania</h3>
              <p className="text-xs text-slate-600 mb-3">Sustainable infrastructure solutions</p>

              <div className="border-t border-slate-200 pt-3 pb-3 grid grid-cols-2 gap-2 text-xs">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-1.5 text-slate-900 font-medium">
                    <Pin className="w-3.5 h-3.5 text-[#045fc8] shrink-0" />
                    <span>Australia</span>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-1.5 text-slate-900 font-medium">
                    <Pin className="w-3.5 h-3.5 text-[#045fc8] shrink-0" />
                    <span>New Zealand</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-200 pt-3 text-base font-bold text-slate-900">
                5+ Projects Completed
              </div>

              {/* Dashed pointer line */}
              <div className="absolute top-[108%] left-[45%] w-3 h-3 rounded-full bg-[#045fc8] -translate-x-1/2" />
              <div className="absolute top-[100%] left-[45%] h-6 w-[2px] border-l-2 border-dashed border-[#045fc8] -translate-x-1/2" />
            </div>
          </div>
        </div>

        {/* Mobile / Tablet 3 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6 lg:hidden">
          {REGIONS_DATA.map((r) => (
            <div
              key={r.id}
              className="bg-white rounded-lg border-2 border-[#045fc8] p-5 shadow-sm"
            >
              <h3 className="text-lg font-bold text-slate-900">{r.name}</h3>
              <p className="text-xs text-slate-600 mb-3">{r.tagline}</p>
              <div className="border-t border-slate-200 pt-2 pb-2 flex flex-wrap gap-2 text-xs">
                {r.leftCol.concat(r.rightCol).map((c, idx) => (
                  <span key={idx} className="inline-flex items-center gap-1 text-slate-900 font-medium">
                    <Pin className="w-3 h-3 text-[#045fc8]" />
                    {c}
                  </span>
                ))}
              </div>
              <div className="border-t border-slate-200 pt-2 text-sm font-bold text-slate-900">
                {r.completed}
              </div>
            </div>
          ))}
        </div>

        {/* 4 Animated Metrics Row: Numbers Animate from 0 */}
        <div className="pt-5 pb-0 max-w-[1200px] mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 text-center lg:divide-x divide-slate-300">
            {/* Metric 1 */}
            <div className="flex flex-col items-center">
              <span className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#0066ff] tracking-tight mb-1.5">
                <CounterNumber target={50} suffix="+" />
              </span>
              <span className="text-xs sm:text-base font-semibold text-slate-700">
                Completed Projects
              </span>
            </div>

            {/* Metric 2 */}
            <div className="flex flex-col items-center">
              <span className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#0066ff] tracking-tight mb-1.5">
                <CounterNumber target={100} suffix="+" />
              </span>
              <span className="text-xs sm:text-base font-semibold text-slate-700">
                Happy Clients
              </span>
            </div>

            {/* Metric 3 */}
            <div className="flex flex-col items-center">
              <span className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#0066ff] tracking-tight mb-1.5">
                <CounterNumber target={25} suffix="+" />
              </span>
              <span className="text-xs sm:text-base font-semibold text-slate-700">
                Countries Served
              </span>
            </div>

            {/* Metric 4 */}
            <div className="flex flex-col items-center">
              <span className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#0066ff] tracking-tight mb-1.5">
                <CounterNumber target={99.9} suffix="%" decimals={1} />
              </span>
              <span className="text-xs sm:text-base font-semibold text-slate-700">
                Client Satisfaction
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
