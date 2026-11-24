import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function JoinTeamSection() {
  return (
    <section className="bg-white py-14 sm:py-16">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        {/* Light Blue Box with subtle rounded-lg matching Figma Screenshot 7 */}
        <div className="max-w-[1240px] mx-auto bg-[#e1effe]/80 border border-[#b9dbfe] rounded-lg p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
          <div className="max-w-[750px]">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#045fc8] mb-2 tracking-tight">
              Join Our Team
            </h2>
            <p className="text-slate-700 text-base leading-relaxed">
              Explore our open positions and find a role where you can make a measurable impact from day one.
            </p>
          </div>

          <div className="shrink-0">
            <Link
              href="/careers"
              className="h-[42px] px-5 bg-[#0066ff] hover:bg-[#0052cc] text-white rounded-full font-medium text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>Explore careers</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
