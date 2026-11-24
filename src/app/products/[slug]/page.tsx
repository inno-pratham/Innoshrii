import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { PRODUCTS_DATA } from "@/lib/products-data";
import {
  Wand2,
  TrendingUp,
  Activity,
  Fingerprint,
  Sliders,
  Zap,
  Database,
  Cpu,
  Wallet,
  ShieldCheck,
  Gauge,
  ArrowUpRight,
  Calendar,
  Clock,
  LayoutDashboard,
  FileText,
  Search,
  CheckCircle2,
  Globe,
  Sparkles,
  Lock,
  Workflow
} from "lucide-react";

export function generateStaticParams() {
  return PRODUCTS_DATA.map((p) => ({
    slug: p.slug
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS_DATA.find((p) => p.slug === slug);
  if (!product) return {};

  const heroTitle = product.heroTitle || product.name;

  return {
    title: `ResilBiz-AI ${product.code} - ${heroTitle} | InnoShri Technologies | Siemens Partner`,
    description: `${heroTitle}. ${product.shortDesc} InnoShri Technologies is an official Siemens Ecosystem Partner.`,
    alternates: {
      canonical: `https://innoshri.com/products/${slug}`,
    },
    openGraph: {
      title: `ResilBiz-AI ${product.code} | InnoShri Technologies`,
      description: product.shortDesc,
      url: `https://innoshri.com/products/${slug}`,
      images: [
        {
          url: "/assets/frame-377.png",
          width: 1200,
          height: 630,
          alt: `ResilBiz-AI ${product.code} Interface Overview`,
        },
      ],
    },
    keywords: [
      `ResilBiz-AI ${product.code}`,
      product.name,
      heroTitle,
      "Siemens Partner Ecosystem",
      "Siemens Desigo CC Integration",
      "Predictive Maintenance AI",
      "Critical Infrastructure Software",
      "InnoShri Technologies",
    ],
  };
}

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

function renderCapabilityIcon(icon?: string) {
  switch (icon) {
    case "wand":
      return <Wand2 className="w-10 h-10 text-[#0066ff] stroke-[2]" />;
    case "chart":
      return <TrendingUp className="w-10 h-10 text-[#0066ff] stroke-[2]" />;
    case "activity":
      return <Activity className="w-10 h-10 text-[#0066ff] stroke-[2]" />;
    case "fingerprint":
      return <Fingerprint className="w-10 h-10 text-[#0066ff] stroke-[2]" />;
    case "sliders":
      return <Sliders className="w-10 h-10 text-[#0066ff] stroke-[2]" />;
    case "zap":
      return <Zap className="w-10 h-10 text-[#0066ff] stroke-[2]" />;
    case "database":
      return <Database className="w-10 h-10 text-[#0066ff] stroke-[2]" />;
    case "workflow":
      return <Workflow className="w-10 h-10 text-[#0066ff] stroke-[2]" />;
    case "wallet":
      return <Wallet className="w-10 h-10 text-[#0066ff] stroke-[2]" />;
    case "calendar":
      return <Calendar className="w-10 h-10 text-[#0066ff] stroke-[2]" />;
    case "clock":
      return <Clock className="w-10 h-10 text-[#0066ff] stroke-[2]" />;
    case "shield":
      return <ShieldCheck className="w-10 h-10 text-[#0066ff] stroke-[2]" />;
    case "dashboard":
      return <LayoutDashboard className="w-10 h-10 text-[#0066ff] stroke-[2]" />;
    case "file":
      return <FileText className="w-10 h-10 text-[#0066ff] stroke-[2]" />;
    case "search":
      return <Search className="w-10 h-10 text-[#0066ff] stroke-[2]" />;
    case "check":
      return <CheckCircle2 className="w-10 h-10 text-[#0066ff] stroke-[2]" />;
    case "globe":
      return <Globe className="w-10 h-10 text-[#0066ff] stroke-[2]" />;
    case "sparkles":
      return <Sparkles className="w-10 h-10 text-[#0066ff] stroke-[2]" />;
    case "lock":
      return <Lock className="w-10 h-10 text-[#0066ff] stroke-[2]" />;
    default:
      return <Cpu className="w-10 h-10 text-[#0066ff] stroke-[2]" />;
  }
}

function renderImpactIcon(icon?: string) {
  switch (icon) {
    case "wallet":
      return <Wallet className="w-10 h-10 text-[#0066ff] stroke-[2]" />;
    case "shield":
      return <ShieldCheck className="w-10 h-10 text-[#0066ff] stroke-[2]" />;
    case "gauge":
      return <Gauge className="w-10 h-10 text-[#0066ff] stroke-[2]" />;
    case "growth":
      return <TrendingUp className="w-10 h-10 text-[#0066ff] stroke-[2]" />;
    default:
      return <Activity className="w-10 h-10 text-[#0066ff] stroke-[2]" />;
  }
}

function renderProcessIcon(icon?: string) {
  switch (icon) {
    case "database":
      return <Database className="w-8 h-8 text-[#38bdf8] stroke-[2]" />;
    case "brain":
      return <Cpu className="w-8 h-8 text-[#38bdf8] stroke-[2]" />;
    case "sliders":
      return <Sliders className="w-8 h-8 text-[#38bdf8] stroke-[2]" />;
    default:
      return <Activity className="w-8 h-8 text-[#38bdf8] stroke-[2]" />;
  }
}

export default function ProductDetailPage({ params }: ProductPageProps) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#031723]" />}>
      <ProductContent params={params} />
    </Suspense>
  );
}

async function ProductContent({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = PRODUCTS_DATA.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  // Staircase items - compact ascending heights
  const STAIRCASE_ITEMS = [
    { slug: "wea", code: "WEA", name: "ResilBiz-AI WEA", height: "h-16 sm:h-20", color: "text-[#0066ff]" },
    { slug: "eam", code: "EAM", name: "ResilBiz-AI EAM", height: "h-20 sm:h-26", color: "text-[#045fc8]" },
    { slug: "cbm", code: "CBM", name: "ResilBiz-AI CBM", height: "h-24 sm:h-32", color: "text-[#045fc8]" },
    { slug: "oex", code: "OEX", name: "ResilBiz-AI OEX", height: "h-28 sm:h-38", color: "text-[#045fc8]" },
    { slug: "growth", code: "Growth", name: "ResilBiz-AI Growth", height: "h-32 sm:h-44", isGrowth: true }
  ];

  return (
    <div className="bg-white">
      {/* ============================================================== */}
      {/* 1. HERO SECTION (Matching Home Hero Typography & Sizing)        */}
      {/* ============================================================== */}
      <section className="bg-[#031723] text-white pt-20 sm:pt-24 pb-8 sm:pb-12 relative overflow-hidden">
        {/* Subtle radial ambient light */}
        <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-[#045fc8]/15 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-[1440px] mx-auto px-6 lg:px-16 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Hero Content */}
            <div className="lg:col-span-6 flex flex-col items-start">
              {/* Tag pill */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#e2e5e8]/60 text-[#e2e5e8] text-xs sm:text-sm mb-4 backdrop-blur-sm font-inter">
                <span>{product.tagPill || `ResilBiz-AI • ${product.code}`}</span>
              </div>

              {/* Main Heading */}
              <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-bold text-white tracking-tight leading-[1.12] mb-3.5 font-manrope">
                {product.heroTitle || product.name}
              </h1>

              {/* Subtitle / Paragraph */}
              <p className="text-sm sm:text-base lg:text-lg text-[#bac1ca] leading-relaxed mb-6 max-w-[620px] font-inter">
                {product.heroDesc || product.shortDesc}
              </p>

              {/* CTA Button */}
              <Link
                href="/contact"
                className="h-[40px] px-6 bg-[#0066ff] hover:bg-[#0052cc] text-white rounded-full font-medium text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer font-outfit shadow-sm"
              >
                <span>Request a demo</span>
                <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
              </Link>
            </div>

            {/* Right Hero Image (No corner rounding, seamless background blend with opacity) */}
            <div className="lg:col-span-6 flex justify-center items-center">
              <div className="relative w-full aspect-[16/10] rounded-none overflow-hidden flex items-center justify-center opacity-85 hover:opacity-100 transition-opacity">
                <Image
                  src={product.heroImage || product.dashboardImage}
                  alt={product.name}
                  fill
                  className="object-contain rounded-none"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 2. CAPABILITIES GRID (Screenshots 3 & 4)                        */}
      {/* ============================================================== */}
      <section className="bg-white py-20 lg:py-28 text-slate-900">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
          {/* Section Tag */}
          <div className="text-center mb-4">
            <span className="inline-block text-xs font-bold tracking-widest text-slate-800 uppercase border-b-2 border-[#0066ff] pb-1">
              {product.code} CAPABILITIES
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center text-slate-900 tracking-tight mb-4">
            {product.capabilitiesTitle || `Intelligent ${product.code} Management`}
          </h2>

          {/* Subtitle */}
          <p className="text-slate-600 text-center max-w-[760px] mx-auto text-sm sm:text-base leading-relaxed mb-16">
            {product.capabilitiesSubtitle || product.shortDesc}
          </p>

          {/* 6 Capabilities Cards in 2 Columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-[1040px] mx-auto">
            {product.capabilitiesGrid?.map((item, idx) => (
              <div
                key={idx}
                className="border-2 border-[#0066ff] rounded-2xl p-8 sm:p-10 bg-white text-center flex flex-col items-center shadow-[0_4px_20px_rgba(0,102,255,0.06)] hover:shadow-[0_8px_30px_rgba(0,102,255,0.12)] transition-shadow"
              >
                <div className="w-12 h-12 flex items-center justify-center mb-6">
                  {renderCapabilityIcon(item.icon)}
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#0066ff] mb-3">
                  {item.number ? `${item.number}. ` : ""}{item.title}
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 3. CONNECTED INTELLIGENCE / STAIRCASE (Screenshot 5)            */}
      {/* ============================================================== */}
      <section className="bg-[#031723] text-white py-12 sm:py-16 relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
          {/* Section Tag */}
          <div className="text-center mb-4">
            <span className="inline-block text-xs font-bold tracking-widest text-[#38bdf8] uppercase border-b-2 border-[#0066ff] pb-1">
              CONNECTED INTELLIGENCE
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-2xl sm:text-4xl font-bold text-center text-white tracking-tight mb-3 font-manrope">
            One Intelligence. Five Connected Solutions.
          </h2>

          {/* Subtitle */}
          <p className="text-slate-400 text-center max-w-[760px] mx-auto text-sm sm:text-base leading-relaxed mb-10 font-inter">
            ResilBiz-AI brings five specialised solutions together through a unified intelligence platform, helping enterprises manage and optimise their operations.
          </p>

          {/* Ascending Staircase Cards */}
          <div className="max-w-[1040px] mx-auto mb-10">
            <div className="flex items-end justify-between gap-3 sm:gap-4 border-b border-[#045fc8]/40 pb-0">
              {STAIRCASE_ITEMS.map((item) => {
                const isActive = item.slug === product.slug;
                return (
                  <Link
                    key={item.slug}
                    href={`/products/${item.slug}`}
                    className={`flex-1 rounded-t-2xl flex flex-col items-center justify-center p-3 sm:p-5 transition-all text-center cursor-pointer ${item.height
                      } ${isActive
                        ? "bg-white border-2 border-[#0066ff] shadow-[0_0_30px_rgba(0,102,255,0.6)] z-10"
                        : "bg-[#cbd5e1] hover:bg-[#e2e8f0]"
                      }`}
                  >
                    {item.isGrowth ? (
                      <span className="text-xs sm:text-base font-bold leading-tight">
                        <span className="text-[#045fc8]">ResilBiz-AI </span>
                        <span className="text-[#16a34a]">Growth</span>
                      </span>
                    ) : (
                      <span
                        className={`text-xs sm:text-base font-bold leading-tight ${isActive ? "text-[#0066ff]" : "text-[#045fc8]"
                          }`}
                      >
                        {item.name}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Narrative text below staircase */}
          <div className="max-w-[850px] mx-auto text-center flex flex-col gap-6">
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              {product.ecosystemDesc1 ||
                `${product.code} contributes intelligence to this ecosystem, giving businesses greater visibility into operational efficiency and sustainability.`}
            </p>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              {product.ecosystemDesc2 ||
                `ResilBiz-AI brings five specialised solutions together through a unified intelligence platform, helping enterprises manage and optimise their operations.`}
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 4. THE PROCESS + CHALLENGES ADDRESSED (Combined Blue Section)   */}
      {/* ============================================================== */}
      <section className="bg-[#031723] text-white py-20 lg:py-28 border-t border-slate-800/80 relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
          {/* Section Tag */}
          <div className="text-center mb-4">
            <span className="inline-block text-xs font-bold tracking-widest text-[#38bdf8] uppercase border-b-2 border-[#0066ff] pb-1">
              THE PROCESS
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center text-white tracking-tight mb-4">
            {product.processTitle || `How ${product.code} Works`}
          </h2>

          {/* Subtitle */}
          <p className="text-slate-400 text-center max-w-[760px] mx-auto text-sm sm:text-base leading-relaxed mb-14">
            {product.processSubtitle ||
              `From resource monitoring to intelligent optimisation, ${product.code} turns operational data into actionable insights.`}
          </p>

          {/* Single Column Process Card (Matching Screenshot) */}
          <div className="bg-[#182334] rounded-2xl p-6 sm:p-10 border border-slate-700/60 text-white max-w-[850px] mx-auto shadow-2xl mb-16">
            <div className="flex flex-col gap-6 sm:gap-8">
              {product.processSteps?.map((step, idx) => (
                <div key={idx} className="flex items-center gap-4 sm:gap-6">
                  {/* Blue-tinted rounded square icon badge */}
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#0066ff]/20 border border-[#0066ff]/30 flex items-center justify-center text-[#38bdf8] shrink-0">
                    {renderProcessIcon(step.icon)}
                  </div>
                  {/* Step Title & Description */}
                  <div className="flex flex-col">
                    <h3 className="text-base sm:text-lg font-bold text-white mb-1">
                      {step.step ? `${step.step}. ` : ""}{step.title}
                    </h3>
                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Narrative Text: Turn Resource Data into Actionable Intelligence */}
          <div className="max-w-[800px] mx-auto text-center mb-20">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              {product.processBottomTitle || "Turn Resource Data into Actionable Intelligence."}
            </h3>
            <div className="text-slate-300 text-sm sm:text-base leading-relaxed space-y-4">
              <p>
                {product.code} brings together resource monitoring, AI-powered forecasting and intelligent analytics to give facility teams a clearer understanding of how resources are being used.
              </p>
              <p>
                By identifying consumption patterns, detecting anomalies and supporting automated optimisation through connected systems, {product.code} helps businesses improve efficiency and make informed operational decisions.
              </p>
            </div>
          </div>

          {/* Challenges Addressed (Same Blue Section) */}
          <div className="max-w-[850px] mx-auto">
            {/* Heading */}
            <h3 className="text-2xl sm:text-3xl font-bold text-white text-center mb-8">
              {product.challengesTitle || "Challenges Addressed"}
            </h3>

            {/* Figma Mockup Image */}
            <div className="relative w-full max-w-[760px] aspect-[2544/642] mx-auto mb-10 flex items-center justify-center">
              <Image
                src="/assets/frame-377.png"
                alt={`${product.code} Challenges Addressed Mockup`}
                fill
                className="object-contain"
                priority
              />
            </div>

            {/* 4 Bullet Points Stacked Vertically */}
            <div className="flex flex-col items-center">
              <ul className="flex flex-col gap-3.5 max-w-[500px] w-full text-left">
                {product.challenges?.map((challenge, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-3 text-slate-200 text-sm sm:text-base"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400 shrink-0" />
                    <span>{challenge}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 6. BUSINESS IMPACT (Screenshot 8)                               */}
      {/* ============================================================== */}
      <section className="bg-white py-20 lg:py-28 text-slate-900">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
          {/* Section Tag */}
          <div className="text-center mb-4">
            <span className="inline-block text-xs font-bold tracking-widest text-slate-800 uppercase border-b-2 border-[#0066ff] pb-1">
              BUSINESS IMPACT
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center text-slate-900 tracking-tight mb-4">
            {product.impactTitle || "Make Every Resource Count."}
          </h2>

          {/* Subtitle */}
          <p className="text-slate-600 text-center max-w-[760px] mx-auto text-sm sm:text-base leading-relaxed mb-16">
            {product.impactSubtitle ||
              "Improve operational efficiency, minimise resource waste and achieve measurable value through intelligent resource management."}
          </p>

          {/* 4 White Cards in 2x2 Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-[1040px] mx-auto">
            {product.impactCards?.map((card, idx) => (
              <div
                key={idx}
                className="border-2 border-[#0066ff] rounded-2xl p-8 sm:p-10 bg-white text-center flex flex-col items-center shadow-[0_4px_20px_rgba(0,102,255,0.06)] hover:shadow-[0_8px_30px_rgba(0,102,255,0.12)] transition-shadow"
              >
                <div className="w-12 h-12 flex items-center justify-center mb-6">
                  {renderImpactIcon(card.icon)}
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
                  {card.title}
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 7. BOTTOM CTA BANNER (Screenshot 9)                             */}
      {/* ============================================================== */}
      <section className="bg-white pb-20 lg:pb-28">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
          <div className="bg-gradient-to-r from-[#0052cc] via-[#0066ff] to-[#0052cc] rounded-3xl p-10 sm:p-14 lg:p-16 text-center text-white relative overflow-hidden shadow-2xl max-w-[1100px] mx-auto">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 tracking-tight">
              Ready to Optimise Your Resources?
            </h2>
            <p className="text-white/90 text-base sm:text-lg max-w-[650px] mx-auto mb-8 leading-relaxed">
              Discover how ResilBiz-AI {product.code} can help your enterprise track consumption, eliminate waste, and reduce utility costs.
            </p>
            <Link
              href="/contact"
              className="h-[42px] px-5 bg-white text-[#0066ff] hover:bg-slate-100 font-medium text-sm rounded-full inline-flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
            >
              <span>Request a demo</span>
              <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
