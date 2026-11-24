import fs from "fs";
import path from "path";
import { JobOpening, JobApplication } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const JOBS_FILE = path.join(DATA_DIR, "jobs.json");
const APPS_FILE = path.join(DATA_DIR, "applications.json");

const SEED_JOBS: JobOpening[] = [
  {
    id: "job-1",
    title: "Lead AI Systems Engineer",
    department: "Engineering",
    location: "Pune, Maharashtra (DS Ikon)",
    type: "Hybrid",
    experience: "5-8 Years",
    description: "Architect and deploy production AI/ML inference pipelines for real-time anomaly detection and telemetry clustering across hyperscale infrastructure.",
    responsibilities: [
      "Design distributed time-series anomaly detection engines",
      "Collaborate with IoT and BMS protocol engineers to ingest high-frequency data",
      "Optimize model inference for edge and hybrid cloud execution",
      "Mentor junior machine learning engineers"
    ],
    requirements: [
      "Strong proficiency in Python, PyTorch/TensorFlow, and FastAPI",
      "Hands-on experience with time-series databases (TimescaleDB, ClickHouse, InfluxDB)",
      "Understanding of industrial telemetry (Modbus, BACnet, MQTT) is a plus",
      "B.Tech/M.Tech in Computer Science or related quantitative field"
    ],
    status: "Active",
    postedAt: "2026-11-20"
  },
  {
    id: "job-2",
    title: "Senior Full Stack Engineer (Next.js & TypeScript)",
    department: "Engineering",
    location: "Pune, Maharashtra (DS Ikon)",
    type: "Full-Time",
    experience: "4-6 Years",
    description: "Build mission-critical control center dashboards, interactive floor-plan visualizations, and high-performance telemetry chart views for critical enterprise operators.",
    responsibilities: [
      "Develop responsive, high-fidelity web applications with Next.js App Router and Tailwind CSS",
      "Implement real-time WebSocket and SSE telemetry visualizers",
      "Ensure sub-second UI responsiveness across datasets exceeding 100K data points",
      "Participate in agile sprints and code reviews"
    ],
    requirements: [
      "Expert knowledge of React, Next.js, TypeScript, and modern state management",
      "Deep understanding of SVG/Canvas charting (Chart.js, D3, or Canvas2D)",
      "Familiarity with enterprise design systems and accessibility",
      "Demonstrated ability to ship scalable SaaS products"
    ],
    status: "Active",
    postedAt: "2026-11-18"
  },
  {
    id: "job-3",
    title: "DCIM & BMS Solutions Architect",
    department: "Operations",
    location: "Pune, Maharashtra / Client Sites",
    type: "Hybrid",
    experience: "6-10 Years",
    description: "Lead enterprise deployment architectures for STT, Nxtra, and Red Sea Global smart city infrastructure, integrating physical facility sensors with the ResilBiz platform.",
    responsibilities: [
      "Liaise with client facility directors and instrumentation engineering teams",
      "Author integration architecture specs across BMS, PLC, SCADA, and DCIM platforms",
      "Supervise on-site commissioning and telemetry validation runs",
      "Conduct technical training workshops for operational staff"
    ],
    requirements: [
      "Deep technical mastery of BMS systems (Schneider, Siemens, Honeywell, Johnson Controls)",
      "Strong background in data centre cooling, UPS systems, and power distribution topologies",
      "Clear communication skills for enterprise client presentations",
      "Willingness to travel periodically to enterprise deployment sites"
    ],
    status: "Active",
    postedAt: "2026-11-15"
  },
  {
    id: "job-4",
    title: "Product Manager - Enterprise SaaS",
    department: "Product",
    location: "Pune, Maharashtra",
    type: "Full-Time",
    experience: "4-7 Years",
    description: "Drive the roadmap for ResilBiz CBM and OEX modules, transforming complex operational requirements into intuitive enterprise workflows.",
    responsibilities: [
      "Conduct in-depth user interviews with facility managers and chief engineers",
      "Define PRDs, wireframes, and release criteria for upcoming platform features",
      "Work closely with engineering and UI/UX designers to deliver high-impact releases",
      "Analyze platform adoption metrics and customer feature requests"
    ],
    requirements: [
      "Proven track record managing B2B enterprise software or industrial IoT solutions",
      "Strong analytical mindset and data-driven product prioritization skills",
      "Exceptional written and oral communication capabilities",
      "Technical background in engineering or computing is preferred"
    ],
    status: "Active",
    postedAt: "2026-11-10"
  }
];

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(JOBS_FILE)) {
    fs.writeFileSync(JOBS_FILE, JSON.stringify(SEED_JOBS, null, 2), "utf-8");
  }
  if (!fs.existsSync(APPS_FILE)) {
    fs.writeFileSync(APPS_FILE, JSON.stringify([], null, 2), "utf-8");
  }
}

export function getJobs(): JobOpening[] {
  ensureDataDir();
  try {
    const raw = fs.readFileSync(JOBS_FILE, "utf-8");
    return JSON.parse(raw);
  } catch {
    return SEED_JOBS;
  }
}

export function getJobById(id: string): JobOpening | undefined {
  const jobs = getJobs();
  return jobs.find((j) => j.id === id);
}

export function saveJobs(jobs: JobOpening[]): void {
  ensureDataDir();
  fs.writeFileSync(JOBS_FILE, JSON.stringify(jobs, null, 2), "utf-8");
}

export function createJob(job: Omit<JobOpening, "id" | "postedAt">): JobOpening {
  const jobs = getJobs();
  const newJob: JobOpening = {
    ...job,
    id: `job-${Date.now()}`,
    postedAt: new Date().toISOString().split("T")[0]
  };
  jobs.unshift(newJob);
  saveJobs(jobs);
  return newJob;
}

export function updateJob(id: string, updates: Partial<JobOpening>): JobOpening | null {
  const jobs = getJobs();
  const index = jobs.findIndex((j) => j.id === id);
  if (index === -1) return null;
  jobs[index] = { ...jobs[index], ...updates };
  saveJobs(jobs);
  return jobs[index];
}

export function deleteJob(id: string): boolean {
  const jobs = getJobs();
  const filtered = jobs.filter((j) => j.id !== id);
  if (filtered.length === jobs.length) return false;
  saveJobs(filtered);
  return true;
}

export function getApplications(): JobApplication[] {
  ensureDataDir();
  try {
    const raw = fs.readFileSync(APPS_FILE, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function submitApplication(app: Omit<JobApplication, "id" | "submittedAt" | "status">): JobApplication {
  ensureDataDir();
  const applications = getApplications();
  const newApp: JobApplication = {
    ...app,
    id: `app-${Date.now()}`,
    status: "New",
    submittedAt: new Date().toISOString()
  };
  applications.unshift(newApp);
  fs.writeFileSync(APPS_FILE, JSON.stringify(applications, null, 2), "utf-8");
  return newApp;
}

export function updateApplicationStatus(id: string, status: JobApplication["status"]): boolean {
  ensureDataDir();
  const applications = getApplications();
  const index = applications.findIndex((a) => a.id === id);
  if (index === -1) return false;
  applications[index].status = status;
  fs.writeFileSync(APPS_FILE, JSON.stringify(applications, null, 2), "utf-8");
  return true;
}
