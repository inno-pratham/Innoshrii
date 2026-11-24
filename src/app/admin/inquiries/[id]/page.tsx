"use client";

import { useState, useEffect, use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Mail,
  Phone,
  Calendar,
  Building2,
  Clock,
  Trash2,
  CheckCircle2,
  Loader2,
  AlertCircle,
  FileSpreadsheet,
  ChevronRight,
  User,
  MessageSquare,
} from "lucide-react";

interface ContactInquiry {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  sector: string;
  engagement: string;
  overview: string;
  status: "New" | "In Review" | "Contacted" | "Resolved";
  notes?: string;
  createdAt: string;
}

const STATUS_LIST = ["New", "In Review", "Contacted", "Resolved"] as const;

export default function AdminInquiryDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const { id } = use(params);

  const [inquiry, setInquiry] = useState<ContactInquiry | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [noteInput, setNoteInput] = useState("");
  const [savingNote, setSavingNote] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  useEffect(() => {
    async function loadInquiry() {
      try {
        setLoading(true);
        const res = await fetch(`/api/admin/inquiries?id=${id}`);
        if (!res.ok) {
          throw new Error("Inquiry not found");
        }
        const data = await res.json();
        setInquiry(data);
        setNoteInput(data.notes || "");
      } catch (err: any) {
        setError(err.message || "Failed to load inquiry");
      } finally {
        setLoading(false);
      }
    }
    loadInquiry();
  }, [id]);

  const handleUpdateStatus = async (newStatus: ContactInquiry["status"]) => {
    if (!inquiry) return;
    setUpdatingStatus(true);
    setInquiry((prev) => (prev ? { ...prev, status: newStatus } : null));

    try {
      await fetch("/api/admin/inquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: inquiry.id, status: newStatus }),
      });
    } catch (e) {
      console.error("Failed to update status", e);
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleSaveNotes = async () => {
    if (!inquiry) return;
    setSavingNote(true);
    try {
      await fetch("/api/admin/inquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: inquiry.id, notes: noteInput }),
      });
      setInquiry((prev) => (prev ? { ...prev, notes: noteInput } : null));
    } catch (e) {
      console.error("Failed to save notes", e);
    } finally {
      setSavingNote(false);
    }
  };

  const handleDelete = async () => {
    if (!inquiry) return;
    if (!confirm(`Are you sure you want to permanently delete this inquiry from ${inquiry.fullName}?`)) {
      return;
    }

    try {
      await fetch(`/api/admin/inquiries?id=${inquiry.id}`, { method: "DELETE" });
      router.push("/admin/inquiries");
    } catch (e) {
      console.error("Failed to delete", e);
      alert("Failed to delete inquiry.");
    }
  };

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center min-h-[400px]">
        <div className="flex items-center gap-3 text-slate-500 font-mono text-xs">
          <Loader2 className="w-5 h-5 animate-spin text-[#0066ff]" />
          <span>Loading client inquiry details...</span>
        </div>
      </div>
    );
  }

  if (error || !inquiry) {
    return (
      <div className="p-8 max-w-2xl mx-auto text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center mx-auto">
          <AlertCircle className="w-6 h-6" />
        </div>
        <h2 className="text-xl font-bold text-slate-900">Inquiry Not Found</h2>
        <p className="text-xs text-slate-500">The inquiry with ID #{id} could not be retrieved.</p>
        <Link
          href="/admin/inquiries"
          className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-md text-xs font-medium"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Inquiries</span>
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
            href="/admin/inquiries"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-[#0066ff] transition-colors mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Inquiries</span>
          </Link>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
              Inquiry #{inquiry.id} &bull; {inquiry.fullName}
            </h1>
            <span className="text-xs font-mono px-2.5 py-0.5 rounded-full border bg-blue-50 text-[#0066ff] border-blue-200 font-semibold">
              {inquiry.status}
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1 font-mono">
            Received on {new Date(inquiry.createdAt).toLocaleString()}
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
            <span>Delete Inquiry</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left 8 Cols: Overview, Scope & Team Notes */}
        <div className="lg:col-span-8 space-y-6">
          {/* Problem Statement Card */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-slate-500 pb-3 border-b border-slate-100">
              <MessageSquare className="w-4 h-4 text-[#0066ff]" />
              <span>Facility Problem &amp; Scope Overview</span>
            </div>
            <div className="text-sm text-slate-800 leading-relaxed whitespace-pre-wrap font-sans bg-slate-50/70 p-5 rounded-lg border border-slate-100">
              {inquiry.overview}
            </div>
          </div>

          {/* Internal Team Notes Card */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
                Internal Team Notes &amp; Follow-up Log
              </div>
              {savingNote && (
                <span className="text-[11px] font-mono text-[#0066ff] flex items-center gap-1">
                  <Loader2 className="w-3 h-3 animate-spin" />
                  <span>Saving...</span>
                </span>
              )}
            </div>
            <textarea
              rows={5}
              placeholder="Record call logs, client facility requirements, next demo date, and assigned engineer..."
              value={noteInput}
              onChange={(e) => setNoteInput(e.target.value)}
              className="w-full p-4 text-xs font-mono border border-slate-200 rounded-lg bg-slate-50/50 text-slate-900 focus:outline-none focus:border-[#0066ff] focus:bg-white transition-all resize-none"
            />
            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleSaveNotes}
                disabled={savingNote}
                className="px-4 py-2 bg-slate-900 hover:bg-[#0066ff] text-white rounded-md text-xs font-medium transition-colors cursor-pointer flex items-center gap-1.5 shadow-xs"
              >
                {savingNote ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
                <span>Save Note</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right 4 Cols: Contact Details & Pipeline Status */}
        <div className="lg:col-span-4 space-y-6">
          {/* Quick Action Buttons */}
          <div className="grid grid-cols-2 gap-3">
            <a
              href={`mailto:${inquiry.email}?subject=InnoShri%20ResilBiz-AI%20Consultation`}
              className="bg-[#0066ff] hover:bg-[#0052cc] text-white py-2.5 px-4 rounded-lg text-xs font-semibold text-center transition-colors flex items-center justify-center gap-2 shadow-xs"
            >
              <Mail className="w-4 h-4" />
              <span>Email Reply</span>
            </a>
            <a
              href={`tel:${inquiry.phone}`}
              className="border border-slate-300 hover:bg-slate-50 text-slate-800 py-2.5 px-4 rounded-lg text-xs font-semibold text-center transition-colors flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-slate-600" />
              <span>Call Client</span>
            </a>
          </div>

          {/* Status Selector */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-3">
            <label className="block text-xs font-mono uppercase font-bold text-slate-500">
              Pipeline Stage
            </label>
            <div className="grid grid-cols-2 gap-2">
              {STATUS_LIST.map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => handleUpdateStatus(st)}
                  className={`py-2 text-xs font-medium rounded-md border text-center transition-all cursor-pointer ${
                    inquiry.status === st
                      ? "bg-[#0066ff] text-white border-[#0066ff] shadow-xs"
                      : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          {/* Client Details Card */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-4">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 pb-2 border-b border-slate-100">
              Client &amp; Facility Meta
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <span className="text-slate-400 block text-[11px] font-mono">Contact Person</span>
                <span className="font-semibold text-slate-900">{inquiry.fullName}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px] font-mono">Email Address</span>
                <a href={`mailto:${inquiry.email}`} className="font-medium text-[#0066ff] hover:underline">
                  {inquiry.email}
                </a>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px] font-mono">Phone Number</span>
                <span className="font-medium text-slate-900">{inquiry.phone}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px] font-mono">Industry Sector</span>
                <span className="font-semibold text-slate-900">{inquiry.sector || "Unspecified"}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px] font-mono">Engagement Model</span>
                <span className="font-semibold text-slate-900">{inquiry.engagement || "Consultation"}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
