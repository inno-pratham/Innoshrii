export default function AdvantageSection() {
  const advantages = [
    {
      title: "Unified Intelligence",
      description: "Connect operational systems and data across multiple sites through one central platform."
    },
    {
      title: "Flexible Solutions",
      description: "Choose the products, modules and KPIs that match your operational requirements."
    },
    {
      title: "AI-Driven Insights",
      description: "Use predictive analytics and AI-powered intelligence to identify issues and support better decisions."
    },
    {
      title: "Flexible Deployment",
      description: "Deploy across individual sites or enterprise-wide operations, according to your business needs."
    }
  ];

  return (
    <section id="advantages" className="bg-[#161f32] text-white py-20">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        {/* Heading (Figma Node 372:2757): Underline equal to text size */}
        <div className="flex flex-col items-center text-center max-w-[950px] mx-auto mb-14">
          <div className="inline-block border-b-2 border-[#55a6ff] pb-1 text-xs sm:text-sm font-semibold uppercase tracking-widest text-[#eeeff1] mb-6">
            THE RESILBIZ-AI ADVANTAGE
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight mb-4">
            Intelligence That Adapts to Your Operations.
          </h2>
          <p className="text-[#ebedef] text-base sm:text-lg leading-relaxed max-w-[850px]">
            A unified platform designed to connect systems, generate actionable insights and adapt to the evolving needs of your enterprise.
          </p>
        </div>

        {/* 4-Row Dark Card with Blue Dots (rounded-lg without excessive rounding) */}
        <div className="max-w-[1054px] mx-auto bg-[#202d45] rounded-lg p-6 sm:p-12 border border-slate-700/60 shadow-xl flex flex-col divide-y divide-slate-700/80">
          {advantages.map((item, idx) => (
            <div
              key={idx}
              className={`flex flex-col md:flex-row md:items-center gap-4 md:gap-10 ${
                idx === 0 ? "pb-6" : idx === advantages.length - 1 ? "pt-6" : "py-6"
              }`}
            >
              <div className="flex items-center gap-3.5 md:w-[300px] shrink-0">
                {/* Glowing Blue Dot Indicator */}
                <div className="w-3.5 h-3.5 rounded-full bg-[rgba(85,166,255,0.4)] flex items-center justify-center shrink-0">
                  <div className="w-2 h-2 rounded-full bg-[#55a6ff]" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#55a6ff]">
                  {item.title}
                </h3>
              </div>

              <p className="text-[#dae1ec] text-base sm:text-lg font-medium leading-relaxed flex-1">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
