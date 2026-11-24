"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Send, Code } from "lucide-react";

interface JobOpening {
  id: string;
  slug: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience?: string;
}

const DEFAULT_JOBS: JobOpening[] = [
  {
    id: "1",
    slug: "senior-ai-ml-engineer",
    title: "Senior AI/ML Engineer",
    department: "Engineering",
    location: "Pune",
    type: "Full-time • Full-time",
  },
];

export default function CareersPage() {
  const [jobs, setJobs] = useState<JobOpening[]>(DEFAULT_JOBS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/jobs")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          const active = data.filter((j: any) => j.status === "Active");
          if (active.length > 0) {
            setJobs(active);
          }
        }
      })
      .catch((err) => console.error("Error loading jobs:", err))
      .finally(() => setLoading(false));
  }, []);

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
      <div className="max-w-[1200px] mx-auto px-6 pt-8 pb-20">
        {/* Breadcrumbs: Home / Careers */}
        <div className="mb-10 text-sm">
          <Link href="/" className="text-slate-700 hover:text-black underline font-medium">
            Home
          </Link>
          <span className="text-slate-400 mx-2">/</span>
          <span className="text-[#0066ff] font-semibold">Careers</span>
        </div>

        {/* Heading & Subtitle */}
        <div className="text-center max-w-[800px] mx-auto mb-16">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight mb-5">
            Join Our Team
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            At InnoShri, we&apos;re pioneering the digital transformation of critical infrastructure worldwide. Join a team of passionate innovators working on cutting-edge AI solutions that make a real impact on sustainability, reliability, and operational excellence.
          </p>
        </div>

        {/* Open Positions Section */}
        <div className="max-w-[880px] mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 text-center mb-8">
            Open Positions
          </h2>

          {/* Job Card List */}
          <div className="flex flex-col gap-4">
            {jobs.map((job) => (
              <div
                key={job.id}
                className="border border-slate-200 rounded-2xl p-6 sm:p-8 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-sm hover:border-[#0066ff]/40 transition-all"
              >
                <div className="flex items-center gap-6">
                  {/* Code Icon </> */}
                  <div className="font-mono text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tighter shrink-0 select-none">
                    {"</>"}
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#0066ff] mb-1">
                      {job.title}
                    </h3>
                    <p className="text-slate-500 text-xs sm:text-sm font-medium">
                      {job.location} • {job.type}
                    </p>
                  </div>
                </div>

                <Link
                  href={job.slug ? `/apply?slug=${job.slug}&id=${job.id}` : `/apply?id=${job.id}`}
                  className="h-[42px] px-5 border border-[#0066ff] text-[#0066ff] hover:bg-[#0052cc] hover:text-white rounded-full text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0"
                >
                  <span>Apply now</span>
                  <Send className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* OR Divider & Direct Email Submission */}
        <div className="text-center max-w-[650px] mx-auto pt-6">
          <div className="text-base sm:text-lg font-bold text-slate-700 tracking-wider mb-8">
            OR
          </div>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Send us your resume at{" "}
            <a
              href="mailto:careers@innoshri.com"
              className="text-[#0066ff] underline hover:text-[#0052cc] font-medium"
            >
              careers@innoshri.com
            </a>{" "}
            if you think you have anything valuable skill to contribute
          </p>
        </div>
      </div>
    </div>
  );
}
