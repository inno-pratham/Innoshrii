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
  title: {
    default: "InnoShri Technologies | ResilBiz-AI Platform for Mission-Critical Infrastructure",
    template: "%s | InnoShri Technologies",
  },
  description:
    "InnoShri develops ResilBiz-AI: autonomous closed-loop intelligence and predictive maintenance for hyperscale data centres, airports, pharmaceutical cleanrooms, and smart city infrastructure worldwide.",
  keywords: [
    "Critical Infrastructure AI",
    "Predictive Maintenance Software",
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
    "ResilBiz-AI",
    "ResilBiz WEA",
    "ResilBiz EAM",
    "ResilBiz CBM",
    "ResilBiz OEX",
    "ResilBiz Growth",
    "InnoShri Technologies Pune",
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
    title: "InnoShri Technologies | ResilBiz-AI Enterprise Platform",
    description:
      "Autonomous intelligence and predictive automation for mission-critical infrastructure facilities.",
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
    title: "InnoShri | ResilBiz-AI Infrastructure Intelligence",
    description:
      "AI predictive maintenance and energy optimization for data centers, airports, and smart cities.",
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
      "alternateName": "InnoShri Pvt. Ltd.",
      "url": "https://innoshri.com",
      "logo": "https://innoshri.com/assets/logo-cube.svg",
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
      "sameAs": [
        "https://linkedin.com",
        "https://twitter.com",
        "https://instagram.com",
        "https://facebook.com",
      ],
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://innoshri.com/#software",
      "name": "ResilBiz-AI",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Linux, Cloud, Edge Gateways",
      "description":
        "Enterprise industrial AI platform providing physics-informed closed-loop automation, predictive maintenance, and energy optimization for critical infrastructure facilities.",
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
