import { NextRequest, NextResponse } from "next/server";

export interface JobOpening {
  id?: string;
  slug: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[] | string;
  apply_url?: string | null;
  apply_email?: string | null;
  closes_at?: string | null;
  posted_at?: string;
  updated_at?: string;
  status?: string;
}

// Fallback seed jobs adhering to the exact InnoShri Careers API Schema
const FALLBACK_JOBS: JobOpening[] = [
  {
    id: "1",
    slug: "senior-ai-ml-engineer",
    title: "Senior AI/ML Engineer",
    department: "Engineering",
    location: "Pune, India (Hybrid)",
    type: "Full-Time",
    experience: "Senior-Role (4-7 Years)",
    description:
      "Build and deploy machine learning models for predictive maintenance, anomaly detection, and energy optimization across our ResilBiz-AI platform. Work directly with industrial telemetry from data centres, airports, and pharmaceutical cleanrooms.",
    responsibilities: [
      "Train and optimize physics-informed neural networks for thermodynamic modeling",
      "Architect and scale distributed time-series anomaly detection engines",
      "Collaborate with IoT and SCADA protocol engineers to ingest high-frequency sensor streams",
      "Optimize model inference for edge gateway and hybrid cloud execution"
    ],
    requirements: [
      "4+ years building production ML systems with Python, PyTorch or TensorFlow",
      "Hands-on experience with time-series data and streaming telemetry",
      "Experience with time-series databases (TimescaleDB, ClickHouse, or InfluxDB)",
      "Strong background in predictive maintenance or industrial automation"
    ],
    benefits: [
      "Competitive compensation package & equity options",
      "Comprehensive family medical insurance coverage",
      "Flexible hybrid work environment (Baner, Pune)",
      "Continuous R&D learning & certification budget"
    ],
    apply_url: null,
    apply_email: "careers@innoshri.com",
    closes_at: null,
    posted_at: "2026-11-20T10:00:00Z",
    updated_at: "2026-11-20T10:00:00Z",
    status: "Active",
  },
  {
    id: "2",
    slug: "senior-full-stack-engineer",
    title: "Senior Full Stack Engineer (Next.js & TypeScript)",
    department: "Engineering",
    location: "Pune, India (DS Ikon)",
    type: "Full-Time",
    experience: "4-6 Years",
    description:
      "Build mission-critical control center dashboards, interactive facility floor plans, and real-time telemetry visualizers for enterprise facility operators.",
    responsibilities: [
      "Develop responsive, high-fidelity web applications with Next.js App Router and Tailwind CSS",
      "Implement real-time WebSocket and SSE telemetry visualizers",
      "Ensure sub-second UI responsiveness across high-volume sensor datasets",
      "Work closely with product and UX teams to deliver clean enterprise experiences"
    ],
    requirements: [
      "Expert knowledge of React, Next.js, TypeScript, and modern state management",
      "Deep understanding of SVG/Canvas charting (Chart.js, D3, or Canvas2D)",
      "Familiarity with enterprise design systems and web accessibility",
      "Demonstrated ability to ship scalable SaaS products"
    ],
    benefits: [
      "Competitive compensation & performance incentives",
      "Comprehensive family health insurance",
      "High-spec engineering hardware (MacBook Pro / Linux workstation)",
      "Collaborative engineering culture"
    ],
    apply_url: null,
    apply_email: "careers@innoshri.com",
    closes_at: null,
    posted_at: "2026-11-18T10:00:00Z",
    updated_at: "2026-11-18T10:00:00Z",
    status: "Active",
  },
  {
    id: "3",
    slug: "dcim-bms-solutions-architect",
    title: "DCIM & BMS Solutions Architect",
    department: "Solutions & Pre-Sales",
    location: "Pune / Hyderabad",
    type: "Full-Time",
    experience: "6-10 Years",
    description:
      "Bridge hardware-software integration for enterprise clients deploying ResilBiz-AI across tier-IV server halls and pharmaceutical manufacturing facilities.",
    responsibilities: [
      "Design zero-downtime gateway tap architectures for Modbus, BACnet, and OPC-UA networks",
      "Conduct technical discovery with enterprise CTOs and critical facility heads",
      "Validate telemetry accuracy and closed-loop control safety boundaries",
      "Author engineering specification documents and compliance validation reports"
    ],
    requirements: [
      "6+ years in industrial automation, BMS engineering, or data centre facilities management",
      "Deep hands-on experience with Schneider EcoStruxure, Siemens Desigo, or Honeywell EBI",
      "Working familiarity with RESTful APIs, MQTT gateways, and edge compute runtimes",
      "Strong verbal and written technical communication skills"
    ],
    benefits: [
      "Senior leadership exposure and high-impact enterprise deliverables",
      "Performance-based bonus incentives",
      "International client site travel opportunities",
      "Comprehensive executive health plan"
    ],
    apply_url: null,
    apply_email: "careers@innoshri.com",
    closes_at: null,
    posted_at: "2026-11-15T10:00:00Z",
    updated_at: "2026-11-15T10:00:00Z",
    status: "Active",
  }
];

const CAREERS_API_BASE =
  process.env.CAREERS_API_URL ||
  process.env.CAREERS_API_BASE_URL ||
  process.env.EXTERNAL_JOBS_API_URL ||
  "https://careers-api.innoshri.com/api/v1";

function buildHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: "application/json",
    Origin: "https://www.innoshri.com",
    Referer: "https://www.innoshri.com/",
  };
  if (process.env.CAREERS_API_KEY) {
    headers["X-Site-Key"] = process.env.CAREERS_API_KEY;
  }
  return headers;
}

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const slug = url.searchParams.get("slug");
  const id = url.searchParams.get("id");

  // 1. Single Role Fetch
  if (slug) {
    try {
      const endpoint = `${CAREERS_API_BASE}/public/job-openings/${encodeURIComponent(slug)}`;
      const res = await fetch(endpoint, {
        headers: buildHeaders(),
        next: { revalidate: 120 }, // 2-minute server cache
      });

      if (res.ok) {
        const item: JobOpening = await res.json();
        return NextResponse.json(item);
      }
    } catch (err) {
      console.warn("Careers API single opening lookup error:", (err as Error).message);
    }

    // Fallback to local active seed
    const found = FALLBACK_JOBS.find((j) => j.slug === slug || j.id === slug);
    if (found) {
      return NextResponse.json(found);
    }
    return NextResponse.json({ error: "This position is no longer open" }, { status: 404 });
  }

  // If query by id
  if (id) {
    const found = FALLBACK_JOBS.find((j) => j.id === id || j.slug === id);
    if (found) {
      return NextResponse.json(found);
    }
  }

  // 2. List All Active Openings
  try {
    const endpoint = `${CAREERS_API_BASE}/public/job-openings`;
    const res = await fetch(endpoint, {
      headers: buildHeaders(),
      next: { revalidate: 120 }, // 2-minute server cache
    });

    if (res.ok) {
      const data = await res.json();
      // Handle { count, items } per specification
      if (data && Array.isArray(data.items)) {
        return NextResponse.json({
          count: data.count ?? data.items.length,
          items: data.items,
        });
      } else if (Array.isArray(data)) {
        return NextResponse.json({
          count: data.length,
          items: data,
        });
      }
    }
  } catch (err) {
    console.warn("Careers API list fetch error, serving fallback active roles:", (err as Error).message);
  }

  // Fallback active roles
  return NextResponse.json({
    count: FALLBACK_JOBS.length,
    items: FALLBACK_JOBS,
    fallback: true,
  });
}
