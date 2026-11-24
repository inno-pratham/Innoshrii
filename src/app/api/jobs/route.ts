import { NextRequest, NextResponse } from "next/server";
import { pool, initDb } from "@/lib/db";

// Fallback seed jobs in case external API or database is not reachable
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
    department: "Solutions Engineering",
    location: "Pune, India / Client Sites",
    type: "Full-time",
    experience: "5-8 Years",
    description:
      "Lead enterprise client onboarding, facility telemetry audits, and protocol integration (BACnet, Modbus, OPC UA, SNMP) across hyperscale data centres and critical facilities.",
    responsibilities: [
      "Audit physical BMS, SCADA, and DCIM architectures at client facilities",
      "Define telemetry mapping and edge gateway topology for ResilBiz-AI deployments",
      "Oversee closed-loop control verification and safety interlocks",
      "Act as the technical bridge between client facility directors and internal engineering"
    ],
    requirements: [
      "5+ years in BMS, DCIM, or Industrial Automation engineering",
      "Deep knowledge of BACnet/IP, Modbus RTU/TCP, and OPC UA protocols",
      "Experience with cleanroom HVAC, chiller plant sequencing, or hyperscale PUE tuning",
      "Strong technical communication and client-facing stakeholder skills"
    ],
    benefits:
      "Executive compensation package, travel allowances, health insurance, and leadership advancement track.",
    status: "Active",
    postedAt: "2026-11-15",
  },
];

function normalizeJob(row: any) {
  const resp = Array.isArray(row.responsibilities)
    ? row.responsibilities
    : typeof row.responsibilities === "string"
    ? row.responsibilities.split("\n").filter(Boolean)
    : [];

  const reqs = Array.isArray(row.requirements)
    ? row.requirements
    : typeof row.requirements === "string"
    ? row.requirements.split("\n").filter(Boolean)
    : [];

  return {
    id: String(row.id),
    slug: row.slug || String(row.id),
    title: row.title,
    department: row.department || "Engineering",
    location: row.location || "Pune, India",
    type: row.type || "Full-time",
    experience: row.experience || "",
    description: row.description || "",
    responsibilities: resp,
    requirements: reqs,
    benefits: row.benefits || "",
    status: row.status || "Active",
    postedAt: row.postedAt || (row.created_at ? new Date(row.created_at).toISOString().split("T")[0] : ""),
  };
}

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const slug = url.searchParams.get("slug");
  const id = url.searchParams.get("id");

  // 1. If an external jobs API URL is configured, proxy to it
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
      console.warn("External jobs API fetch failed, falling back to local:", (extError as Error).message);
    }
  }

  // 2. Try PostgreSQL if configured & reachable
  try {
    await initDb();
    if (slug) {
      const res = await pool.query(
        "SELECT * FROM job_openings WHERE slug = $1 LIMIT 1;",
        [slug]
      );
      if (res.rows.length > 0) {
        return NextResponse.json(normalizeJob(res.rows[0]));
      }
    } else if (id) {
      const res = await pool.query(
        "SELECT * FROM job_openings WHERE id = $1 LIMIT 1;",
        [id]
      );
      if (res.rows.length > 0) {
        return NextResponse.json(normalizeJob(res.rows[0]));
      }
    } else {
      const res = await pool.query(
        "SELECT * FROM job_openings WHERE status = 'Active' ORDER BY created_at DESC;"
      );
      if (res.rows.length > 0) {
        return NextResponse.json(res.rows.map(normalizeJob));
      }
    }
  } catch {
    // Database skipped/offline, use fallback jobs
  }

  // 3. Fallback to active static jobs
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
