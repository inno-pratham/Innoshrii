import type { Metadata } from "next";
import { Inter, Manrope, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/layout/SmoothScroll";
import CookieConsent from "@/components/layout/CookieConsent";
import FloatingActions from "@/components/layout/FloatingActions";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://innoshri.com"),
  alternates: {
    canonical: "https://innoshri.com",
  },
  title: {
    default: "InnoShri Technologies | ResilBiz-AI Enterprise Platform | Siemens Partner",
    template: "%s | InnoShri Technologies",
  },
  description:
    "InnoShri develops ResilBiz-AI: autonomous closed-loop intelligence, predictive maintenance, and IT-OT convergence for hyperscale data centres, airports, pharmaceutical cleanrooms, and smart city infrastructure worldwide. Official Siemens Ecosystem Partner.",
  keywords: [
    "Siemens Partner Ecosystem",
    "Siemens Ecosystem InnoShri",
    "Siemens Desigo CC Integration",
    "Siemens BMS AI Solutions",
    "IT-OT Convergence Siemens",
    "SORIS NORIS Driver Development",
    "ResilOps Utility Monitoring",
    "ResilBiz-AI Platform",
    "ResilBiz SBP Paperless Compliance",
    "ResilBiz WEA Workplace Energy Analytics",
    "ResilBiz EAM Enterprise Asset Management",
    "ResilBiz CBM Condition Based Monitoring",
    "ResilBiz OEX Operational Excellence",
    "ResilBiz Growth Enterprise Scale",
    "Critical Infrastructure AI",
    "Predictive Maintenance Software India",
    "Condition Based Monitoring CBM",
    "Enterprise Asset Management EAM",
    "Workplace Energy Analytics WEA",
    "Operational Excellence OEX",
    "Data Center PUE Optimization",
    "Hyperscale DCIM Telemetry",
    "Airport Facility Management",
    "SCADA AI Integration",
    "BACnet IP Integration",
    "Modbus RTU TCP Telemetry",
    "OPC UA Industrial Automation",
    "Closed-Loop Supervisory Control",
    "BMS Optimization",
    "Building Automation Systems India",
    "InnoShri Technologies Pune",
    "InnoShri Pvt Ltd Baner",
    "ISO 50001 Energy Management",
    "Cleanroom Environmental Monitoring",
    "Pharmaceutical Cold Chain Compliance 21 CFR Part 11",
    "Smart City Telemetry Platform",
    "Industrial IoT Edge AI",
    "Chiller Plant Optimization",
    "HVAC Delta-T Syndrome Prevention",
    "Energy Conservation Software Enterprise",
  ],
  authors: [{ name: "InnoShri Pvt. Ltd.", url: "https://innoshri.com" }],
  creator: "InnoShri Technologies",
  publisher: "InnoShri Pvt. Ltd.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://innoshri.com",
    title: "InnoShri Technologies | ResilBiz-AI Enterprise Platform | Siemens Partner",
    description:
      "Autonomous intelligence, predictive maintenance, and closed-loop automation for mission-critical infrastructure facilities. Official Siemens Ecosystem Partner.",
    siteName: "InnoShri Technologies",
    images: [
      {
        url: "/assets/capabilities-ai.png",
        width: 1200,
        height: 630,
        alt: "InnoShri ResilBiz-AI Platform Interface",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "InnoShri | ResilBiz-AI Infrastructure Intelligence | Siemens Partner",
    description:
      "AI predictive maintenance and energy optimization for data centers, airports, and smart cities. Siemens Ecosystem Partner.",
    images: ["/assets/capabilities-ai.png"],
    creator: "@innoshri",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
};

const jsonLdOrg = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://innoshri.com/#organization",
      "name": "InnoShri Technologies",
      "legalName": "InnoShri Private Limited",
      "alternateName": ["InnoShri", "Innoshri Pvt. Ltd."],
      "url": "https://innoshri.com",
      "logo": "https://innoshri.com/assets/logo-cube.svg",
      "foundingDate": "2016-02-17",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "DS Ikon, 4th Floor, Laxman Nagar, Baner",
        "addressLocality": "Pune",
        "addressRegion": "Maharashtra",
        "postalCode": "411045",
        "addressCountry": "IN",
      },
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+91 999999999",
        "contactType": "customer service",
        "email": "contact.us@innoshri.com",
        "availableLanguage": ["English", "Hindi"],
      },
      "memberOf": {
        "@type": "Organization",
        "name": "Siemens Partner Ecosystem",
        "url": "https://www.siemens.com/en-us/ecosystem/innoshri/",
      },
      "sameAs": [
        "https://www.siemens.com/en-us/ecosystem/innoshri/",
        "https://www.linkedin.com/company/innoshri/",
        "https://tracxn.com/d/company/innoshri",
        "https://www.zaubacorp.com/company/INNOSHRI-PRIVATE-LIMITED/U72900PN2016PTC158434",
        "https://thecompanycheck.com/company/innoshri-private-limited/U72900PN2016PTC158434",
      ],
      "knowsAbout": [
        "Siemens Desigo CC Integration",
        "Siemens Building Management Systems (BMS)",
        "IT-OT Convergence",
        "SORIS NORIS Driver Development",
        "ResilOps Utility Monitoring",
        "Closed-Loop Supervisory Control",
        "Condition-Based Monitoring (CBM)",
        "Enterprise Asset Management (EAM)",
        "Workplace Energy Analytics (WEA)",
        "Operational Excellence (OEX)",
        "Predictive Maintenance Machine Learning",
        "Data Center Infrastructure Management (DCIM)",
        "SCADA and Industrial Automation (OPC UA, BACnet, Modbus)",
        "Cleanroom Environmental Monitoring 21 CFR Part 11",
      ],
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://innoshri.com/#software",
      "name": "ResilBiz-AI",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Linux, Cloud, Edge Gateways",
      "description":
        "Enterprise industrial AI platform providing physics-informed closed-loop automation, predictive maintenance, and energy optimization for critical infrastructure facilities. Integrates with Siemens Desigo CC and major SCADA platforms.",
      "publisher": {
        "@id": "https://innoshri.com/#organization",
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://innoshri.com/#website",
      "url": "https://innoshri.com",
      "name": "InnoShri Technologies",
      "publisher": {
        "@id": "https://innoshri.com/#organization",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable} ${outfit.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOrg) }}
        />
      </head>
      <body className="font-sans antialiased text-[#1e293b] bg-[#031723] selection:bg-[#045fc8] selection:text-white">
        <SmoothScroll>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <CookieConsent />
          <FloatingActions />
        </SmoothScroll>
      </body>
    </html>
  );
}
