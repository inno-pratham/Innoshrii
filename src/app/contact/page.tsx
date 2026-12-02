"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Send, ChevronDown, CheckCircle2, Loader2, AlertCircle } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    sector: "",
    engagement: "",
    overview: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Failed to send message");
      }

      setSubmitted(true);
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to submit inquiry. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white min-h-screen text-slate-900 pt-[80px]">
      {/* 2-Column Full-Bleed Layout: 60% Left Form & 40% Complete Right Image */}
      <div className="flex flex-col lg:flex-row min-h-[calc(100vh-80px)]">
        {/* Left Column: 60% Width */}
        <div className="w-full lg:w-[60%] flex flex-col justify-center px-6 sm:px-12 lg:px-16 xl:px-20 py-8 lg:py-10">
          <div className="max-w-[620px] w-full mx-auto lg:mx-0">
            {/* Breadcrumb: Home / Contact us page */}
            <div className="mb-6 text-sm">
              <Link href="/" className="text-slate-700 hover:text-black underline font-medium">
                Home
              </Link>
              <span className="text-slate-400 mx-2">/</span>
              <span className="text-[#0066ff] font-semibold">Contact us page</span>
            </div>

            {/* Title & Subtitle */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight mb-2">
              Get in touch with us
            </h1>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-8">
              Let&apos;s build a smarter, more sustainable infrastructure together.
            </p>

            {submitted ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-10 text-center">
                <CheckCircle2 className="w-16 h-16 text-emerald-600 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Message Sent!</h2>
                <p className="text-slate-600 text-base leading-relaxed mb-6">
                  Thank you, <span className="font-semibold text-slate-900">{formData.fullName}</span>. We have received your inquiry and our enterprise infrastructure team will be in touch shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="bg-[#0066ff] hover:bg-[#0052cc] text-white px-6 py-2.5 rounded-full font-semibold text-sm transition-colors"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Row 1: Full Name & Corporate Work Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase text-slate-700 mb-1.5">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Dr. Vikas Singh"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-[#f8fafc] text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#0066ff] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase text-slate-700 mb-1.5">
                      Corporate Work Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="youremail@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-[#f8fafc] text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#0066ff] transition-colors"
                    />
                  </div>
                </div>

                {/* Row 2: Phone Number & Company / Facility Authority */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase text-slate-700 mb-1.5">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 9822653915"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-[#f8fafc] text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#0066ff] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase text-slate-700 mb-1.5">
                      Company / Facility Authority
                    </label>
                    <input
                      type="text"
                      placeholder="Project manager"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-[#f8fafc] text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#0066ff] transition-colors"
                    />
                  </div>
                </div>

                {/* Row 3: Infrastructure Sector & Desired Engagement */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase text-slate-700 mb-1.5">
                      Infrastructure Sector
                    </label>
                    <div className="relative">
                      <select
                        value={formData.sector}
                        onChange={(e) => setFormData({ ...formData, sector: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-[#f8fafc] text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#0066ff] transition-colors appearance-none pr-10 cursor-pointer"
                      >
                        <option value="">Select your sector</option>
                        <option value="Data Centres">Data Centres</option>
                        <option value="Airports">Airports</option>
                        <option value="Smart Cities">Smart Cities</option>
                        <option value="Commercial Real Estate">Commercial Real Estate</option>
                        <option value="Pharmaceuticals">Pharmaceuticals</option>
                        <option value="Energy & Utilities">Energy & Utilities</option>
                        <option value="Other">Other Infrastructure</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-slate-500 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase text-slate-700 mb-1.5">
                      Desired Engagement
                    </label>
                    <input
                      type="text"
                      placeholder="Technical support"
                      value={formData.engagement}
                      onChange={(e) => setFormData({ ...formData, engagement: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-[#f8fafc] text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#0066ff] transition-colors"
                    />
                  </div>
                </div>

                {/* Row 4: Facility Problem & Scope Overview */}
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-700 mb-1.5">
                    Facility Problem &amp; Scope Overview <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Describe your current system"
                    value={formData.overview}
                    onChange={(e) => setFormData({ ...formData, overview: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-[#f8fafc] text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#0066ff] transition-colors resize-none"
                  />
                </div>

                {errorMsg && (
                  <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {/* Submit Button */}
                <div className="flex justify-start pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="h-[42px] px-5 bg-[#0066ff] hover:bg-[#0052cc] text-white rounded-full font-medium text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-50"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending message...</span>
                      </>
                    ) : (
                      <>
                        <span>Send</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Right Column: 40% Width Complete Right Section Image (Full Bleed, No Borders) */}
        <div className="w-full lg:w-[40%] relative min-h-[260px] sm:min-h-[360px] lg:min-h-full">
          <Image
            src="/assets/contact-banner.jpg"
            alt="Innoshri Team Discussion"
            fill
            className="object-cover object-center rounded-none"
            priority
          />
        </div>
      </div>
    </div>
  );
}
