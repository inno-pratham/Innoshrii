import Link from "next/link";
import { ShieldCheck, Lock, Server, Cpu, CheckCircle2, Award, FileCode, HardDrive } from "lucide-react";

export const metadata = {
  title: "Security & Compliance | Innoshri / ResilBiz-AI",
  description: "Enterprise security standards, SOC 2 / ISO 27001 alignment, encryption architectures, and compliance certifications for Innoshri.",
};

export default function SecurityCompliancePage() {
  return (
    <div className="bg-white min-h-screen text-slate-900 pt-[96px] pb-12 sm:pb-16">
      <div className="max-w-[1000px] mx-auto px-6">
        {/* Breadcrumb */}
        <div className="mb-6 text-sm">
          <Link href="/" className="text-slate-600 hover:text-black underline font-medium">
            Home
          </Link>
          <span className="text-slate-400 mx-2">/</span>
          <span className="text-[#0066ff] font-semibold">Security &amp; Compliance</span>
        </div>

        {/* Header */}
        <div className="border-b border-slate-200 pb-6 mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-[#0066ff] text-xs font-semibold mb-3">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Zero-Trust Enterprise Architecture</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight mb-3">
            Security &amp; Compliance
          </h1>
          <p className="text-slate-500 text-sm">
            Continuous threat mitigation, rigorous multi-tenant isolation, and verified regulatory compliance.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8 sm:mb-10">
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
            <Lock className="w-8 h-8 text-[#0066ff] mb-3" />
            <h3 className="text-lg font-bold text-slate-900 mb-2">End-to-End Cryptography</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              TLS 1.3 enforced on all external endpoints. Data at rest is secured via AES-256 with client-managed or cloud HSM keys.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
            <Server className="w-8 h-8 text-[#0066ff] mb-3" />
            <h3 className="text-lg font-bold text-slate-900 mb-2">Multi-Tenant Isolation</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Logical and cryptographic tenant separation guarantees zero data leakage between customer enterprise instances.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
            <Cpu className="w-8 h-8 text-[#0066ff] mb-3" />
            <h3 className="text-lg font-bold text-slate-900 mb-2">Zero-Trust Network Access</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Microsegmentation, mutual TLS (mTLS) between edge nodes, and hardware root of trust on IoT and supervisory gateways.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
            <Award className="w-8 h-8 text-[#0066ff] mb-3" />
            <h3 className="text-lg font-bold text-slate-900 mb-2">Compliance Alignment</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Designed to meet ISO/IEC 27001, SOC 2 Type II, IEC 62443 (Industrial Cybersecurity), and regional data residency laws.
            </p>
          </div>
        </div>

        {/* Detailed Sections */}
        <div className="space-y-8 text-slate-700 leading-relaxed text-[15px] sm:text-base">
          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 flex items-center gap-2.5">
              <HardDrive className="w-5 h-5 text-[#0066ff]" />
              <span>1. Infrastructure Resiliency &amp; Backup</span>
            </h2>
            <p className="mb-3">
              ResilBiz-AI is deployed across geo-redundant data centers with automated failover and continuous health monitoring. Point-in-time recovery ensures a <strong>Recovery Point Objective (RPO) of &lt; 15 minutes</strong> and a <strong>Recovery Time Objective (RTO) of &lt; 2 hours</strong>.
            </p>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 flex items-center gap-2.5">
              <FileCode className="w-5 h-5 text-[#0066ff]" />
              <span>2. Vulnerability Management &amp; Pen Testing</span>
            </h2>
            <p className="mb-3">
              We execute automated continuous vulnerability scanning (SAST/DAST) across all software pipelines. Furthermore, independent third-party cybersecurity firms conduct annual black-box and grey-box penetration testing on our application layer, APIs, and cloud infrastructure.
            </p>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-[#0066ff]" />
              <span>3. Security Incident Response</span>
            </h2>
            <p className="mb-4">
              Our Security Operations Center (SOC) operates 24/7/365 with automated intrusion detection and alert correlation. In the event of a verified security incident affecting customer data, Innoshri commits to notifying impacted enterprise administrators within <strong>24 hours</strong> of discovery.
            </p>
            <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 text-sm">
              <div className="font-bold text-slate-900 mb-1">Security Incident Reporting</div>
              <div className="text-slate-600">
                To report a vulnerability or contact the Innoshri Security Team:{" "}
                <a href="mailto:security@innoshri.com" className="text-[#0066ff] underline font-medium">
                  security@innoshri.com
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
