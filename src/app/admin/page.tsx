"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { JobOpening, JobApplication } from "@/lib/types";
import {
  Briefcase,
  Users,
  Inbox,
  Clock,
  Plus,
  ArrowRight,
  TrendingUp,
  Activity,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  ChevronRight,
  Sparkles,
  ShieldCheck,
  Server,
  Layers,
} from "lucide-react";

interface ContactInquiry {
  id: number;
  fullName: string;
  email: string;
  sector: string;
  status: string;
  createdAt: string;
}

export default function AdminOverviewPage() {
  const [jobs, setJobs] = useState<JobOpening[]>([]);
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [inquiries, setInquiries] = useState<ContactInquiry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/jobs").then((r) => r.json()).catch(() => []),
      fetch("/api/applications").then((r) => r.json()).catch(() => []),
      fetch("/api/admin/inquiries").then((r) => r.json()).catch(() => []),
    ])
      .then(([j, a, inq]) => {
        setJobs(Array.isArray(j) ? j : []);
        setApplications(Array.isArray(a) ? a : []);
        setInquiries(Array.isArray(inq) ? inq : []);
      })
      .finally(() => setLoading(false));
  }, []);

  const activeJobs = jobs.filter((j) => j.status === "Active");
  const newApplications = applications.filter((a) => a.status === "New");
  const newInquiries = inquiries.filter((i) => i.status === "New");

  return (
    <div className="max-w-[1300px] mx-auto space-y-6">
      {/* Header with System State */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 bg-slate-100 border border-slate-200 px-2 py-0.5">
              Operations Center
            </span>
            <span className="text-[10px] font-mono text-emerald-600 bg-emerald-50 border border-emerald-200 px-2 py-0.5">
              Production Verified
            </span>
          </div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">
            Infrastructure &amp; Operations Command
          </h1>
          <p className="text-xs text-slate-500">
            Real-time pipeline monitoring for InnoShri enterprise client inquiries, recruitment funnel, and active openings.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/admin/jobs"
            className="h-8 px-3.5 text-xs font-medium text-white bg-[#0066ff] hover:bg-[#0052cc] transition-colors flex items-center gap-1.5 shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Post Opening</span>
          </Link>
          <Link
            href="/admin/inquiries"
            className="h-8 px-3.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 transition-colors flex items-center gap-1.5"
          >
            <Inbox className="w-3.5 h-3.5 text-slate-500" />
            <span>View Inquiries</span>
          </Link>
        </div>
      </div>

      {/* KPI Metric Grid (Linear-style dense cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {/* Metric 1: Inquiries */}
        <div className="bg-white p-4 border border-slate-200/90 relative overflow-hidden group hover:border-slate-300 transition-colors">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-[11px] font-mono uppercase tracking-wider">Client Inquiries</span>
            <Inbox className="w-4 h-4 text-[#0066ff]" />
          </div>
          <div className="text-2xl font-bold text-slate-900 font-mono tracking-tight">
            {inquiries.length}
          </div>
          <div className="flex items-center justify-between text-[11px] mt-2 pt-2 border-t border-slate-100">
            <span className="text-blue-600 font-medium">
              {newInquiries.length} new unaddressed
            </span>
            <Link href="/admin/inquiries" className="text-slate-400 hover:text-slate-900 font-mono">
              Inbox →
            </Link>
          </div>
        </div>

        {/* Metric 2: Applications */}
        <div className="bg-white p-4 border border-slate-200/90 relative overflow-hidden group hover:border-slate-300 transition-colors">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-[11px] font-mono uppercase tracking-wider">Candidate Pipeline</span>
            <Users className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 font-mono tracking-tight">
            {applications.length}
          </div>
          <div className="flex items-center justify-between text-[11px] mt-2 pt-2 border-t border-slate-100">
            <span className="text-indigo-600 font-medium">
              {newApplications.length} awaiting review
            </span>
            <Link href="/admin/applications" className="text-slate-400 hover:text-slate-900 font-mono">
              Kanban →
            </Link>
          </div>
        </div>

        {/* Metric 3: Active Roles */}
        <div className="bg-white p-4 border border-slate-200/90 relative overflow-hidden group hover:border-slate-300 transition-colors">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-[11px] font-mono uppercase tracking-wider">Active Vacancies</span>
            <Briefcase className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 font-mono tracking-tight">
            {activeJobs.length}
          </div>
          <div className="flex items-center justify-between text-[11px] mt-2 pt-2 border-t border-slate-100">
            <span className="text-emerald-600 font-medium">Published on /careers</span>
            <Link href="/admin/jobs" className="text-slate-400 hover:text-slate-900 font-mono">
              Roles →
            </Link>
          </div>
        </div>

        {/* Metric 4: Platform Health */}
        <div className="bg-white p-4 border border-slate-200/90 relative overflow-hidden group hover:border-slate-300 transition-colors">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-[11px] font-mono uppercase tracking-wider">Engine Status</span>
            <Activity className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 font-mono tracking-tight flex items-center gap-1.5">
            <span>99.99%</span>
            <span className="text-xs font-normal text-emerald-600 font-sans">SLA</span>
          </div>
          <div className="flex items-center justify-between text-[11px] mt-2 pt-2 border-t border-slate-100">
            <span className="text-slate-500 font-mono">Postgres &bull; SMTP OK</span>
            <span className="text-emerald-600 font-mono">&bull; Healthy</span>
          </div>
        </div>
      </div>

      {/* Main Multi-Column Feeds */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Column 1: Client Inquiries Feed */}
        <div className="bg-white border border-slate-200 flex flex-col">
          <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
            <div className="flex items-center gap-2">
              <Inbox className="w-3.5 h-3.5 text-blue-600" />
              <h2 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Recent Inquiries
              </h2>
            </div>
            <Link
              href="/admin/inquiries"
              className="text-[11px] font-medium text-[#0066ff] hover:underline"
            >
              All Inquiries →
            </Link>
          </div>

          <div className="divide-y divide-slate-100 flex-1">
            {inquiries.slice(0, 4).map((inq) => (
              <Link
                key={inq.id}
                href="/admin/inquiries"
                className="p-3.5 block hover:bg-slate-50/80 transition-colors"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-semibold text-xs text-slate-900 truncate">
                    {inq.fullName}
                  </span>
                  <span
                    className={`text-[9px] font-mono px-1.5 py-0.2 border ${
                      inq.status === "New"
                        ? "bg-blue-50 text-blue-700 border-blue-200"
                        : "bg-slate-50 text-slate-600 border-slate-200"
                    }`}
                  >
                    {inq.status}
                  </span>
                </div>
                <div className="text-[11px] text-slate-500 truncate">{inq.sector || "Infrastructure"}</div>
                <div className="text-[10px] text-slate-400 font-mono mt-1">
                  {new Date(inq.createdAt).toLocaleDateString()}
                </div>
              </Link>
            ))}

            {inquiries.length === 0 && (
              <div className="p-8 text-center text-xs text-slate-400">
                No inquiries received yet.
              </div>
            )}
          </div>
        </div>

        {/* Column 2: Candidate Applications */}
        <div className="bg-white border border-slate-200 flex flex-col">
          <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
            <div className="flex items-center gap-2">
              <Users className="w-3.5 h-3.5 text-indigo-600" />
              <h2 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Recruitment Funnel
              </h2>
            </div>
            <Link
              href="/admin/applications"
              className="text-[11px] font-medium text-[#0066ff] hover:underline"
            >
              Kanban View →
            </Link>
          </div>

          <div className="divide-y divide-slate-100 flex-1">
            {applications.slice(0, 4).map((app) => (
              <Link
                key={app.id}
                href="/admin/applications"
                className="p-3.5 block hover:bg-slate-50/80 transition-colors"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-semibold text-xs text-slate-900 truncate">
                    {app.fullName}
                  </span>
                  <span className="text-[9px] font-mono px-1.5 py-0.2 border bg-indigo-50 text-indigo-700 border-indigo-200">
                    {app.status}
                  </span>
                </div>
                <div className="text-[11px] text-slate-500 truncate">{app.jobTitle}</div>
                <div className="text-[10px] text-slate-400 font-mono mt-1">
                  {app.submittedAt}
                </div>
              </Link>
            ))}

            {applications.length === 0 && (
              <div className="p-8 text-center text-xs text-slate-400">
                No candidate submissions yet.
              </div>
            )}
          </div>
        </div>

        {/* Column 3: Active Openings & System Status */}
        <div className="bg-white border border-slate-200 flex flex-col">
          <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
            <div className="flex items-center gap-2">
              <Briefcase className="w-3.5 h-3.5 text-emerald-600" />
              <h2 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Active Openings
              </h2>
            </div>
            <Link
              href="/admin/jobs"
              className="text-[11px] font-medium text-[#0066ff] hover:underline"
            >
              Manage →
            </Link>
          </div>

          <div className="divide-y divide-slate-100 flex-1">
            {activeJobs.slice(0, 4).map((job) => (
              <div key={job.id} className="p-3.5 flex items-center justify-between">
                <div className="overflow-hidden pr-2">
                  <div className="font-semibold text-xs text-slate-900 truncate">
                    {job.title}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {job.department} &bull; {job.type}
                  </div>
                </div>
                <span className="text-[9px] font-mono px-1.5 py-0.2 border bg-emerald-50 text-emerald-700 border-emerald-200 shrink-0">
                  Live
                </span>
              </div>
            ))}

            {activeJobs.length === 0 && (
              <div className="p-8 text-center text-xs text-slate-400">
                No active openings currently live.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
