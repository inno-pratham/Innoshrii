import Link from "next/link";
import { MessageSquare } from "lucide-react";

export default function CtaCardSection() {
  return (
    <section className="bg-white py-8 sm:py-10 px-6 lg:px-16">
      <div
        className="max-w-[1100px] mx-auto rounded-lg p-6 sm:p-10 text-center text-white border border-[#ccc] drop-shadow-[0px_10px_30px_rgba(4,95,200,0.25)] relative overflow-hidden"
        style={{
          backgroundImage: "linear-gradient(90deg, rgb(5, 119, 250) 0%, rgb(3, 83, 175) 50%, rgb(3, 65, 137) 75%, rgb(2, 48, 100) 100%)"
        }}
      >
        <div className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-[#e5e8eb] mb-3">
          INTELLIGENCE FOR CRITICAL INFRASTRUCTURE
        </div>

        <h2 className="text-3xl sm:text-5xl font-bold text-white mb-4 tracking-tight leading-[1.1]">
          One Platform. Endless Possibilities.
        </h2>

        <p className="text-base sm:text-lg text-[#e5e8eb] max-w-[850px] mx-auto leading-relaxed mb-7">
          Start with the solution your business needs and expand as your operations grow.
          ResilBiz-AI connects five specialised products to bring greater visibility, efficiency and
          intelligence to your enterprise.
        </p>

        <Link
          href="/contact"
          className="h-[42px] px-5 bg-white text-black hover:bg-slate-100 rounded-full font-medium text-sm inline-flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
        >
          <MessageSquare className="w-4 h-4 text-black" />
          <span>Talk to our team</span>
        </Link>
      </div>
    </section>
  );
}
