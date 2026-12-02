import Link from "next/link";
import { FileCheck, Shield, AlertTriangle, Scale, CheckCircle2, HelpCircle } from "lucide-react";

export const metadata = {
  title: "Terms of Service | Innoshri / ResilBiz-AI",
  description: "Enterprise Terms of Service governing the use of Innoshri and ResilBiz-AI software, platforms, and related consulting services.",
};

export default function TermsOfServicePage() {
  return (
    <div className="bg-white min-h-screen text-slate-900 pt-[96px] pb-12 sm:pb-16">
      <div className="max-w-[1000px] mx-auto px-6">
        {/* Breadcrumb */}
        <div className="mb-6 text-sm">
          <Link href="/" className="text-slate-600 hover:text-black underline font-medium">
            Home
          </Link>
          <span className="text-slate-400 mx-2">/</span>
          <span className="text-[#0066ff] font-semibold">Terms of Service</span>
        </div>

        {/* Header */}
        <div className="border-b border-slate-200 pb-6 mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-[#0066ff] text-xs font-semibold mb-3">
            <FileCheck className="w-4 h-4" />
            <span>Master Services Agreement</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight mb-3">
            Terms of Service
          </h1>
          <p className="text-slate-500 text-sm">
            Last Updated: November 2026 • Applicable to all ResilBiz-AI Platforms &amp; Client Deployments
          </p>
        </div>

        {/* Content Body */}
        <div className="space-y-8 text-slate-700 leading-relaxed text-[15px] sm:text-base">
          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 flex items-center gap-2.5">
              <Scale className="w-5 h-5 text-[#0066ff]" />
              <span>1. Agreement to Terms</span>
            </h2>
            <p>
              By accessing, browsing, deploying, or utilizing the <strong>ResilBiz-AI</strong> suite (including WEA, EAM, CBM, OEX, and Growth) or any associated software, SDKs, APIs, and portals provided by <strong>Innoshri Pvt. Ltd.</strong>, you (&quot;Customer&quot;, &quot;Organization&quot;, or &quot;User&quot;) agree to be bound by these Terms of Service. If you are entering into this agreement on behalf of a corporation or entity, you warrant that you possess the requisite authority to bind such entity.
            </p>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 flex items-center gap-2.5">
              <Shield className="w-5 h-5 text-[#0066ff]" />
              <span>2. ResilBiz-AI Platform Provisioning &amp; SLAs</span>
            </h2>
            <p className="mb-3">
              Innoshri provides enterprise-grade AI software for operational management, predictive maintenance, and energy efficiency. We guarantee a <strong>99.9% service uptime availability</strong> for cloud-hosted environments, excluding scheduled maintenance windows notified at least 48 hours in advance.
            </p>
            <ul className="list-disc list-inside space-y-2 text-slate-700 pl-2">
              <li>Customers receive non-exclusive, non-transferable access according to their subscribed license tier.</li>
              <li>Edge gateway firmware and on-premise components must be maintained in compliance with our recommended specifications.</li>
              <li>24/7 mission-critical escalation channels are provided under Enterprise SLA contracts.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-[#0066ff]" />
              <span>3. Data Ownership &amp; Intellectual Property</span>
            </h2>
            <p className="mb-3">
              <strong>Customer Retains 100% Data Ownership:</strong> All facility telemetry, sensor records, internal documentation, and operational data uploaded to or ingested by ResilBiz-AI remains the exclusive property of the Customer.
            </p>
            <p>
              Innoshri retains all rights, title, and interest in and to the ResilBiz-AI software, machine learning model architectures, algorithms, UI designs, patents, trademarks, and documentation. No source code or proprietary trade secrets are transferred hereunder.
            </p>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 flex items-center gap-2.5">
              <AlertTriangle className="w-5 h-5 text-[#0066ff]" />
              <span>4. Acceptable Use &amp; Security Compliance</span>
            </h2>
            <p className="mb-3">
              Customer agrees not to:
            </p>
            <ul className="list-disc list-inside space-y-2 text-slate-700 pl-2">
              <li>Reverse engineer, decompile, or disassemble any portion of the ResilBiz-AI runtime or binaries.</li>
              <li>Bypass or disable any security, credentialing, or multi-tenant isolation mechanisms.</li>
              <li>Transmit malicious software, unauthorized network scanners, or disruptive payload streams.</li>
              <li>Sub-license or resell the platform to unauthorized third parties without written authorization.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 flex items-center gap-2.5">
              <HelpCircle className="w-5 h-5 text-[#0066ff]" />
              <span>5. Inquiries &amp; Legal Notices</span>
            </h2>
            <p className="mb-4">
              For any questions regarding these Terms or contractual notices, please reach out to:
            </p>
            <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 text-sm">
              <div className="font-bold text-slate-900 mb-1">Innoshri Pvt. Ltd. — Legal &amp; Corporate Affairs</div>
              <div className="text-slate-600">DS Ikon, 4th Floor, Laxman Nagar, Baner, Pune 411045, Maharashtra, India</div>
              <div className="text-slate-600 mt-1">
                Email:{" "}
                <a href="mailto:legal@innoshri.com" className="text-[#0066ff] underline">
                  legal@innoshri.com
                </a>{" "}
                /{" "}
                <a href="mailto:support@innoshri.com" className="text-[#0066ff] underline">
                  support@innoshri.com
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
