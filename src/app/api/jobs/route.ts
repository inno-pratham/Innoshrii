import { NextRequest, NextResponse } from "next/server";

// Fallback active jobs in case external API is not configured or offline
const FALLBACK_JOBS = [
  {
    id: "1",
    slug: "senior-ai-ml-engineer",
    title: "Senior AI/ML Engineer",
    department: "Engineering",
    location: "Pune, India (Hybrid)",
    type: "Full-time",
    experience: "4-7 Years",
    description:
      "Build and deploy machine learning models for predictive maintenance, anomaly detection, and energy optimization across our ResilBiz-AI platform. Work directly with industrial telemetry from data centres, airports, and pharmaceutical cleanrooms.",
    responsibilities: [
      "Architect and scale distributed time-series anomaly detection engines",
      "Collaborate with IoT and SCADA protocol engineers to ingest high-frequency sensor streams",
      "Optimize model inference for edge and hybrid cloud execution",
      "Contribute to core platform features and enterprise client deliverables"
    ],
    requirements: [
      "4+ years building production ML systems with Python, PyTorch or TensorFlow",
      "Hands-on experience with time-series data and streaming telemetry",
      "Experience with time-series databases (TimescaleDB, ClickHouse, or InfluxDB)",
      "Strong background in predictive maintenance or industrial automation is a plus"
    ],
    benefits:
      "Competitive compensation, comprehensive health coverage, flexible hybrid work model, and opportunity to shape mission-critical infrastructure AI.",
    status: "Active",
    postedAt: "2026-11-20",
  },
  {
    id: "2",
    slug: "senior-full-stack-engineer",
    title: "Senior Full Stack Engineer (Next.js & TypeScript)",
    department: "Engineering",
    location: "Pune, India (DS Ikon)",
    type: "Full-time",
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
    benefits:
      "Competitive salary, equity options, continuous learning budget, and collaborative engineering culture.",
    status: "Active",
    postedAt: "2026-11-18",
  },
  {
    id: "3",
    slug: "dcim-bms-solutions-architect",
    title: "DCIM & BMS Solutions Architect",
    department: "Solutions & Pre-Sales",
    location: "Pune / Hyderabad",
    type: "Full-time",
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
    benefits:
      "Senior leadership exposure, performance-based bonus incentives, and international travel opportunities.",
    status: "Active",
    postedAt: "2026-11-15",
  }
];

function normalizeJob(row: any) {
  return {
    id: String(row.id),
    slug: row.slug || String(row.id),
    title: row.title,
    department: row.department,
    location: row.location,
    type: row.type || "Full-time",
    experience: row.experience || "",
    description: row.description || "",
    responsibilities: Array.isArray(row.responsibilities)
      ? row.responsibilities
      : typeof row.responsibilities === "string"
        ? row.responsibilities.split("\n").filter(Boolean)
        : [],
    requirements: Array.isArray(row.requirements)
      ? row.requirements
      : typeof row.requirements === "string"
        ? row.requirements.split("\n").filter(Boolean)
        : [],
    benefits: row.benefits || "",
    status: row.status || "Active",
    postedAt: row.posted_at || row.postedAt || "2026-11-20",
  };
}

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const slug = url.searchParams.get("slug");
  const id = url.searchParams.get("id");

  // 1. If an external jobs API URL is configured, proxy to it directly
  const externalApiUrl = process.env.EXTERNAL_JOBS_API_URL || process.env.JOBS_API_URL;
  if (externalApiUrl) {
    try {
      const targetUrl = new URL(externalApiUrl);
      if (slug) targetUrl.searchParams.set("slug", slug);
      if (id) targetUrl.searchParams.set("id", id);

      const externalRes = await fetch(targetUrl.toString(), {
        headers: { Accept: "application/json" },
        cache: "no-store",
      });

      if (externalRes.ok) {
        const data = await externalRes.json();
        if (Array.isArray(data)) {
          return NextResponse.json(data.map(normalizeJob));
        } else if (data && typeof data === "object") {
          return NextResponse.json(normalizeJob(data));
        }
      }
    } catch (extError) {
      console.warn("External jobs API fetch failed, falling back to local seed:", (extError as Error).message);
    }
  }

  // 2. Fallback to active static jobs
  if (slug) {
    const found = FALLBACK_JOBS.find((j) => j.slug === slug);
    if (found) return NextResponse.json(found);
  }
  if (id) {
    const found = FALLBACK_JOBS.find((j) => j.id === id);
    if (found) return NextResponse.json(found);
  }

  return NextResponse.json(FALLBACK_JOBS);
}
