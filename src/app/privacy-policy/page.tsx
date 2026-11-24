import Link from "next/link";
import { ShieldCheck, Lock, Eye, FileText, Database, Server, RefreshCw } from "lucide-react";

export const metadata = {
  title: "Privacy Policy | Innoshri / ResilBiz-AI",
  description: "Learn how Innoshri handles customer infrastructure telemetry, personal data, and privacy rights across our ResilBiz-AI platform.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white min-h-screen text-slate-900 pt-[100px] pb-24">
      <div className="max-w-[1000px] mx-auto px-6">
        {/* Breadcrumb */}
        <div className="mb-8 text-sm">
          <Link href="/" className="text-slate-600 hover:text-black underline font-medium">
            Home
          </Link>
          <span className="text-slate-400 mx-2">/</span>
          <span className="text-[#0066ff] font-semibold">Privacy Policy</span>
        </div>

        {/* Header */}
        <div className="border-b border-slate-200 pb-8 mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-[#0066ff] text-xs font-semibold mb-4">
            <ShieldCheck className="w-4 h-4" />
            <span>Enterprise Privacy Standard</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight mb-4">
            Privacy Policy
          </h1>
          <p className="text-slate-500 text-sm">
            Last Updated: November 2026 • Effective Date: January 1, 2024
          </p>
        </div>

        {/* Content Body */}
        <div className="space-y-10 text-slate-700 leading-relaxed text-[15px] sm:text-base">
          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 flex items-center gap-2.5">
              <Eye className="w-5 h-5 text-[#0066ff]" />
              <span>1. Overview &amp; Scope</span>
            </h2>
            <p>
              Innoshri Pvt. Ltd. (&quot;Innoshri&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) is committed to safeguarding the privacy and security of individuals who visit our website, interact with our services, or utilize the <strong>ResilBiz-AI</strong> enterprise platform. This Privacy Policy describes how we collect, use, store, process, and disclose information in connection with our products, websites, and customer relationships.
            </p>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 flex items-center gap-2.5">
              <Database className="w-5 h-5 text-[#0066ff]" />
              <span>2. Information We Collect</span>
            </h2>
            <p className="mb-4">
              Depending on how you interact with Innoshri and ResilBiz-AI, we collect the following categories of data:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-xl bg-slate-50 border border-slate-200">
                <h3 className="font-bold text-slate-900 text-base mb-2">A. Information You Provide Directly</h3>
                <ul className="list-disc list-inside space-y-1 text-sm text-slate-600">
                  <li>Contact details (name, corporate email, phone number, title).</li>
                  <li>Organization details (facility type, authority name, sector).</li>
                  <li>Inquiries submitted via &quot;Get in touch&quot; or Demo requests.</li>
                  <li>Job applications (CV, portfolio, LinkedIn profile).</li>
                </ul>
              </div>

              <div className="p-5 rounded-xl bg-slate-50 border border-slate-200">
                <h3 className="font-bold text-slate-900 text-base mb-2">B. Operational &amp; Sensor Telemetry</h3>
                <ul className="list-disc list-inside space-y-1 text-sm text-slate-600">
                  <li>Machine-to-machine sensor readings (water, energy, HVAC).</li>
                  <li>Equipment telemetry and operational metric stream.</li>
                  <li>System error logs, network latency, and diagnostic heartbeats.</li>
                  <li>Aggregated anomaly classification metrics.</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 flex items-center gap-2.5">
              <Server className="w-5 h-5 text-[#0066ff]" />
              <span>3. How We Process Infrastructure Data</span>
            </h2>
            <p className="mb-3">
              We process operational telemetry exclusively to deliver, maintain, and optimize ResilBiz-AI services for our enterprise customers, specifically:
            </p>
            <ul className="list-disc list-inside space-y-2 text-slate-700 pl-2">
              <li>Training localized machine learning models for anomaly detection and predictive maintenance.</li>
              <li>Generating real-time dashboards for utility usage, energy efficiency, and operational bottlenecks.</li>
              <li>Enforcing strict tenant isolation so customer telemetry is never co-mingled or exposed to third parties.</li>
              <li>Auditing compliance with local environmental and energy-conservation standards.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 flex items-center gap-2.5">
              <Lock className="w-5 h-5 text-[#0066ff]" />
              <span>4. Data Security &amp; Encryption</span>
            </h2>
            <p className="mb-3">
              Innoshri adheres to defense-in-depth cybersecurity protocols. All data in transit across public or internal networks is encrypted using <strong>TLS 1.3</strong> with high-grade cipher suites. Data at rest is encrypted using <strong>AES-256</strong>.
            </p>
            <p>
              Administrative access to customer environments is governed by role-based access control (RBAC), multi-factor authentication (MFA), and immutable session audit logging.
            </p>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 flex items-center gap-2.5">
              <RefreshCw className="w-5 h-5 text-[#0066ff]" />
              <span>5. Cookies &amp; Telemetry Preferences</span>
            </h2>
            <p className="mb-3">
              Our website uses strictly necessary cookies to ensure navigation and session security, as well as optional analytics cookies to measure feature adoption. You may update or withdraw your consent at any time via the cookie preferences widget at the bottom of the page.
            </p>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 flex items-center gap-2.5">
              <FileText className="w-5 h-5 text-[#0066ff]" />
              <span>6. Contact Our Privacy Office</span>
            </h2>
            <p className="mb-4">
              If you have any questions, requests regarding your personal data, or data subject rights inquiries (such as access, deletion, or correction), please contact our Data Protection Officer:
            </p>
            <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 text-sm">
              <div className="font-bold text-slate-900 mb-1">Innoshri Pvt. Ltd. — Data Protection Office</div>
              <div className="text-slate-600">DS Ikon, 4th Floor, Laxman Nagar, Baner, Pune 411045, Maharashtra, India</div>
              <div className="text-slate-600 mt-1">
                Email:{" "}
                <a href="mailto:privacy@innoshri.com" className="text-[#0066ff] underline">
                  privacy@innoshri.com
                </a>{" "}
                /{" "}
                <a href="mailto:contact.us@innoshri.com" className="text-[#0066ff] underline">
                  contact.us@innoshri.com
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
