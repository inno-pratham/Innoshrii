import Image from "next/image";

const BRAND_LOGOS = [
  { name: "Amaala", src: "/brand_logos/amaala_logo.svg.svg" },
  { name: "Red Sea Global", src: "/brand_logos/red_sea_global_logo.svg.svg" },
  { name: "Torrent Power", src: "/brand_logos/torrent_power_logo.svg.svg" },
  { name: "Persistent Systems", src: "/brand_logos/persistent_systems_logo.svg.svg" },
  { name: "Abbott", src: "/brand_logos/abbott_logo.svg.svg" },
  { name: "Cipla", src: "/brand_logos/cipla_logo.svg.svg" },
  { name: "Dr. Reddy's", src: "/brand_logos/dr_reddys_laboratories_ltd_logo.svg.svg" },
  { name: "Baxter", src: "/brand_logos/baxter_logo.svg.svg" },
  { name: "Bliss GVS", src: "/brand_logos/bliss_gvs_logo.svg.svg" },
  { name: "Eisai", src: "/brand_logos/eisai_logo.svg.svg" },
  { name: "Emcure", src: "/brand_logos/emcure_pharmaceuticals_ltd_logo.svg.svg" },
  { name: "HPL India", src: "/brand_logos/hpl_india_logo.svg.svg" },
];

export default function DeploymentsSection() {
  return (
    <section id="deployments" className="bg-[#031723] pt-6 pb-2 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 mb-5 text-center">
        <h2 className="text-xs sm:text-sm font-semibold tracking-widest text-[#e5e5e5] uppercase">
          OUR DEPLOYMENTS
        </h2>
      </div>

      {/* Infinite loop marquee with white background bar */}
      <div className="w-full bg-white py-4 sm:py-5 shadow-sm overflow-hidden flex">
        <div className="flex items-center animate-marquee select-none shrink-0">
          {/* First set of brand logos */}
          {BRAND_LOGOS.map((logo, idx) => (
            <div
              key={`logo-1-${idx}`}
              className={`relative mx-6 sm:mx-8 flex items-center justify-center shrink-0 ${
                logo.name === "HPL India"
                  ? "h-14 sm:h-16 w-44 sm:w-52 scale-125"
                  : "h-9 sm:h-11 w-32 sm:w-36"
              }`}
            >
              <Image
                src={logo.src}
                alt={`${logo.name} deployment`}
                fill
                className="object-contain"
                priority={idx < 6}
              />
            </div>
          ))}

          {/* Duplicate set for seamless continuous 100% infinite loop */}
          {BRAND_LOGOS.map((logo, idx) => (
            <div
              key={`logo-2-${idx}`}
              className={`relative mx-6 sm:mx-8 flex items-center justify-center shrink-0 ${
                logo.name === "HPL India"
                  ? "h-14 sm:h-16 w-44 sm:w-52 scale-125"
                  : "h-9 sm:h-11 w-32 sm:w-36"
              }`}
            >
              <Image
                src={logo.src}
                alt={`${logo.name} deployment duplicate`}
                fill
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
