"use client";

import { useState, useRef, useEffect, Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import {
  User,
  Briefcase,
  MapPin,
  Clock,
  Send,
  Upload,
  CheckCircle2,
  Loader2,
  AlertCircle,
} from "lucide-react";

interface JobDetail {
  id: string;
  slug: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string;
}

function ApplyFormContent() {
  const searchParams = useSearchParams();
  const formRef = useRef<HTMLDivElement>(null);
  const [job, setJob] = useState<JobDetail | null>(null);
  const [loadingJob, setLoadingJob] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [resumeFileName, setResumeFileName] = useState("");
  const [resumeData, setResumeData] = useState("");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    linkedin: "",
    portfolio: "",
    fitReason: "",
  });

  useEffect(() => {
    const slug = searchParams.get("slug");
    const jobId = searchParams.get("id");
    const query = slug ? `slug=${encodeURIComponent(slug)}` : (jobId ? `id=${encodeURIComponent(jobId)}` : null);

    if (query) {
      setLoadingJob(true);
      fetch(`/api/jobs?${query}`)
        .then((res) => res.json())
        .then((data) => {
          if (data && (data.title || data.slug)) {
            setJob({
              id: data.id || data.slug,
              slug: data.slug || "",
              title: data.title || "Engineering Role",
              department: data.department || "Engineering",
              location: data.location || "Pune, India",
              type: data.type || "Full-Time",
              experience: data.experience || "Enterprise Experience",
              description: data.description || "",
              responsibilities: Array.isArray(data.responsibilities) ? data.responsibilities : [],
              requirements: Array.isArray(data.requirements) ? data.requirements : [],
              benefits: Array.isArray(data.benefits) ? data.benefits.join(", ") : (data.benefits || ""),
            });
          }
        })
        .catch(console.error)
        .finally(() => setLoadingJob(false));
    } else {
      setLoadingJob(false);
    }
  }, [searchParams]);

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setResumeFileName(file.name);
      const reader = new FileReader();
      reader.onload = () => {
        setResumeData(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobId: job?.id || "general",
          jobTitle: job?.title || "Engineering Role",
          firstName: formData.firstName,
          lastName: formData.lastName,
          fullName: `${formData.firstName} ${formData.lastName}`.trim(),
          email: formData.email,
          phone: formData.phone,
          linkedin: formData.linkedin,
          portfolio: formData.portfolio,
          resumeFileName: resumeFileName || "resume_document.pdf",
          resumeData: resumeData || "",
          whyFit: formData.fitReason,
        }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Failed to submit application");
      }

      setSubmitted(true);
    } catch (err: any) {
      setErrorMsg(err.message || "An error occurred while submitting.");
    } finally {
      setLoading(false);
    }
  };

  if (loadingJob) {
    return (
      <div className="bg-white min-h-screen text-slate-900 pt-[120px] pb-24 text-center">
        <div className="max-w-[1200px] mx-auto px-6">
          <p className="text-base text-slate-500">Loading position details from InnoShri Careers feed…</p>
        </div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="bg-white min-h-screen text-slate-900 pt-[120px] pb-24 text-center">
        <div className="max-w-[600px] mx-auto px-6 py-12 bg-slate-50 border border-slate-200 rounded-2xl">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">This position is no longer open</h2>
          <p className="text-slate-600 text-sm mb-6">
            The role you requested may have closed or been updated.
          </p>
          <Link
            href="/careers"
            className="inline-flex items-center justify-center px-6 py-2.5 bg-[#0066ff] text-white text-sm font-semibold rounded-full hover:bg-[#0052cc] transition-colors"
          >
            View all open positions
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen text-slate-900">
      {/* Top Banner Image from Assets ZIP */}
      <section className="relative w-full h-[220px] sm:h-[300px] lg:h-[360px] overflow-hidden pt-[80px]">
        <Image
          src="/assets/careers-banner.jpg"
          alt="Now Hiring - Join InnoShri Team"
          fill
          className="object-cover object-center"
          priority
        />
      </section>

      {/* Main Content Container */}
      <div className="max-w-[1200px] mx-auto px-6 pt-6 pb-12">
        {/* Breadcrumbs: Home / Careers */}
        <div className="mb-6 text-sm">
          <Link href="/" className="text-slate-700 hover:text-black underline font-medium">
            Home
          </Link>
          <span className="text-slate-400 mx-2">/</span>
          <Link href="/careers" className="text-[#0066ff] font-semibold hover:underline">
            Careers
          </Link>
        </div>

        {/* Role Header */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-8">
          <div>
            <h1 className="text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight mb-4">
              {job.title}
            </h1>

            {/* Meta Tags Line with Icons */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-sm text-slate-700 font-medium">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-slate-600" />
                <span>{job.experience || "Senior-Role"}</span>
              </div>
              <div className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-slate-600" />
                <span>{job.department || "Engineering"}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-slate-600" />
                <span>{job.location || "Pune, India (Hybrid)"}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-slate-600" />
                <span>{job.type || "Full-time"}</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={scrollToForm}
            className="h-[42px] px-5 border border-[#0066ff] text-[#0066ff] hover:bg-[#0052cc] hover:text-white rounded-full text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0"
          >
            <span>Apply for this role</span>
            <Send className="w-4 h-4" />
          </button>
        </div>

        {/* Role Description Sections */}
        <div className="space-y-8 max-w-[900px] mb-12">
          {/* About the role */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">About the role</h2>
            <p className="text-slate-700 text-base leading-relaxed">{job.description}</p>
          </div>

          {/* What We're Looking For */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              What We&apos;re Looking For
            </h2>
            <ul className="flex flex-col gap-2.5 text-slate-700 text-base">
              {job.requirements && job.requirements.length > 0 ? (
                job.requirements.map((req, i) => (
                  <li key={i} className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-900 shrink-0" />
                    <span>{req}</span>
                  </li>
                ))
              ) : (
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-900 shrink-0" />
                  <span>Demonstrated passion for AI and enterprise systems</span>
                </li>
              )}
            </ul>
          </div>

          {/* Benefits after joining */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">Benefits after joining</h2>
            <p className="text-slate-700 text-base leading-relaxed">
              {job.benefits ||
                "Competitive salary & equity packages, comprehensive health insurance, flexible working policies, and dedicated budget for professional growth."}
            </p>
          </div>
        </div>

        {/* Application Form Section */}
        <div
          ref={formRef}
          id="apply-form"
          className="pt-6 border-t border-slate-200 max-w-[900px]"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-8">
            Apply for this role
          </h2>

          {submitted ? (
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-10 text-center max-w-[650px]">
              <CheckCircle2 className="w-16 h-16 text-emerald-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-slate-900 mb-2">
                Application Submitted!
              </h3>
              <p className="text-slate-600 text-base leading-relaxed mb-6">
                Thank you for applying. We have received your application for the{" "}
                <span className="font-semibold text-slate-900">{job.title}</span> role. Our recruiting team will review your profile and reach out shortly.
              </p>
              <Link
                href="/careers"
                className="inline-block bg-[#0066ff] hover:bg-[#0052cc] text-white font-semibold text-sm px-6 py-2.5 rounded-full transition-colors"
              >
                Back to Careers
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {errorMsg && (
                <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Row 1: First Name & Last Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-900 mb-2">
                    First Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Dr. Vikas Singh"
                    value={formData.firstName}
                    onChange={(e) =>
                      setFormData({ ...formData, firstName: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0066ff] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-900 mb-2">
                    Last Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Dr. Vikas Singh"
                    value={formData.lastName}
                    onChange={(e) =>
                      setFormData({ ...formData, lastName: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0066ff] transition-colors"
                  />
                </div>
              </div>

              {/* Row 2: Email & Phone Number */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-900 mb-2">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="youremail@company.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0066ff] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-900 mb-2">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 9822653915"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0066ff] transition-colors"
                  />
                </div>
              </div>

              {/* Row 3: LinkedIn Profile URL */}
              <div>
                <label className="block text-sm font-medium text-slate-900 mb-2">
                  LinkedIn Profile URL
                </label>
                <input
                  type="url"
                  placeholder="https://www.linkedin.com"
                  value={formData.linkedin}
                  onChange={(e) =>
                    setFormData({ ...formData, linkedin: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0066ff] transition-colors"
                />
              </div>

              {/* Row 4: Portfolio / Website / GitHub URL */}
              <div>
                <label className="block text-sm font-medium text-slate-900 mb-2">
                  Portfolio / Website / GitHub URL
                </label>
                <input
                  type="url"
                  placeholder="https://www.github.com"
                  value={formData.portfolio}
                  onChange={(e) =>
                    setFormData({ ...formData, portfolio: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0066ff] transition-colors"
                />
              </div>

              {/* Row 5: Upload your resume */}
              <div>
                <label className="block text-sm font-medium text-slate-900 mb-2">
                  Upload your resume <span className="text-red-500">*</span>
                </label>
                <label className="border-2 border-dashed border-slate-300 rounded-xl p-8 flex flex-col items-center justify-center cursor-pointer hover:border-[#0066ff] transition-colors bg-slate-50/50">
                  <input
                    type="file"
                    required={!resumeFileName}
                    accept=".doc,.docx,.pdf"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <Upload className="w-6 h-6 text-slate-400 mb-2" />
                  <span className="text-sm font-medium text-slate-600 mb-1">
                    {resumeFileName ? (
                      <span className="text-[#0066ff] font-semibold">{resumeFileName}</span>
                    ) : (
                      "Drag and drop or click to upload"
                    )}
                  </span>
                  <span className="text-xs text-slate-400">
                    (.doc, .docx, .pdf supported)
                  </span>
                </label>
              </div>

              {/* Row 6: Why are you fit for this role? */}
              <div>
                <label className="block text-sm font-medium text-slate-900 mb-2">
                  Why are you fit for this role?
                </label>
                <textarea
                  rows={4}
                  placeholder="Tell us why you are fit for this role"
                  value={formData.fitReason}
                  onChange={(e) =>
                    setFormData({ ...formData, fitReason: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0066ff] transition-colors resize-none"
                />
              </div>

              {/* Submit Button Centered */}
              <div className="flex justify-center pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="h-[42px] px-5 bg-[#0066ff] hover:bg-[#0052cc] text-white rounded-full font-medium text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting application...</span>
                    </>
                  ) : (
                    <>
                      <span>Send application</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ApplyPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-[#0066ff]" />
        </div>
      }
    >
      <ApplyFormContent />
    </Suspense>
  );
}
