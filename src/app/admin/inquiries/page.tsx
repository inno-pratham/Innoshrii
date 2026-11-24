"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Inbox,
  Search,
  Filter,
  Download,
  Mail,
  Phone,
  Clock,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  ChevronRight,
  X,
  FileSpreadsheet,
  Building2,
  Calendar,
  MessageSquare,
  User,
  Loader2,
  RefreshCw,
  Trash2,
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

const STATUS_CONFIG: Record<
  string,
  { label: string; badge: string; dot: string }
> = {
  New: {
    label: "New",
    badge: "bg-blue-50 text-blue-700 border-blue-200",
    dot: "bg-blue-500",
  },
  "In Review": {
    label: "In Review",
    badge: "bg-amber-50 text-amber-700 border-amber-200",
    dot: "bg-amber-500",
  },
  Contacted: {
    label: "Contacted",
    badge: "bg-purple-50 text-purple-700 border-purple-200",
    dot: "bg-purple-500",
  },
  Resolved: {
    label: "Resolved",
    badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
    dot: "bg-emerald-500",
  },
};

export default function AdminInquiriesPage() {
  const router = useRouter();
  const [inquiries, setInquiries] = useState<ContactInquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [sectorFilter, setSectorFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedInquiry, setSelectedInquiry] = useState<ContactInquiry | null>(
    null
  );
  const [noteInput, setNoteInput] = useState("");
  const [savingNote, setSavingNote] = useState(false);

  const fetchInquiries = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/admin/inquiries");
      if (res.ok) {
        const data = await res.json();
        setInquiries(Array.isArray(data) ? data : []);
      }
    } catch (e) {
      console.error("Failed to load inquiries:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, []);

  const handleUpdateStatus = async (
    id: number,
    newStatus: ContactInquiry["status"]
  ) => {
    // Optimistic update
    setInquiries((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: newStatus } : item
      )
    );
    if (selectedInquiry && selectedInquiry.id === id) {
      setSelectedInquiry({ ...selectedInquiry, status: newStatus });
    }

    try {
      await fetch("/api/admin/inquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: newStatus }),
      });
    } catch (e) {
      console.error("Failed to update status:", e);
      fetchInquiries();
    }
  };

  const handleDeleteInquiry = async (id: number) => {
    if (!confirm("Are you sure you want to permanently remove this inquiry?")) return;
    setInquiries((prev) => prev.filter((i) => i.id !== id));
    if (selectedInquiry && selectedInquiry.id === id) {
      setSelectedInquiry(null);
    }
    try {
      await fetch(`/api/admin/inquiries?id=${id}`, { method: "DELETE" });
    } catch (e) {
      console.error("Failed to delete inquiry:", e);
      fetchInquiries();
    }
  };

  const handleSaveNotes = async () => {
    if (!selectedInquiry) return;
    setSavingNote(true);
    try {
      await fetch("/api/admin/inquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: selectedInquiry.id, notes: noteInput }),
      });
      setSelectedInquiry({ ...selectedInquiry, notes: noteInput });
      setInquiries((prev) =>
        prev.map((item) =>
          item.id === selectedInquiry.id
            ? { ...item, notes: noteInput }
            : item
        )
      );
    } catch (e) {
      console.error(e);
    } finally {
      setSavingNote(false);
    }
  };

  // Export CSV
  const handleExportCSV = () => {
    if (inquiries.length === 0) return;

    const headers = [
      "ID",
      "Full Name",
      "Email",
      "Phone",
      "Sector",
      "Engagement",
      "Overview",
      "Status",
      "Notes",
      "Created At",
    ];

    const rows = inquiries.map((i) => [
      i.id,
      `"${i.fullName.replace(/"/g, '""')}"`,
      `"${i.email}"`,
      `"${i.phone}"`,
      `"${(i.sector || "").replace(/"/g, '""')}"`,
      `"${(i.engagement || "").replace(/"/g, '""')}"`,
      `"${(i.overview || "").replace(/"/g, '""')}"`,
      i.status,
      `"${(i.notes || "").replace(/"/g, '""')}"`,
      i.createdAt,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute(
      "download",
      `innoshri_inquiries_export_${new Date().toISOString().split("T")[0]}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Filter inquiries
  const filtered = inquiries.filter((item) => {
    const matchesSearch =
      item.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.overview || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.sector || "").toLowerCase().includes(searchQuery.toLowerCase());

    const matchesSector =
      sectorFilter === "all" ||
      (item.sector || "").toLowerCase().includes(sectorFilter.toLowerCase());

    const matchesStatus =
      statusFilter === "all" || item.status === statusFilter;

    return matchesSearch && matchesSector && matchesStatus;
  });

  const totalCount = inquiries.length;
  const newCount = inquiries.filter((i) => i.status === "New").length;
  const reviewCount = inquiries.filter((i) => i.status === "In Review").length;
  const resolvedCount = inquiries.filter((i) => i.status === "Resolved").length;

  return (
    <div className="max-w-full space-y-5">
      {/* Page Title & Operational Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <span>Inquiries Inbox</span>
            <span className="text-xs font-mono font-medium text-slate-500 bg-slate-100 px-2 py-0.5 border border-slate-200">
              {filtered.length} of {totalCount} records
            </span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Enterprise commercial leads and technical consultation requests submitted via public website.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={fetchInquiries}
            className="h-8 px-3 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 transition-colors flex items-center gap-1.5 cursor-pointer"
            title="Refresh Inquiries"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
            <span>Refresh</span>
          </button>

          <button
            onClick={handleExportCSV}
            className="h-8 px-3 text-xs font-medium text-white bg-[#0066ff] hover:bg-[#0052cc] transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* KPI Stats Strip (Dense Metric Blocks) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-white p-4 border border-slate-200/90 flex flex-col justify-between">
          <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
            Total Submissions
          </div>
          <div className="text-2xl font-bold text-slate-900 mt-2 font-mono">
            {totalCount}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">Across all infrastructure sectors</div>
        </div>

        <div className="bg-white p-4 border border-slate-200/90 flex flex-col justify-between">
          <div className="text-[11px] font-mono uppercase tracking-wider text-blue-600 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
            <span>New / Unaddressed</span>
          </div>
          <div className="text-2xl font-bold text-blue-700 mt-2 font-mono">
            {newCount}
          </div>
          <div className="text-[11px] text-blue-500 mt-1">Requires initial outreach</div>
        </div>

        <div className="bg-white p-4 border border-slate-200/90 flex flex-col justify-between">
          <div className="text-[11px] font-mono uppercase tracking-wider text-amber-600 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-600" />
            <span>In Evaluation</span>
          </div>
          <div className="text-2xl font-bold text-amber-700 mt-2 font-mono">
            {reviewCount}
          </div>
          <div className="text-[11px] text-amber-600 mt-1">Scoping facility architecture</div>
        </div>

        <div className="bg-white p-4 border border-slate-200/90 flex flex-col justify-between">
          <div className="text-[11px] font-mono uppercase tracking-wider text-emerald-600 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
            <span>Resolved / Converted</span>
          </div>
          <div className="text-2xl font-bold text-emerald-700 mt-2 font-mono">
            {resolvedCount}
          </div>
          <div className="text-[11px] text-emerald-600 mt-1">Demonstration conducted</div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-3 border border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by client name, email, facility notes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 text-xs border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-[#0066ff] transition-colors"
          />
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2">
          {/* Sector Filter */}
          <select
            value={sectorFilter}
            onChange={(e) => setSectorFilter(e.target.value)}
            className="h-8 px-2.5 text-xs border border-slate-200 bg-white text-slate-700 focus:outline-none cursor-pointer"
          >
            <option value="all">All Sectors</option>
            <option value="Data Centres">Data Centres</option>
            <option value="Airports">Airports</option>
            <option value="Smart Cities">Smart Cities</option>
            <option value="Commercial">Commercial</option>
            <option value="Energy">Energy &amp; Utilities</option>
          </select>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-8 px-2.5 text-xs border border-slate-200 bg-white text-slate-700 focus:outline-none cursor-pointer"
          >
            <option value="all">All Statuses</option>
            <option value="New">New</option>
            <option value="In Review">In Review</option>
            <option value="Contacted">Contacted</option>
            <option value="Resolved">Resolved</option>
          </select>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white border border-slate-200 overflow-hidden shadow-sm">
        {loading ? (
          <div className="p-16 text-center text-slate-400 flex flex-col items-center justify-center gap-3">
            <Loader2 className="w-6 h-6 animate-spin text-[#0066ff]" />
            <span className="text-xs font-mono">Querying PostgreSQL database...</span>
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-16 text-center text-slate-500">
            <Inbox className="w-10 h-10 text-slate-300 mx-auto mb-2" />
            <div className="font-semibold text-sm text-slate-700">No inquiries match the current filter</div>
            <p className="text-xs text-slate-400 mt-1">Try modifying search keywords or clearing sector filters.</p>
          </div>
        ) : (
          <div className="w-full overflow-x-auto no-scrollbar">
            <table className="w-full text-left border-collapse text-xs min-w-[840px]">
              <colgroup>
                <col className="w-12" />
                <col className="w-[24%]" />
                <col className="w-[20%]" />
                <col className="w-[26%]" />
                <col className="w-28" />
                <col className="w-24" />
                <col className="w-28" />
              </colgroup>
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-500 font-mono uppercase tracking-wider text-[11px]">
                  <th className="py-2.5 px-3 font-semibold text-center">ID</th>
                  <th className="py-2.5 px-3 font-semibold">Client / Contact</th>
                  <th className="py-2.5 px-3 font-semibold">Sector &amp; Engagement</th>
                  <th className="py-2.5 px-3 font-semibold">Overview Preview</th>
                  <th className="py-2.5 px-3 font-semibold">Status</th>
                  <th className="py-2.5 px-3 font-semibold">Received</th>
                  <th className="py-2.5 px-3 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((item) => {
                  return (
                    <tr
                      key={item.id}
                      onClick={() => router.push(`/admin/inquiries/${item.id}`)}
                      className="hover:bg-slate-50/80 transition-colors cursor-pointer group"
                    >
                      <td className="py-3 px-3 font-mono text-slate-400 text-center">
                        #{item.id}
                      </td>

                      <td className="py-3 px-3 overflow-hidden">
                        <div className="font-semibold text-slate-900 group-hover:text-[#0066ff] transition-colors truncate">
                          {item.fullName}
                        </div>
                        <div className="text-[11px] text-slate-400 flex items-center gap-1.5 mt-0.5 truncate">
                          <span className="truncate">{item.email}</span>
                        </div>
                      </td>

                      <td className="py-3 px-3 overflow-hidden">
                        <div className="font-medium text-slate-800 truncate">
                          {item.sector || "General Infrastructure"}
                        </div>
                        <div className="text-[11px] text-slate-400 truncate">
                          {item.engagement || "Consultation"}
                        </div>
                      </td>

                      <td className="py-3 px-3 overflow-hidden">
                        <div className="text-slate-600 truncate">
                          {item.overview}
                        </div>
                        {item.notes && (
                          <div className="text-[10px] text-blue-600 font-mono mt-0.5 flex items-center gap-1">
                            <MessageSquare className="w-3 h-3" />
                            <span>Has Note</span>
                          </div>
                        )}
                      </td>

                      <td className="py-3 px-3" onClick={(e) => e.stopPropagation()}>
                        <select
                          value={item.status}
                          onChange={(e) =>
                            handleUpdateStatus(
                              item.id,
                              e.target.value as ContactInquiry["status"]
                            )
                          }
                          className="h-7 px-2 text-[11px] font-medium border border-slate-200 rounded bg-white text-slate-700 hover:border-slate-300 focus:outline-none focus:border-[#0066ff] cursor-pointer"
                        >
                          <option value="New">New</option>
                          <option value="In Review">In Review</option>
                          <option value="Contacted">Contacted</option>
                          <option value="Resolved">Resolved</option>
                        </select>
                      </td>

                      <td className="py-3 px-3 font-mono text-slate-400 text-[11px]">
                        {new Date(item.createdAt).toISOString().split("T")[0]}
                      </td>

                      <td className="py-3 px-3 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <Link
                            href={`/admin/inquiries/${item.id}`}
                            onClick={(e) => e.stopPropagation()}
                            className="h-7 px-2.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[#0066ff] bg-blue-50/80 hover:bg-blue-100 rounded border border-blue-100 transition-colors cursor-pointer"
                          >
                            <span>Details</span>
                            <ChevronRight className="w-3 h-3" />
                          </Link>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteInquiry(item.id);
                            }}
                            className="h-7 w-7 inline-flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded transition-colors cursor-pointer"
                            title="Delete Inquiry"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
