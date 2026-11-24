"use client";

import { useState, useEffect, use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { JobApplication } from "@/lib/types";
import {
  ArrowLeft,
  Mail,
  Phone,
  Calendar,
  Briefcase,
  FileText,
  Download,
  ExternalLink,
  Trash2,
  CheckCircle2,
  Loader2,
  AlertCircle,
  ChevronRight,
  User,
} from "lucide-react";

const STAGES: {
  key: JobApplication["status"];
  label: string;
}[] = [
  { key: "New", label: "New" },
  { key: "Reviewing", label: "In Review" },
  { key: "Shortlisted", label: "Shortlisted" },
  { key: "Interview", label: "Interview" },
  { key: "Rejected", label: "Archived" },
];

export default function AdminApplicationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const { id } = use(params);

  const [application, setApplication] = useState<JobApplication | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  useEffect(() => {
    async function loadApp() {
      try {
        setLoading(true);
        const res = await fetch(`/api/applications?id=${id}`);
        if (!res.ok) {
          throw new Error("Application not found");
        }
        const data = await res.json();
        setApplication(data);
      } catch (err: any) {
        setError(err.message || "Failed to load candidate application");
      } finally {
        setLoading(false);
      }
    }
    loadApp();
  }, [id]);

  const handleUpdateStatus = async (newStatus: JobApplication["status"]) => {
    if (!application) return;
    setUpdatingStatus(true);
    setApplication((prev) => (prev ? { ...prev, status: newStatus } : null));

    try {
      await fetch("/api/applications", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: application.id, status: newStatus }),
      });
    } catch (e) {
      console.error("Failed to update candidate status", e);
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleDownloadResume = () => {
    if (!application) return;
    const filename =
      application.resumeFileName || `${application.fullName.replace(/\s+/g, "_")}_Resume.pdf`;

    if (application.resumeData && application.resumeData.startsWith("data:")) {
      const link = document.createElement("a");
      link.href = application.resumeData;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      alert("Resume file format not supported or binary not available.");
    }
  };

  const handleDelete = async () => {
    if (!application) return;
    if (!confirm(`Are you sure you want to permanently delete application for ${application.fullName}?`)) {
      return;
    }

    try {
      await fetch(`/api/applications?id=${application.id}`, { method: "DELETE" });
      router.push("/admin/applications");
    } catch (e) {
      console.error("Failed to delete application", e);
      alert("Failed to delete application.");
    }
  };

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center min-h-[400px]">
        <div className="flex items-center gap-3 text-slate-500 font-mono text-xs">
          <Loader2 className="w-5 h-5 animate-spin text-[#0066ff]" />
          <span>Loading candidate profile...</span>
        </div>
      </div>
    );
  }

  if (error || !application) {
    return (
      <div className="p-8 max-w-2xl mx-auto text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center mx-auto">
          <AlertCircle className="w-6 h-6" />
        </div>
        <h2 className="text-xl font-bold text-slate-900">Application Not Found</h2>
        <p className="text-xs text-slate-500">The application with ID #{id} could not be retrieved.</p>
        <Link
          href="/admin/applications"
          className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-md text-xs font-medium"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Applications</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-10 space-y-8 max-w-6xl mx-auto">
      {/* Top Header & Breadcrumb */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <Link
            href="/admin/applications"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-[#0066ff] transition-colors mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Candidate Pipeline</span>
          </Link>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
              {application.fullName}
            </h1>
            <span className="text-xs font-mono px-2.5 py-0.5 rounded-full border bg-blue-50 text-[#0066ff] border-blue-200 font-semibold">
              {application.jobTitle || "General Role"}
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1 font-mono">
            Submitted on {application.submittedAt || "Recent"}
          </p>
        </div>

        {/* Delete Action */}
        <div>
          <button
            type="button"
            onClick={handleDelete}
            className="px-3.5 py-2 text-xs font-semibold text-rose-600 hover:text-white hover:bg-rose-600 border border-rose-200 rounded-md transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Delete Candidate</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left 8 Cols: Candidate Qualifications & Cover Note */}
        <div className="lg:col-span-8 space-y-6">
          {/* Resume Download Feature Banner */}
          <div className="bg-blue-50/60 border border-blue-200 rounded-xl p-5 flex items-center justify-between shadow-xs">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#0066ff] text-white flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-slate-900 text-sm">
                  {application.resumeFileName || "Candidate_Resume.pdf"}
                </div>
                <div className="text-xs text-slate-500 font-mono">
                  Submitted Candidate Resume &bull; PDF
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleDownloadResume}
              className="bg-[#0066ff] hover:bg-[#0052cc] text-white px-4 py-2 rounded-lg font-medium text-xs flex items-center gap-1.5 cursor-pointer shadow-xs transition-colors shrink-0"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </button>
          </div>

          {/* Cover Note Card */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-4">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 pb-3 border-b border-slate-100">
              Why Fit For Role &bull; Candidate Statement
            </div>
            <div className="text-sm text-slate-800 leading-relaxed whitespace-pre-wrap font-sans bg-slate-50/70 p-5 rounded-lg border border-slate-100">
              {application.coverNote || "No cover note provided by candidate."}
            </div>
          </div>
        </div>

        {/* Right 4 Cols: Contact Details & Pipeline Stage */}
        <div className="lg:col-span-4 space-y-6">
          {/* Direct Communication Buttons */}
          <div className="grid grid-cols-2 gap-3">
            <a
              href={`mailto:${application.email}?subject=InnoShri%20Careers%20-%20${encodeURIComponent(application.jobTitle || "Job Application")}`}
              className="bg-[#0066ff] hover:bg-[#0052cc] text-white py-2.5 px-4 rounded-lg text-xs font-semibold text-center transition-colors flex items-center justify-center gap-2 shadow-xs"
            >
              <Mail className="w-4 h-4" />
              <span>Email Candidate</span>
            </a>
            <a
              href={`tel:${application.phone}`}
              className="border border-slate-300 hover:bg-slate-50 text-slate-800 py-2.5 px-4 rounded-lg text-xs font-semibold text-center transition-colors flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-slate-600" />
              <span>Call Phone</span>
            </a>
          </div>

          {/* Pipeline Stage Switcher */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-3">
            <label className="block text-xs font-mono uppercase font-bold text-slate-500">
              Pipeline Stage
            </label>
            <div className="grid grid-cols-2 gap-2">
              {STAGES.map((s) => (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => handleUpdateStatus(s.key)}
                  className={`py-2 text-xs font-medium rounded-md border text-center transition-all cursor-pointer ${
                    application.status === s.key
                      ? "bg-[#0066ff] text-white border-[#0066ff] shadow-xs"
                      : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Candidate Profile Details Card */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-4">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 pb-2 border-b border-slate-100">
              Candidate Dossier
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <span className="text-slate-400 block text-[11px] font-mono">Full Name</span>
                <span className="font-semibold text-slate-900">{application.fullName}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px] font-mono">Email</span>
                <a href={`mailto:${application.email}`} className="font-medium text-[#0066ff] hover:underline">
                  {application.email}
                </a>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px] font-mono">Phone Number</span>
                <span className="font-medium text-slate-900">{application.phone}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px] font-mono">Experience</span>
                <span className="font-semibold text-slate-900">{application.experienceYears || "Not specified"}</span>
              </div>
              {application.linkedin && (
                <div>
                  <span className="text-slate-400 block text-[11px] font-mono">LinkedIn</span>
                  <a
                    href={application.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#0066ff] hover:underline flex items-center gap-1 font-medium"
                  >
                    <span>View Profile</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              )}
              {application.portfolio && (
                <div>
                  <span className="text-slate-400 block text-[11px] font-mono">Portfolio</span>
                  <a
                    href={application.portfolio}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#0066ff] hover:underline flex items-center gap-1 font-medium"
                  >
                    <span>View Portfolio</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
