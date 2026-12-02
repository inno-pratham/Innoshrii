"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const FAQ_DATA = [
  {
    id: "faq-1",
    question: "What is ResilBiz-AI?",
    answer:
      "ResilBiz-AI is an enterprise intelligence platform designed for critical infrastructure, data centres, smart cities, and industrial facilities to monitor, predict, and automate operational workflows."
  },
  {
    id: "faq-2",
    question: "What industries does ResilBiz-AI support?",
    answer:
      "ResilBiz-AI supports data centres, manufacturing, pharmaceutical facilities, commercial buildings, airports, transport hubs and other critical infrastructure environments."
  },
  {
    id: "faq-3",
    question: "Can ResilBiz-AI integrate with existing BMS, SCADA and IoT systems?",
    answer:
      "Yes. The platform is designed with open protocols and flexible connectors to integrate with existing BMS, SCADA, PLC, IoT sensors and legacy ERP architectures without replacing installed hardware."
  },
  {
    id: "faq-4",
    question: "How long does deployment usually take?",
    answer:
      "Depending on the scope, initial pilot deployments can be active within 2 to 4 weeks. Full enterprise rollouts across multiple facilities typically range from 6 to 12 weeks with dedicated support."
  },
  {
    id: "faq-5",
    question: "Can we begin with a single product and scale later?",
    answer:
      "Absolutely. Organisations frequently start with WEA (Water, Energy & Air) or EAM (Enterprise Asset Management) and modularly expand into CBM, OEX and Growth as operational maturity increases."
  },
  {
    id: "faq-6",
    question: "Is ResilBiz-AI available on-premise and in the cloud?",
    answer:
      "Yes, we offer hybrid cloud, private cloud (AWS, Azure, GCP) and fully air-gapped on-premise deployments compliant with stringent enterprise security frameworks."
  }
];

// Exact ant-design_close-outlined.svg from Figma assets
function CloseIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M18.7472 3.89858C18.7478 3.89875 18.7483 3.899 18.7492 3.89996L20.1013 5.25207C20.1023 5.25303 20.1025 5.25348 20.1027 5.25404C20.1029 5.25456 20.1029 5.25514 20.1027 5.25566C20.1025 5.2562 20.1023 5.25664 20.1013 5.2576L13.3583 12.0006L20.1013 18.7437C20.1023 18.7446 20.1025 18.7451 20.1027 18.7456C20.1029 18.7462 20.1029 18.7467 20.1027 18.7473C20.1025 18.7478 20.1023 18.7483 20.1013 18.7492L18.7492 20.1013C18.7483 20.1023 18.7478 20.1025 18.7472 20.1027C18.7467 20.1029 18.7462 20.1029 18.7456 20.1027C18.7451 20.1025 18.7446 20.1023 18.7437 20.1013L12.0006 13.3583L5.2576 20.1013C5.25667 20.1023 5.2562 20.1025 5.25566 20.1027C5.25512 20.1029 5.25455 20.1029 5.25402 20.1027C5.2535 20.1025 5.25303 20.1023 5.25207 20.1013L3.89996 18.7492C3.899 18.7483 3.89875 18.7478 3.89858 18.7472C3.89839 18.7467 3.89839 18.7462 3.89858 18.7456C3.89875 18.7451 3.899 18.7446 3.89996 18.7437L10.643 12.0006L3.89996 5.2576C3.899 5.25667 3.89875 5.2562 3.89858 5.25566C3.89842 5.25512 3.89842 5.25455 3.89858 5.25402C3.89875 5.2535 3.899 5.25303 3.89996 5.25207L5.25207 3.89996C5.25303 3.899 5.25348 3.89875 5.25404 3.89858C5.25456 3.89839 5.25514 3.89839 5.25566 3.89858C5.2562 3.89875 5.25664 3.899 5.2576 3.89996L12.0006 10.643L18.7437 3.89996C18.7446 3.899 18.7451 3.89875 18.7456 3.89858C18.7462 3.89842 18.7467 3.89842 18.7473 3.89858H18.7472Z"
        fillRule="evenodd"
        clipRule="evenodd"
      />
    </svg>
  );
}

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(1); // Default item 2 open matching Figma screenshot

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="bg-[#031723] text-white py-10 sm:py-14 relative">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        {/* Section Heading: Underline equal to text size directly under "NEED TO KNOW MORE?" */}
        <div className="flex flex-col items-center text-center max-w-[1050px] mx-auto mb-8 sm:mb-10">
          <div className="flex flex-col items-center mb-3">
            <span className="inline-block border-b-2 border-[#0066ff] pb-1 text-[12px] sm:text-[13px] font-bold tracking-[0.25em] text-[#61aaff] uppercase">
              NEED TO KNOW MORE?
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight mb-3">
            Questions? We&apos;ve Got You Covered.
          </h2>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-[900px]">
            Find answers about ResilBiz-AI, our solutions, integrations and deployment options to understand
            how our technology fits your operational needs.
          </p>
        </div>

        {/* Accordions List (Figma Frame 189 - bg-[#182334], clean close icon, broad line separator touching both sides) */}
        <div className="max-w-[1100px] mx-auto space-y-3.5">
          {FAQ_DATA.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.id}
                className="bg-[#182334] rounded-lg overflow-hidden transition-colors"
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full px-6 sm:px-8 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="text-lg sm:text-xl font-bold text-white">
                    {item.question}
                  </span>
                  <div className="shrink-0 text-[#38bdf8] hover:text-[#7dd3fc] transition-colors">
                    {isOpen ? (
                      <CloseIcon className="w-5 h-5 text-[#38bdf8]" />
                    ) : (
                      <Plus className="w-5 h-5 stroke-[2.5]" />
                    )}
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      {/* Broad Line Separator in Question Touching Both Sides (Full width without margin) */}
                      <div className="w-full border-t border-slate-700/60" />

                      <div className="px-6 sm:px-8 py-5 text-slate-300 text-sm sm:text-base leading-relaxed">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
