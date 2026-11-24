"use client";

import { useState, useEffect } from "react";
import { JobOpening } from "@/lib/types";
import {
  Plus,
  Trash2,
  Edit3,
  CheckCircle2,
  Clock,
  X,
  AlertCircle,
  Briefcase,
  MapPin,
  ExternalLink,
  RefreshCw,
  Search,
} from "lucide-react";

export default function AdminJobsPage() {
  const [jobs, setJobs] = useState<JobOpening[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState<JobOpening | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Form State
  const [title, setTitle] = useState("");
  const [department, setDepartment] = useState<JobOpening["department"]>("Engineering");
  const [location, setLocation] = useState("Pune, Maharashtra (DS Ikon)");
  const [type, setType] = useState<JobOpening["type"]>("Full-Time");
  const [experience, setExperience] = useState("3-5 Years");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<JobOpening["status"]>("Active");

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/jobs");
      const data = await res.json();
      setJobs(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const openCreateModal = () => {
    setEditingJob(null);
    setTitle("");
    setDepartment("Engineering");
    setLocation("Pune, Maharashtra (DS Ikon)");
    setType("Full-Time");
    setExperience("3-5 Years");
    setDescription("");
    setStatus("Active");
    setIsModalOpen(true);
  };

  const openEditModal = (job: JobOpening) => {
    setEditingJob(job);
    setTitle(job.title);
    setDepartment(job.department);
    setLocation(job.location);
    setType(job.type);
    setExperience(job.experience);
    setDescription(job.description);
    setStatus(job.status);
    setIsModalOpen(true);
  };

  const handleSaveJob = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingJob) {
      await fetch("/api/jobs", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingJob.id,
          title,
          department,
          location,
          type,
          experience,
          description,
          status,
        }),
      });
    } else {
      await fetch("/api/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          department,
          location,
          type,
          experience,
          description,
          responsibilities: [
            "Contribute to core platform features and enterprise client deliverables",
            "Maintain high performance and security across mission-critical systems",
          ],
          requirements: [
            "Demonstrated experience in modern software architectures",
            "Strong collaboration and communication abilities",
          ],
          status,
        }),
      });
    }
    setIsModalOpen(false);
    fetchJobs();
  };

  const handleToggleStatus = async (job: JobOpening) => {
    const nextStatus = job.status === "Active" ? "Draft" : "Active";
    await fetch("/api/jobs", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: job.id,
        status: nextStatus,
      }),
    });
    fetchJobs();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this job vacancy?")) return;
    await fetch(`/api/jobs?id=${id}`, {
      method: "DELETE",
    });
    fetchJobs();
  };

  const filteredJobs = jobs.filter(
    (j) =>
      j.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      j.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
      j.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-[1300px] mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <span>Job Openings &amp; Vacancies</span>
            <span className="text-xs font-mono font-medium text-slate-500 bg-slate-100 px-2 py-0.5 border border-slate-200">
              {filteredJobs.length} roles
            </span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Create, edit, and toggle active positions displayed on the public careers portal.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={fetchJobs}
            className="h-8 px-3 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
            <span>Refresh</span>
          </button>

          <button
            onClick={openCreateModal}
            className="h-8 px-3 text-xs font-medium text-white bg-[#0066ff] hover:bg-[#0052cc] transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Post New Job</span>
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-3 border border-slate-200 flex items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by role title, department, location..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 text-xs border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-[#0066ff] transition-colors"
          />
        </div>

        <div className="text-[11px] font-mono text-slate-400">
          Click status pills to instantly toggle Active &harr; Draft on public website
        </div>
      </div>

      {/* Jobs Table */}
      <div className="bg-white border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-slate-50 text-[11px] font-mono uppercase text-slate-500 border-b border-slate-200">
              <tr>
                <th className="px-4 py-2.5 font-semibold">Role Title</th>
                <th className="px-4 py-2.5 font-semibold">Department</th>
                <th className="px-4 py-2.5 font-semibold">Location &amp; Type</th>
                <th className="px-4 py-2.5 font-semibold">Experience</th>
                <th className="px-4 py-2.5 font-semibold">Public Status</th>
                <th className="px-4 py-2.5 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredJobs.map((job) => (
                <tr key={job.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="px-4 py-3">
                    <div className="font-semibold text-slate-900 text-xs">{job.title}</div>
                    <div className="text-[10px] font-mono text-slate-400">Slug: /apply?slug={job.slug || job.id}</div>
                  </td>

                  <td className="px-4 py-3">
                    <span className="font-medium text-[11px] text-[#0066ff] bg-blue-50/80 px-2 py-0.5 border border-blue-100">
                      {job.department}
                    </span>
                  </td>

                  <td className="px-4 py-3">
                    <div className="text-slate-800">{job.location}</div>
                    <div className="text-[10px] text-slate-400">{job.type}</div>
                  </td>

                  <td className="px-4 py-3 font-mono text-slate-600 text-[11px]">
                    {job.experience}
                  </td>

                  <td className="px-4 py-3">
                    <button
                      onClick={() => handleToggleStatus(job)}
                      className={`inline-flex items-center gap-1.5 px-2 py-0.5 text-[11px] font-medium border cursor-pointer transition-colors ${
                        job.status === "Active"
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
                          : "bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100"
                      }`}
                      title="Click to toggle status"
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${job.status === "Active" ? "bg-emerald-500" : "bg-amber-500"}`} />
                      <span>{job.status}</span>
                    </button>
                  </td>

                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => openEditModal(job)}
                        className="p-1 text-slate-400 hover:text-[#0066ff] transition-colors cursor-pointer"
                        title="Edit Job"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(job.id)}
                        className="p-1 text-slate-400 hover:text-red-600 transition-colors cursor-pointer"
                        title="Delete Job"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredJobs.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-400 text-xs">
                    No job postings found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Drawer */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex justify-end transition-opacity">
          <div className="w-full max-w-lg bg-white h-full shadow-2xl border-l border-slate-200 flex flex-col justify-between overflow-y-auto animate-in slide-in-from-right duration-200 text-xs">
            <div className="p-6 border-b border-slate-200 bg-[#07131e] text-white flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#61aaff]">
                  Talent Acquisition
                </span>
                <h2 className="text-lg font-bold text-white mt-1">
                  {editingJob ? "Edit Job Vacancy" : "Create New Job Opening"}
                </h2>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveJob} className="p-6 space-y-4 flex-1">
              <div>
                <label className="block text-[11px] font-mono uppercase text-slate-700 mb-1">
                  Job Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Senior Embedded Firmware Architect"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full p-2.5 border border-slate-300 text-xs bg-slate-50 focus:bg-white focus:outline-none focus:border-[#0066ff]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-mono uppercase text-slate-700 mb-1">
                    Department
                  </label>
                  <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value as any)}
                    className="w-full p-2.5 border border-slate-300 text-xs bg-slate-50 focus:bg-white focus:outline-none cursor-pointer"
                  >
                    <option value="Engineering">Engineering</option>
                    <option value="Operations">Operations</option>
                    <option value="Product">Product</option>
                    <option value="Security">Security</option>
                    <option value="Data & Analytics">Data &amp; Analytics</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase text-slate-700 mb-1">
                    Employment Type
                  </label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as any)}
                    className="w-full p-2.5 border border-slate-300 text-xs bg-slate-50 focus:bg-white focus:outline-none cursor-pointer"
                  >
                    <option value="Full-Time">Full-Time</option>
                    <option value="Part-Time">Part-Time</option>
                    <option value="Contract">Contract</option>
                    <option value="Hybrid">Hybrid</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-mono uppercase text-slate-700 mb-1">
                    Location
                  </label>
                  <input
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full p-2.5 border border-slate-300 text-xs bg-slate-50 focus:bg-white focus:outline-none focus:border-[#0066ff]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase text-slate-700 mb-1">
                    Experience Level
                  </label>
                  <input
                    type="text"
                    required
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    placeholder="e.g. 4+ Years"
                    className="w-full p-2.5 border border-slate-300 text-xs bg-slate-50 focus:bg-white focus:outline-none focus:border-[#0066ff]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase text-slate-700 mb-1">
                  Public Status
                </label>
                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="status"
                      checked={status === "Active"}
                      onChange={() => setStatus("Active")}
                    />
                    <span>Active (Live on Website)</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="status"
                      checked={status === "Draft"}
                      onChange={() => setStatus("Draft")}
                    />
                    <span>Draft (Hidden)</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase text-slate-700 mb-1">
                  Role Description &amp; Scope
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Describe mission scope, technical requirements, and responsibilities..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full p-2.5 border border-slate-300 text-xs bg-slate-50 focus:bg-white focus:outline-none focus:border-[#0066ff] resize-none"
                />
              </div>

              <div className="pt-4 border-t border-slate-200 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-slate-200 text-slate-600 hover:bg-slate-50 font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#0066ff] hover:bg-[#0052cc] text-white font-medium shadow-sm transition-colors"
                >
                  {editingJob ? "Save Changes" : "Publish Opening"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
