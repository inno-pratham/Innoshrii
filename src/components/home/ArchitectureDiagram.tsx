"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Layers,
  Cpu,
  Cloud,
  Terminal,
  Activity,
  ArrowRight,
  ShieldCheck,
  Zap,
  Lock,
  Radio,
  Workflow,
  Server,
  Database,
  ArrowDown,
  CheckCircle2,
} from "lucide-react";

interface ArchLayer {
  id: string;
  number: string;
  name: string;
  shortDesc: string;
  icon: any;
  latency: string;
  protocols: string[];
  techStack: string[];
  capabilities: string[];
  samplePayload: string;
}

const LAYERS: ArchLayer[] = [
  {
    id: "field",
    number: "01",
    name: "Physical Field & OT Telemetry",
    shortDesc: "Direct sensor acquisition from industrial HVAC, chillers, power transformers, and cleanroom air handlers.",
    icon: Radio,
    latency: "< 10ms Sampling Rate",
    protocols: ["BACnet/IP", "Modbus RTU/TCP", "OPC UA", "MQTT-SN", "LoRaWAN"],
    techStack: ["Delta-T Thermistors", "Piezoelectric Vibration", "Ammeter CT Coils", "Static Pressure Probes"],
    capabilities: [
      "High-frequency vibration & thermal telemetry ingestion",
      "Native compatibility with Honeywell, Johnson Controls, Siemens & Schneider BMS",
      "Continuous electrical load monitoring (Harmonics, THD, Power Factor)",
    ],
    samplePayload: `{\n  "device_id": "CHILLER-03-PUNE-DC",\n  "evap_entering_temp_c": 12.4,\n  "evap_leaving_temp_c": 6.8,\n  "vibration_rms_mm_s": 1.42,\n  "compressor_power_kw": 284.5,\n  "cop_efficiency": 5.82\n}`,
  },
  {
    id: "edge",
    number: "02",
    name: "ResilBiz-Edge Gateway",
    shortDesc: "Offline-first edge industrial nodes with local machine learning inference and zero-trust security.",
    icon: Cpu,
    latency: "< 50ms Fault Interception",
    protocols: ["mTLS Zero-Trust", "TLS 1.3 WireGuard", "IEC 62443 Compliance"],
    techStack: ["Rust Runtime", "ONNX Edge Inference", "Local SQLite Ring-Buffer", "Hardware TPM 2.0"],
    capabilities: [
      "100% autonomous offline operation during internet outages",
      "Real-time microsecond surge and compressor stall detection",
      "Data sanitization and edge noise filtering before cloud ingestion",
    ],
    samplePayload: `{\n  "edge_node": "RB-GATEWAY-BANER-01",\n  "status": "AUTONOMOUS_OPERATING",\n  "buffered_events_count": 0,\n  "anomaly_score": 0.04,\n  "offline_ttl_hours": 168,\n  "cipher": "ChaCha20-Poly1305"\n}`,
  },
  {
    id: "cloud",
    number: "03",
    name: "ResilBiz-AI Cloud Engine",
    shortDesc: "Physics-informed neural networks simulating thermodynamic digital twins of your entire facility.",
    icon: Cloud,
    latency: "Adaptive 15-Minute Control Epochs",
    protocols: ["HTTPS / gRPC", "Kafka Event Streams", "PostgreSQL Time-Series"],
    techStack: ["PyTorch Thermodynamics", "PINN Digital Twin", "Distributed ML Cluster", "SOC 2 Type II"],
    capabilities: [
      "Simulates weather, passenger footfall & IT compute load 48 hours in advance",
      "Calculates globally optimal chilled water supply setpoints",
      "Predicts component mechanical degradation 30-90 days before catastrophic failure",
    ],
    samplePayload: `{\n  "twin_model": "DATA_CENTER_CHILLED_WATER_LOOP_v4",\n  "predicted_ambient_wet_bulb_c": 26.2,\n  "optimal_chwst_setpoint_c": 7.4,\n  "projected_power_saving_pct": 19.4,\n  "rUL_days_bearing_unit": 142\n}`,
  },
  {
    id: "control",
    number: "04",
    name: "Autonomous Closed-Loop Control",
    shortDesc: "Automated setpoint modulation written back into legacy SCADA and BMS without human intervention.",
    icon: Workflow,
    latency: "Continuous Bi-directional Feedback",
    protocols: ["SCADA Writeback", "BMS BACnet Analog Out", "REST Webhooks"],
    techStack: ["Fail-Safe Supervisory Fallback", "Automated Work Orders", "Audit Trail Ledger"],
    capabilities: [
      "Closed-loop actuator modulation safely bounded within OEM safety envelopes",
      "Instant rollback to factory default setpoints on any sensor anomaly",
      "Automated ESG compliance ledger and carbon savings certification",
    ],
    samplePayload: `{\n  "action": "SETPOINT_MODULATION_CONFIRMED",\n  "chwst_target_c": 7.4,\n  "actuator_valve_position_pct": 68.2,\n  "safety_envelope_check": "PASS_ALL_VERIFIED",\n  "esg_co2_kg_saved_today": 2840\n}`,
  },
];

export default function ArchitectureDiagram() {
  const [activeLayerId, setActiveLayerId] = useState<string>("edge");

  const activeLayer = LAYERS.find((l) => l.id === activeLayerId) || LAYERS[1];

  return (
    <section className="py-20 bg-[#031723] text-white relative overflow-hidden border-t border-slate-800">
      <div className="max-w-[1300px] mx-auto px-6 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/30 text-[#61aaff] text-xs font-mono uppercase tracking-wider mb-4">
            <Layers className="w-3.5 h-3.5" />
            <span>End-to-End System Architecture</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4">
            Edge-to-Cloud Autonomous Intelligence
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            How ResilBiz-AI bridges legacy building management systems (BMS/SCADA) with physics-informed artificial intelligence for continuous closed-loop optimization.
          </p>
        </div>

        {/* 4-Layer Step Flow Navbar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
          {LAYERS.map((layer) => {
            const Icon = layer.icon;
            const isActive = activeLayerId === layer.id;
            return (
              <button
                key={layer.id}
                onClick={() => setActiveLayerId(layer.id)}
                className={`p-4 border text-left transition-all cursor-pointer relative ${
                  isActive
                    ? "bg-[#0b1c2b] border-[#0066ff] shadow-lg shadow-blue-950/50"
                    : "bg-[#07131e] border-slate-800 text-slate-400 hover:border-slate-700 hover:bg-slate-900/50"
                }`}
              >
                {isActive && (
                  <div className="absolute top-0 left-0 right-0 h-1 bg-[#0066ff]" />
                )}

                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs font-bold text-[#61aaff]">
                    LAYER {layer.number}
                  </span>
                  <Icon className={`w-4 h-4 ${isActive ? "text-[#0066ff]" : "text-slate-500"}`} />
                </div>

                <div className={`font-semibold text-xs sm:text-sm ${isActive ? "text-white" : "text-slate-300"}`}>
                  {layer.name}
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive Deep-Dive Explorer Box */}
        <div className="bg-[#07131e] border border-slate-800 p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Specs & Capabilities (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xs font-mono font-bold text-white bg-[#0066ff] px-2.5 py-0.5">
                    LAYER {activeLayer.number} SPECIFICATION
                  </span>
                  <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5">
                    Latency: {activeLayer.latency}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-white tracking-tight">
                  {activeLayer.name}
                </h3>
                <p className="text-slate-300 text-sm mt-2 leading-relaxed">
                  {activeLayer.shortDesc}
                </p>
              </div>

              {/* Supported Protocols Strip */}
              <div>
                <div className="text-[11px] font-mono uppercase text-slate-400 mb-2 font-semibold">
                  Industrial Protocol Support:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {activeLayer.protocols.map((proto, i) => (
                    <span
                      key={i}
                      className="text-xs font-mono px-2.5 py-1 bg-slate-800/80 border border-slate-700 text-[#61aaff]"
                    >
                      {proto}
                    </span>
                  ))}
                </div>
              </div>

              {/* Key Capabilities */}
              <div>
                <div className="text-[11px] font-mono uppercase text-slate-400 mb-3 font-semibold">
                  Core Enterprise Architectural Capabilities:
                </div>
                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
                  {activeLayer.capabilities.map((cap, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div className="pt-4 border-t border-slate-800">
                <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block mb-1.5">
                  Underlying Hardware &amp; Software Components:
                </span>
                <div className="flex flex-wrap gap-2 text-xs text-slate-400">
                  {activeLayer.techStack.map((tech, i) => (
                    <span key={i} className="px-2 py-0.5 bg-slate-900 border border-slate-800 font-mono">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Live Telemetry JSON Inspector (5 cols) */}
            <div className="lg:col-span-5 bg-[#03111b] border border-slate-800 overflow-hidden shadow-2xl">
              <div className="px-4 py-2.5 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between text-xs font-mono text-slate-400">
                <div className="flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-[#61aaff]" />
                  <span>Telemetry Packet &bull; Layer {activeLayer.number}</span>
                </div>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </div>

              <pre className="p-4 text-xs font-mono text-emerald-400/90 overflow-x-auto leading-relaxed selection:bg-blue-600">
                {activeLayer.samplePayload}
              </pre>

              <div className="p-3 bg-slate-900/40 border-t border-slate-800 text-[11px] font-mono text-slate-500 flex items-center justify-between">
                <span>mTLS 256-bit Encrypted</span>
                <span className="text-[#61aaff]">Status: Verified 200 OK</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
