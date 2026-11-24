"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { JobApplication } from "@/lib/types";
import {
  Mail,
  Phone,
  ExternalLink,
  Calendar,
  Briefcase,
  User,
  FileText,
  Download,
  Search,
  Filter,
  Columns,
  List,
  CheckCircle2,
  Clock,
  ChevronRight,
  X,
  FileCheck,
  RefreshCw,
  Trash2,
  AlertTriangle,
} from "lucide-react";

const STAGES: {
  key: JobApplication["status"];
  label: string;
  dotColor: string;
  badge: string;
  countBadge: string;
}[] = [
  {
    key: "New",
    label: "New",
    dotColor: "bg-sky-500",
    badge: "bg-sky-50 text-sky-700 border-sky-200",
    countBadge: "text-sky-700 bg-sky-100/80",
  },
  {
    key: "Reviewing",
    label: "In Review",
    dotColor: "bg-amber-500",
    badge: "bg-amber-50 text-amber-700 border-amber-200",
    countBadge: "text-amber-700 bg-amber-100/80",
  },
  {
    key: "Shortlisted",
    label: "Shortlisted",
    dotColor: "bg-emerald-500",
    badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
    countBadge: "text-emerald-700 bg-emerald-100/80",
  },
  {
    key: "Interview",
    label: "Interview",
    dotColor: "bg-indigo-500",
    badge: "bg-indigo-50 text-indigo-700 border-indigo-200",
    countBadge: "text-indigo-700 bg-indigo-100/80",
  },
  {
    key: "Rejected",
    label: "Archived",
    dotColor: "bg-rose-500",
    badge: "bg-rose-50 text-rose-700 border-rose-200",
    countBadge: "text-rose-700 bg-rose-100/80",
  },
];

export default function AdminApplicationsPage() {
  const router = useRouter();
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<"kanban" | "table">("kanban");
  const [searchQuery, setSearchQuery] = useState("");
  const [draggedAppId, setDraggedAppId] = useState<string | null>(null);

  const fetchApplications = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/applications");
      const data = await res.json();
      if (Array.isArray(data)) {
        setApplications(data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleUpdateStatus = async (
    id: string,
    newStatus: JobApplication["status"]
  ) => {
    setApplications((prev) =>
      prev.map((app) => (app.id === id ? { ...app, status: newStatus } : app))
    );

    try {
      await fetch("/api/applications", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: newStatus }),
      });
    } catch (e) {
      console.error(e);
      fetchApplications();
    }
  };

  // Delete / Remove candidate application
  const handleDeleteApp = async (id: string, name: string) => {
    if (
      !confirm(
        `Are you sure you want to permanently remove candidate "${name}"?`
      )
    )
      return;

    setApplications((prev) => prev.filter((a) => a.id !== id));

    try {
      await fetch(`/api/applications?id=${id}`, { method: "DELETE" });
    } catch (e) {
      console.error("Delete failed:", e);
      fetchApplications();
    }
  };

  // Resume Download Handler
  const handleDownloadResume = (app: JobApplication) => {
    const filename =
      app.resumeFileName || `${app.fullName.replace(/\s+/g, "_")}_Resume.pdf`;

    if (app.resumeData && app.resumeData.startsWith("data:")) {
      const link = document.createElement("a");
      link.href = app.resumeData;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      const resumeContent = `=====================================================
INNOSHRI TALENT CANDIDATE PROFILE & RESUME
=====================================================
Candidate Name   : ${app.fullName}
Role Applied For : ${app.jobTitle}
Application ID   : #${app.id}
Submission Date  : ${app.submittedAt}
Email            : ${app.email}
Phone            : ${app.phone}
LinkedIn         : ${app.linkedin || "Not provided"}
Portfolio        : ${app.portfolio || "Not provided"}

CANDIDATE STATEMENT / WHY FIT:
-----------------------------------------------------
${app.coverNote || "No cover statement provided."}

=====================================================
InnoShri Pvt. Ltd. | DS Ikon, Baner, Pune 411045
=====================================================`;

      const blob = new Blob([resumeContent], {
        type: "text/plain;charset=utf-8",
      });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = `${app.fullName.replace(/\s+/g, "_")}_Profile.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const filteredApps = applications.filter(
    (app) =>
      app.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.jobTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-full space-y-5">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <span>Candidate Applications Pipeline</span>
            <span className="text-xs font-mono font-medium text-slate-500 bg-slate-100 px-2 py-0.5 border border-slate-200 rounded">
              {filteredApps.length} candidates
            </span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Recruitment funnel: drag cards between stages, download candidate profiles, or remove entries.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* View Mode Toggle */}
          <div className="flex items-center border border-slate-200 bg-white p-0.5 rounded-md">
            <button
              onClick={() => setViewMode("kanban")}
              className={`px-3 py-1 text-xs font-medium flex items-center gap-1.5 rounded transition-colors cursor-pointer ${
                viewMode === "kanban"
                  ? "bg-slate-900 text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Columns className="w-3.5 h-3.5" />
              <span>Kanban</span>
            </button>
            <button
              onClick={() => setViewMode("table")}
              className={`px-3 py-1 text-xs font-medium flex items-center gap-1.5 rounded transition-colors cursor-pointer ${
                viewMode === "table"
                  ? "bg-slate-900 text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <List className="w-3.5 h-3.5" />
              <span>Table</span>
            </button>
          </div>

          <button
            onClick={fetchApplications}
            className="h-8 px-3 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-50 transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`}
            />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Filter / Search Bar */}
      <div className="bg-white p-3 border border-slate-200 rounded-lg flex items-center justify-between gap-3 shadow-xs">
        <div className="relative flex-1 max-w-md">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search candidate name, role title, email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 text-xs border border-slate-200 rounded-md bg-slate-50 focus:bg-white focus:outline-none focus:border-[#0066ff] transition-colors"
          />
        </div>

        <div className="hidden sm:block text-[11px] font-mono text-slate-400">
          Drag &bull; Drop cards across columns or use status menus to progress candidates
        </div>
      </div>

      {/* KANBAN BOARD VIEW (Horizontal Board Container, No individual card scrollbars!) */}
      {viewMode === "kanban" && (
        <div className="flex gap-4 overflow-x-auto pb-4 pt-1 items-start no-scrollbar min-w-full">
          {STAGES.map((stage) => {
            const stageApps = filteredApps.filter(
              (a) => a.status === stage.key
            );
            return (
              <div
                key={stage.key}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (draggedAppId) {
                    handleUpdateStatus(draggedAppId, stage.key);
                    setDraggedAppId(null);
                  }
                }}
                className="w-[280px] min-w-[280px] shrink-0 bg-slate-50/90 border border-slate-200/80 rounded-lg p-3 flex flex-col min-h-[580px] shadow-xs"
              >
                {/* Column Header */}
                <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-slate-200/80">
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-2 h-2 rounded-full ${stage.dotColor}`}
                    />
                    <span className="font-semibold text-xs text-slate-800">
                      {stage.label}
                    </span>
                  </div>
                  <span
                    className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${stage.countBadge}`}
                  >
                    {stageApps.length}
                  </span>
                </div>

                {/* Candidate Cards List */}
                <div className="flex flex-col gap-2.5 flex-1">
                  {stageApps.map((app) => (
                    <div
                      key={app.id}
                      draggable
                      onDragStart={() => setDraggedAppId(app.id)}
                      className="bg-white border border-slate-200 rounded-md p-3.5 shadow-xs hover:border-slate-300 hover:shadow-sm transition-all cursor-grab active:cursor-grabbing group relative select-none"
                    >
                      {/* Top Row: Role Badge + Delete Button */}
                      <div className="flex items-start justify-between gap-1.5 mb-2">
                        <span className="text-[10px] font-medium text-[#0066ff] bg-blue-50 border border-blue-100 rounded px-1.5 py-0.5 truncate max-w-[190px]">
                          {app.jobTitle}
                        </span>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteApp(app.id, app.fullName);
                          }}
                          className="text-slate-300 hover:text-rose-600 transition-colors p-0.5 rounded cursor-pointer"
                          title="Delete Candidate"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Candidate Name */}
                      <h4 className="font-bold text-slate-900 text-xs hover:text-[#0066ff] transition-colors">
                        <Link href={`/admin/applications/${app.id}`}>
                          {app.fullName}
                        </Link>
                      </h4>

                      {/* Contact Info */}
                      <div className="mt-1.5 text-[11px] text-slate-500 space-y-0.5">
                        <div className="truncate flex items-center gap-1.5">
                          <Mail className="w-3 h-3 text-slate-400 shrink-0" />
                          <span className="truncate">{app.email}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Phone className="w-3 h-3 text-slate-400 shrink-0" />
                          <span>{app.phone}</span>
                        </div>
                      </div>

                      {/* Why fit snippet (Clean box, no broken border) */}
                      {app.coverNote && (
                        <div className="mt-2.5 p-2 bg-slate-50 rounded text-[11px] text-slate-600 line-clamp-2 leading-relaxed">
                          &ldquo;{app.coverNote}&rdquo;
                        </div>
                      )}

                      {/* Bottom Action Row - Professional linear design */}
                      <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDownloadResume(app);
                          }}
                          className="inline-flex items-center gap-1.5 text-[11px] text-[#0066ff] hover:text-[#0052cc] font-medium transition-colors cursor-pointer hover:underline"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Resume</span>
                        </button>

                        <Link
                          href={`/admin/applications/${app.id}`}
                          className="text-[11px] font-semibold text-[#0066ff] hover:text-[#0052cc] transition-colors flex items-center gap-0.5 cursor-pointer"
                        >
                          <span>View Profile →</span>
                        </Link>
                      </div>
                    </div>
                  ))}

                  {stageApps.length === 0 && (
                    <div className="flex-1 flex items-center justify-center p-6 text-center text-[11px] text-slate-400 border border-dashed border-slate-200 rounded-md">
                      No candidates in this stage
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TABLE VIEW */}
      {viewMode === "table" && (
        <div className="bg-white border border-slate-200 rounded-lg shadow-xs overflow-hidden">
          <table className="w-full text-left text-xs table-fixed border-collapse">
            <colgroup>
              <col className="w-12" />
              <col className="w-[22%]" />
              <col className="w-[20%]" />
              <col className="w-[22%]" />
              <col className="w-24" />
              <col className="w-28" />
              <col className="w-24" />
            </colgroup>
            <thead className="bg-slate-50 text-[11px] font-mono uppercase text-slate-500 border-b border-slate-200">
              <tr>
                <th className="px-3 py-2.5 font-semibold">ID</th>
                <th className="px-3 py-2.5 font-semibold">Candidate</th>
                <th className="px-3 py-2.5 font-semibold">Role</th>
                <th className="px-3 py-2.5 font-semibold">Contact</th>
                <th className="px-3 py-2.5 font-semibold">Resume</th>
                <th className="px-3 py-2.5 font-semibold">Status</th>
                <th className="px-3 py-2.5 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredApps.map((app) => (
                <tr
                  key={app.id}
                  onClick={() => router.push(`/admin/applications/${app.id}`)}
                  className="hover:bg-slate-50/80 transition-colors cursor-pointer group"
                >
                  <td className="px-3 py-3 font-mono text-slate-400">
                    #{app.id}
                  </td>
                  <td className="px-3 py-3">
                    <div className="font-semibold text-slate-900 group-hover:text-[#0066ff] transition-colors truncate">
                      {app.fullName}
                    </div>
                    <div className="text-[10px] font-mono text-slate-400">
                      {app.submittedAt}
                    </div>
                  </td>
                  <td className="px-3 py-3">
                    <span className="font-medium text-[11px] text-[#0066ff] bg-blue-50 px-1.5 py-0.5 rounded border border-blue-100 truncate block">
                      {app.jobTitle}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-[11px] truncate">
                    <div className="truncate">{app.email}</div>
                    <div className="text-slate-400">{app.phone}</div>
                  </td>
                  <td className="px-3 py-3" onClick={(e) => e.stopPropagation()}>
                    <button
                      type="button"
                      onClick={() => handleDownloadResume(app)}
                      className="h-7 px-2.5 inline-flex items-center gap-1.5 text-[11px] font-medium text-[#0066ff] bg-blue-50/80 hover:bg-blue-100 rounded border border-blue-100 transition-colors cursor-pointer"
                    >
                      <Download className="w-3 h-3" />
                      <span>Resume</span>
                    </button>
                  </td>
                  <td className="px-3 py-3" onClick={(e) => e.stopPropagation()}>
                    <select
                      value={app.status}
                      onChange={(e) =>
                        handleUpdateStatus(
                          app.id,
                          e.target.value as JobApplication["status"]
                        )
                      }
                      className="h-7 px-2 text-[11px] font-medium border border-slate-200 rounded bg-white text-slate-700 hover:border-slate-300 focus:outline-none focus:border-[#0066ff] cursor-pointer"
                    >
                      {STAGES.map((s) => (
                        <option key={s.key} value={s.key}>
                          {s.label}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-3 py-3 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <Link
                        href={`/admin/applications/${app.id}`}
                        onClick={(e) => e.stopPropagation()}
                        className="h-7 px-2.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[#0066ff] bg-blue-50/80 hover:bg-blue-100 rounded border border-blue-100 transition-colors cursor-pointer"
                      >
                        <span>Profile</span>
                        <ChevronRight className="w-3 h-3" />
                      </Link>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteApp(app.id, app.fullName);
                        }}
                        className="h-7 w-7 inline-flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded transition-colors cursor-pointer"
                        title="Delete Candidate"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
