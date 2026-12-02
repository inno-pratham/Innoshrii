"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Send, MapPin, Briefcase, ChevronDown, ChevronUp, CheckCircle2 } from "lucide-react";

interface JobOpening {
  slug: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience?: string;
  description: string;
  responsibilities?: string[];
  requirements?: string[];
  benefits?: string[] | string;
  apply_url?: string | null;
  apply_email?: string | null;
  closes_at?: string | null;
  posted_at?: string;
  updated_at?: string;
}

export default function CareersPage() {
  const [jobs, setJobs] = useState<JobOpening[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/jobs", { headers: { Accept: "application/json" } })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (data && Array.isArray(data.items)) {
          setJobs(data.items);
        } else if (Array.isArray(data)) {
          setJobs(data);
        }
      })
      .catch((err) => {
        console.warn("Error fetching live jobs:", err);
      })
      .finally(() => setLoading(false));
  }, []);

  const toggleExpand = (slug: string) => {
    setExpandedSlug(expandedSlug === slug ? null : slug);
  };

  return (
    <div className="bg-white min-h-screen text-slate-900">
      {/* Top Banner Image */}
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
          <span className="text-[#0066ff] font-semibold">Careers</span>
        </div>

        {/* Heading & Subtitle */}
        <div className="text-center max-w-[840px] mx-auto mb-10">
          <span className="text-xs font-mono font-bold tracking-widest text-[#0066ff] uppercase mb-2.5 block">
            Careers at InnoShri
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight mb-4">
            Join Our Team
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            InnoShri provides cutting-edge AI-powered digital solutions for critical infrastructure transformation worldwide. Join a high-calibre engineering team building closed-loop intelligence for hyperscale data centres, civil airports, and pharmaceutical cleanrooms.
          </p>
        </div>

        {/* Open Positions Section */}
        <div className="max-w-[920px] mx-auto mb-10">
          <div className="flex items-center justify-between mb-8 pb-3 border-b border-slate-200">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                Open Positions
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Roles are synchronized directly with InnoShri Careers API
              </p>
            </div>
            <span className="text-xs font-bold text-[#0066ff] bg-blue-50 border border-blue-200 px-3 py-1 rounded-full">
              {jobs.length} Active {jobs.length === 1 ? "Role" : "Roles"}
            </span>
          </div>

          {/* Job Card List */}
          {loading ? (
            <div className="text-center py-12 text-slate-500 text-sm">
              Loading open positions…
            </div>
          ) : jobs.length === 0 ? (
            <div className="text-center py-12 px-6 bg-slate-50 border border-slate-200 rounded-2xl">
              <p className="text-slate-700 font-medium">
                Open positions are temporarily unavailable.
              </p>
              <p className="text-sm text-slate-500 mt-2">
                Please email your CV directly to{" "}
                <a href="mailto:careers@innoshri.com" className="text-[#0066ff] underline">
                  careers@innoshri.com
                </a>.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {jobs.map((job) => {
                const isExpanded = expandedSlug === job.slug;
                const applyHref =
                  job.apply_url ||
                  (job.apply_email
                    ? `mailto:${job.apply_email}?subject=${encodeURIComponent(
                        "Application: " + job.title
                      )}`
                    : `/apply?slug=${encodeURIComponent(job.slug)}`);

                return (
                  <article
                    key={job.slug}
                    className="border border-slate-200 rounded-2xl bg-white shadow-sm hover:border-[#0066ff]/40 transition-all overflow-hidden"
                  >
                    <div className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                      <div className="flex items-start gap-4">
                        <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 text-[#0066ff] flex items-center justify-center shrink-0 font-mono text-base font-bold">
                          {"</>"}
                        </div>
                        <div>
                          <h3 className="text-lg sm:text-xl font-bold text-slate-900 hover:text-[#0066ff] transition-colors">
                            {job.title}
                          </h3>
                          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500 font-medium mt-1">
                            <span>{job.department}</span>
                            <span>•</span>
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5 text-slate-400" />
                              {job.location}
                            </span>
                            <span>•</span>
                            <span>{job.type}</span>
                            {job.experience && (
                              <>
                                <span>•</span>
                                <span className="text-[#0066ff] font-semibold">
                                  {job.experience}
                                </span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 w-full sm:w-auto justify-start sm:justify-end shrink-0">
                        <button
                          type="button"
                          onClick={() => toggleExpand(job.slug)}
                          className="text-xs font-semibold text-slate-600 hover:text-slate-900 px-3 py-2 border border-slate-200 hover:border-slate-300 rounded-full flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          <span>{isExpanded ? "Hide Details" : "View Details"}</span>
                          {isExpanded ? (
                            <ChevronUp className="w-3.5 h-3.5" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5" />
                          )}
                        </button>

                        <a
                          href={applyHref}
                          className="h-[38px] px-5 bg-[#0066ff] hover:bg-[#0052cc] text-white rounded-full text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-sm"
                        >
                          <span>Apply now</span>
                          <Send className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>

                    {/* Expandable Role Details */}
                    {isExpanded && (
                      <div className="px-6 pb-6 pt-2 border-t border-slate-100 bg-slate-50/60 text-sm text-slate-700 space-y-4 animate-in fade-in duration-200">
                        <div>
                          <h4 className="font-bold text-xs uppercase tracking-wider text-slate-900 mb-1">
                            Role Description
                          </h4>
                          <p className="leading-relaxed text-slate-600">
                            {job.description}
                          </p>
                        </div>

                        {job.responsibilities && job.responsibilities.length > 0 && (
                          <div>
                            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-900 mb-1.5">
                              Key Responsibilities
                            </h4>
                            <ul className="list-disc list-inside space-y-1 text-slate-600">
                              {job.responsibilities.map((r, idx) => (
                                <li key={idx}>{r}</li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {job.requirements && job.requirements.length > 0 && (
                          <div>
                            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-900 mb-1.5">
                              Requirements &amp; Qualifications
                            </h4>
                            <ul className="list-disc list-inside space-y-1 text-slate-600">
                              {job.requirements.map((req, idx) => (
                                <li key={idx}>{req}</li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {Array.isArray(job.benefits) && job.benefits.length > 0 && (
                          <div>
                            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-900 mb-1.5">
                              Benefits &amp; Culture
                            </h4>
                            <ul className="list-disc list-inside space-y-1 text-slate-600">
                              {job.benefits.map((b, idx) => (
                                <li key={idx}>{b}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>

        {/* OR Divider & Direct Email Submission */}
        <div className="text-center max-w-[650px] mx-auto pt-6 border-t border-slate-200">
          <div className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4">
            Direct Resume Submission
          </div>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Don&apos;t see an exact match for your specialty? Send your resume and portfolio directly to{" "}
            <a
              href="mailto:careers@innoshri.com"
              className="text-[#0066ff] underline hover:text-[#0052cc] font-semibold"
            >
              careers@innoshri.com
            </a>{" "}
            and our talent team will review your profile.
          </p>
        </div>
      </div>
    </div>
  );
}
