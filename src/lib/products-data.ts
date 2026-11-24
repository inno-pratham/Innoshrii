import { ProductTier } from "./types";

export const PRODUCTS_DATA: ProductTier[] = [
  {
    id: "wea",
    slug: "wea",
    tierNumber: "01",
    code: "WEA",
    name: "WATER, ENERGY & AIR MANAGEMENT",
    tagPill: "ResilBiz-AI • WEA",
    heroTitle: "AI-Powered Water, Energy & Air Management",
    shortDesc:
      "Monitor resource consumption and air-quality conditions across your facilities. Identify inefficiencies, forecast demand and optimise operations with AI-powered insights to reduce utility costs and support sustainability goals.",
    fullDesc:
      "Monitor resource consumption and air-quality conditions across your facilities. Identify inefficiencies, forecast demand and optimise operations with AI-powered insights to reduce utility costs and support sustainability goals.",
    features: [
      "Reduce utility costs.",
      "Improve resource efficiency.",
      "Track sustainability and carbon impact."
    ],
    // Capabilities Grid from Figma Screenshots 3 & 4
    capabilitiesTitle: "Intelligent Water, Energy & Air Management",
    capabilitiesSubtitle:
      "Bring resource monitoring, AI-powered forecasting and intelligent optimisation together to track consumption, detect anomalies and improve operational efficiency across your facilities.",
    capabilitiesGrid: [
      {
        number: "1",
        title: "Smart Consumption Monitoring",
        description:
          "Track water, energy and air consumption across facilities and identify areas of inefficiency.",
        icon: "wand"
      },
      {
        number: "2",
        title: "AI-Powered Forecasting",
        description:
          "Predict future energy and utility demand using historical consumption patterns.",
        icon: "chart"
      },
      {
        number: "3",
        title: "Anomaly Detection",
        description:
          "Identify unusual consumption patterns and receive alerts when usage moves outside expected levels.",
        icon: "activity"
      },
      {
        number: "4",
        title: "Pattern Detection",
        description:
          "Learn daily, weekly and seasonal consumption patterns to identify after-hours usage and hidden resource waste.",
        icon: "fingerprint"
      },
      {
        number: "5",
        title: "Intelligent Set-Point Optimisation",
        description:
          "Adjust system settings based on occupancy, weather and ambient conditions to improve operational efficiency.",
        icon: "sliders"
      },
      {
        number: "6",
        title: "Energy & Power Quality Analysis",
        description:
          "Analyse power quality parameters, including harmonics, power factor and voltage imbalance, where supporting data is available.",
        icon: "zap"
      }
    ],
    // Connected Intelligence Section narrative
    ecosystemDesc1:
      "WEA contributes water, energy and air intelligence to this ecosystem, giving businesses greater visibility into resource consumption, operational efficiency and sustainability.",
    ecosystemDesc2:
      "ResilBiz-AI brings five specialised solutions together through a unified intelligence platform, helping enterprises manage and optimise their operations. WEA strengthens this ecosystem by bringing water, energy and air intelligence into the platform, helping businesses monitor resource consumption, improve efficiency and advance their sustainability goals.",
    // The Process Section (Screenshot 6)
    processTitle: "How WEA Works",
    processSubtitle:
      "From resource monitoring to intelligent optimisation, WEA turns operational data into actionable insights.",
    processSteps: [
      {
        step: "01",
        title: "Collect Resource Data",
        description:
          "Connect with meters, sensors, BMS and utility systems to collect water, energy and air-quality data across facilities.",
        icon: "database"
      },
      {
        step: "02",
        title: "Analyse & Predict",
        description:
          "AI-powered analytics identify unusual consumption, learn usage patterns and forecast resource demand to highlight potential inefficiencies.",
        icon: "brain"
      },
      {
        step: "03",
        title: "Optimise Resources",
        description:
          "Use actionable insights and supported automated set-point adjustments to improve resource efficiency, reduce waste and support better operational decisions.",
        icon: "sliders"
      }
    ],
    processBottomTitle: "Turn Resource Data into Actionable Intelligence.",
    processBottomDesc:
      "WEA brings together resource monitoring, AI-powered forecasting and intelligent analytics to give facility teams a clearer understanding of how resources are being used. By identifying consumption patterns, detecting anomalies and supporting automated optimisation through connected systems, WEA helps businesses improve efficiency and make informed operational decisions.",
    // Challenges Addressed (Screenshot 7)
    challengesTitle: "Challenges Addressed",
    challenges: [
      "Rising energy and utility expenses.",
      "Unidentified resource wastage.",
      "Limited visibility into consumption patterns.",
      "Difficulty tracking energy efficiency and carbon impact."
    ],
    // Business Impact (Screenshot 8)
    impactTitle: "Make Every Resource Count.",
    impactSubtitle:
      "Improve operational efficiency, minimise resource waste and achieve measurable value through intelligent resource management.",
    impactCards: [
      {
        title: "Reduced Energy Costs",
        description:
          "Identify inefficiencies, eliminate waste and lower utility expenses across facilities.",
        icon: "wallet"
      },
      {
        title: "Proactive Operations",
        description:
          "Detect consumption anomalies early to prevent unexpected costs and equipment strain.",
        icon: "shield"
      },
      {
        title: "Improved Equipment Health",
        description:
          "Protect critical machinery by monitoring power quality, load balance and operating conditions.",
        icon: "gauge"
      },
      {
        title: "Sustainability & Savings",
        description:
          "Track and measure progress toward carbon reduction targets while improving operational efficiency.",
        icon: "growth"
      }
    ],
    heroImage: "/assets/wea-horizontal.png",
    dashboardImage: "/assets/wea-horizontal.png",
    capabilities: [
      {
        title: "Real-time Telemetry Ingestion",
        description: "Connects with standard BACnet, Modbus, MQTT, and OPC-UA protocols.",
        metric: "100K+ pts/sec"
      },
      {
        title: "Predictive HVAC & Chiller Optimization",
        description: "AI-driven algorithms optimize chiller staging and fan speeds based on ambient thermal loads.",
        metric: "Up to 24% Savings"
      },
      {
        title: "Continuous Leak & Anomaly Detection",
        description: "Sub-meter flow analysis pinpoints concealed water leaks and compressed air drops.",
        metric: "< 2 min SLA"
      }
    ],
    metrics: [
      { value: "24%", label: "Average Energy Reduction" },
      { value: "35%", label: "Water Leak Reduction" },
      { value: "99.9%", label: "Sensor Uptime SLA" }
    ]
  },
  {
    id: "eam",
    slug: "eam",
    tierNumber: "02",
    code: "EAM",
    name: "ENTERPRISE ASSET MANAGEMENT",
    tagPill: "ResilBiz-AI • EAM",
    heroTitle: "Intelligent Enterprise Asset Management",
    shortDesc:
      "Track, maintain and manage critical enterprise assets across their lifecycle. Streamline work orders, preventive schedules and operational compliance to maximize uptime.",
    fullDesc:
      "Track, maintain and manage critical enterprise assets across their lifecycle. Streamline work orders, preventive schedules and operational compliance to maximize uptime.",
    features: [
      "Maximise asset reliability and uptime.",
      "Standardise maintenance workflows.",
      "Lower total cost of asset ownership."
    ],
    capabilitiesTitle: "Comprehensive Enterprise Asset Operations",
    capabilitiesSubtitle:
      "Digitise maintenance schedules, track equipment degradation and automate technician dispatching across all physical locations.",
    capabilitiesGrid: [
      {
        number: "1",
        title: "Digital Asset Registry",
        description:
          "Centralise all equipment specifications, warranties, documentation, and operational history in one place.",
        icon: "database"
      },
      {
        number: "2",
        title: "Automated Work Orders",
        description:
          "Generate and dispatch maintenance work orders automatically based on schedules or condition thresholds.",
        icon: "workflow"
      },
      {
        number: "3",
        title: "Lifecycle Cost Tracking",
        description:
          "Monitor total cost of ownership including maintenance, spare parts, and capital depreciation.",
        icon: "wallet"
      },
      {
        number: "4",
        title: "Preventive Scheduling",
        description:
          "Establish recurring inspection routines to catch wear and tear before equipment failures occur.",
        icon: "calendar"
      },
      {
        number: "5",
        title: "Technician SLA Management",
        description:
          "Track resolution times, assign technicians based on certifications, and optimize field velocity.",
        icon: "clock"
      },
      {
        number: "6",
        title: "Compliance & Audit Logs",
        description:
          "Maintain immutable historical logs for health, safety, and regulatory compliance audits.",
        icon: "shield"
      }
    ],
    ecosystemDesc1:
      "EAM provides comprehensive physical asset visibility to this ecosystem, ensuring operational uptime, compliance, and structured lifecycle management.",
    ecosystemDesc2:
      "ResilBiz-AI brings five specialised solutions together through a unified intelligence platform, helping enterprises manage and optimise their operations. EAM connects real-time health data directly with maintenance dispatching to ensure continuous operational readiness across all facilities.",
    processTitle: "How EAM Works",
    processSubtitle:
      "From asset onboarding to automated maintenance execution, EAM ensures peak operational readiness.",
    processSteps: [
      {
        step: "01",
        title: "Digitise Asset Inventory",
        description:
          "Ingest asset hierarchies, nameplate specs, serial numbers, and maintenance histories into a unified register.",
        icon: "database"
      },
      {
        step: "02",
        title: "Schedule & Prioritise",
        description:
          "Automate preventive maintenance schedules and dynamic work order assignment based on asset criticalities.",
        icon: "brain"
      },
      {
        step: "03",
        title: "Execute & Optimise",
        description:
          "Dispatch certified technicians with digital checklists and track real-time resolution SLAs.",
        icon: "sliders"
      }
    ],
    processBottomTitle: "Standardise Maintenance Operations Across Sites.",
    processBottomDesc:
      "ResilBiz-AI EAM bridges maintenance teams, spare parts inventory, and executive compliance into a single operational workflow.",
    challengesTitle: "Challenges Addressed",
    challenges: [
      "Frequent equipment downtime and service disruptions.",
      "Fragmented maintenance records and lost warranties.",
      "High spare parts carrying costs and emergency procurement.",
      "Difficulty demonstrating regulatory safety compliance."
    ],
    impactTitle: "Maximize Asset Longevity & Reliability.",
    impactSubtitle:
      "Streamline maintenance operations, extend machine lifecycle, and achieve measurable uptime improvements.",
    impactCards: [
      {
        title: "Reduced Downtime",
        description:
          "Prevent catastrophic equipment breakdowns through disciplined scheduled maintenance routines.",
        icon: "shield"
      },
      {
        title: "Optimised Labor Costs",
        description:
          "Dispatch certified technicians efficiently and eliminate repeat maintenance truck rolls.",
        icon: "wallet"
      },
      {
        title: "Extended Asset Lifespan",
        description:
          "Preserve capital equipment value through systematic lubrication, calibration, and tuning.",
        icon: "gauge"
      },
      {
        title: "Total Audit Compliance",
        description:
          "Generate instant audit trails for regulatory compliance, warranty claims, and insurance validation.",
        icon: "growth"
      }
    ],
    heroImage: "/assets/eam-horizontal.png",
    dashboardImage: "/assets/eam-horizontal.png",
    capabilities: [
      {
        title: "Digital Twin Asset Registry",
        description: "Classification of critical switchgears, generators, chillers, and pumps with health scorecards.",
        metric: "10,000+ Assets"
      },
      {
        title: "Automated Work Order Dispatch",
        description: "Event-triggered dispatching routes critical tickets to certified field technicians.",
        metric: "40% Faster MTTR"
      },
      {
        title: "Spare Parts Inventory Forecasting",
        description: "Predictive consumption tracking prevents stockouts of mission-critical consumables.",
        metric: "98% Accuracy"
      }
    ],
    metrics: [
      { value: "32%", label: "Reduction in Maintenance Downtime" },
      { value: "40%", label: "Improvement in Technician Velocity" },
      { value: "100%", label: "Audit Traceability" }
    ]
  },
  {
    id: "cbm",
    slug: "cbm",
    tierNumber: "03",
    code: "CBM",
    name: "CONDITION BASED MONITORING",
    tagPill: "ResilBiz-AI • CBM",
    heroTitle: "Predictive Condition-Based Monitoring",
    shortDesc:
      "Detect equipment anomalies and mechanical stress before failure occurs. Deploy real-time vibration, temperature and health analytics on critical machinery to eliminate unplanned downtime.",
    fullDesc:
      "Detect equipment anomalies and mechanical stress before failure occurs. Deploy real-time vibration, temperature and health analytics on critical machinery to eliminate unplanned downtime.",
    features: [
      "Eliminate unexpected equipment downtime.",
      "Transition from reactive to predictive maintenance.",
      "Protect high-value capital assets."
    ],
    capabilitiesTitle: "Continuous Asset Health & Predictive Analytics",
    capabilitiesSubtitle:
      "Eliminate mechanical surprises with high-frequency telemetry, machine learning models, and automated early warning signals.",
    capabilitiesGrid: [
      {
        number: "1",
        title: "Vibration Spectrum Analytics",
        description:
          "Perform continuous FFT spectral analysis to detect bearing wear, unbalance, and shaft misalignment.",
        icon: "activity"
      },
      {
        number: "2",
        title: "Thermal Runway Detection",
        description:
          "Monitor surface temperatures and heat dissipation trends to prevent motor and transformer overheating.",
        icon: "zap"
      },
      {
        number: "3",
        title: "Remaining Useful Life (RUL)",
        description:
          "Leverage predictive degradation models to forecast exact failure timeframes and plan replacements.",
        icon: "chart"
      },
      {
        number: "4",
        title: "Acoustic Emission Monitoring",
        description:
          "Detect microscopic structural changes and gas/fluid leaks using ultrasonic acoustic sensors.",
        icon: "wand"
      },
      {
        number: "5",
        title: "Automated Fault Classification",
        description:
          "AI classifies failure modes automatically, differentiating between lubrication needs and mechanical defects.",
        icon: "sliders"
      },
      {
        number: "6",
        title: "Instant Edge Alerts",
        description:
          "Trigger immediate alerts via SMS, email, or webhook when vibration thresholds exceed ISO standards.",
        icon: "fingerprint"
      }
    ],
    ecosystemDesc1:
      "CBM adds deep machine-level predictive diagnostics to this ecosystem, eliminating catastrophic breakdowns and enabling proactive maintenance.",
    ecosystemDesc2:
      "ResilBiz-AI brings five specialised solutions together through a unified intelligence platform, helping enterprises manage and optimise their operations. CBM feeds predictive vibration and thermal signals into the platform, preventing expensive downtime before it occurs.",
    processTitle: "How CBM Works",
    processSubtitle:
      "From continuous physical sensor ingestion to predictive machine failure prevention.",
    processSteps: [
      {
        step: "01",
        title: "Capture Vibration & Heat",
        description:
          "Continuous high-frequency sampling from accelerometers, thermography, and electrical current monitors.",
        icon: "database"
      },
      {
        step: "02",
        title: "Detect Spectral Anomalies",
        description:
          "Extract harmonic patterns and waveform signatures to pinpoint inner and outer race bearing degradation.",
        icon: "brain"
      },
      {
        step: "03",
        title: "Prevent Outages",
        description:
          "Issue automated maintenance triggers before physical wear causes catastrophic mechanical breakdown.",
        icon: "sliders"
      }
    ],
    processBottomTitle: "Stop Mechanical Failures Before They Happen.",
    processBottomDesc:
      "ResilBiz-AI CBM transforms rotating equipment maintenance from routine guesswork into exact, mathematically verified intervention.",
    challengesTitle: "Challenges Addressed",
    challenges: [
      "Catastrophic mechanical failures causing emergency plant shutdowns.",
      "Unplanned replacement of costly rotating equipment.",
      "Inability to detect micro-vibrations before visual damage occurs.",
      "High overtime costs for emergency mechanical repairs."
    ],
    impactTitle: "Zero Unplanned Failures. Total Confidence.",
    impactSubtitle:
      "Protect your most valuable rotating assets with continuous condition monitoring and AI-driven diagnostics.",
    impactCards: [
      {
        title: "Zero Catastrophic Failures",
        description:
          "Catch mechanical anomalies weeks ahead of failure, preventing emergency plant shutdowns.",
        icon: "shield"
      },
      {
        title: "Lower Spare Parts Capital",
        description:
          "Order replacement bearings and shafts with precision timing rather than holding excess stock.",
        icon: "wallet"
      },
      {
        title: "Maximized Equipment Uptime",
        description:
          "Maintain critical pumps, compressors, and chillers operating within optimal vibration bands.",
        icon: "gauge"
      },
      {
        title: "Data-Driven Maintenance",
        description:
          "Replace calendar-based overhauls with condition-based maintenance schedules.",
        icon: "growth"
      }
    ],
    heroImage: "/assets/cbm-horizontal.png",
    dashboardImage: "/assets/cbm-horizontal.png",
    capabilities: [
      {
        title: "High-Frequency Vibration Analytics",
        description: "Tri-axial accelerometer streams processed with FFT to spot bearing defect frequencies.",
        metric: "10 kHz Sampling"
      },
      {
        title: "Thermal Signature Mapping",
        description: "Thermal sensors flag motor winding hotspots and electrical phase over-currents.",
        metric: "< 0.5 deg C Precision"
      },
      {
        title: "Remaining Useful Life (RUL)",
        description: "Degradation curves predict days remaining before critical failure threshold is crossed.",
        metric: "95% Prediction Accuracy"
      }
    ],
    metrics: [
      { value: "85%", label: "Reduction in Unplanned Breakdowns" },
      { value: "3.5x", label: "Return on Sensor Investment" },
      { value: "14 Days", label: "Average Failure Lead Time" }
    ]
  },
  {
    id: "oex",
    slug: "oex",
    tierNumber: "04",
    code: "OEX",
    name: "OPERATIONAL EXCELLENCE",
    tagPill: "ResilBiz-AI • OEX",
    heroTitle: "Unified Operational Excellence Platform",
    shortDesc:
      "Unify operational metrics, facility KPIs and multi-site performance into unified dashboards. Drive data-driven standardisation across all enterprise teams.",
    fullDesc:
      "Unify operational metrics, facility KPIs and multi-site performance into unified dashboards. Drive data-driven standardisation across all enterprise teams.",
    features: [
      "Centralise operational visibility across sites.",
      "Automate reporting and executive dashboards.",
      "Accelerate incident response resolution."
    ],
    capabilitiesTitle: "Integrated Facility Intelligence & Reporting",
    capabilitiesSubtitle:
      "Break down data silos across operations, maintenance, and executive leadership with automated reporting and decision intelligence.",
    capabilitiesGrid: [
      {
        number: "1",
        title: "Multi-Site Unified Dashboard",
        description:
          "Gain a single-pane-of-glass overview across distributed regional facilities and buildings.",
        icon: "wand"
      },
      {
        number: "2",
        title: "Executive KPI Analytics",
        description:
          "Track MTBF, MTTR, energy intensity, and operational cost metrics in real time.",
        icon: "chart"
      },
      {
        number: "3",
        title: "Automated Compliance Reports",
        description:
          "Generate monthly and annual ESG, sustainability, and operational compliance reports with one click.",
        icon: "activity"
      },
      {
        number: "4",
        title: "Root Cause Analysis",
        description:
          "Correlate incidents with operational conditions to prevent recurring outages across facilities.",
        icon: "fingerprint"
      },
      {
        number: "5",
        title: "Cross-Facility Benchmarking",
        description:
          "Compare operational efficiency, energy consumption, and equipment uptime across different sites.",
        icon: "sliders"
      },
      {
        number: "6",
        title: "Incident Response Workflows",
        description:
          "Standardise emergency and critical incident response protocols with automated checklists.",
        icon: "zap"
      }
    ],
    ecosystemDesc1:
      "OEX orchestrates facility intelligence into executive dashboards, benchmarking performance and driving enterprise-wide operational excellence.",
    ecosystemDesc2:
      "ResilBiz-AI brings five specialised solutions together through a unified intelligence platform, helping enterprises manage and optimise their operations. OEX aggregates multi-facility data streams into actionable executive intelligence.",
    processTitle: "How OEX Works",
    processSubtitle:
      "From multi-site telemetry aggregation to unified executive standardisation.",
    processSteps: [
      {
        step: "01",
        title: "Aggregate Enterprise Data",
        description:
          "Unify telemetry across disparate facilities, geographic regions, and existing ERP systems.",
        icon: "database"
      },
      {
        step: "02",
        title: "Benchmark Performance",
        description:
          "Calculate facility health scores, MTBF, MTTR, and carbon intensity indices across all locations.",
        icon: "brain"
      },
      {
        step: "03",
        title: "Standardise Operations",
        description:
          "Distribute automated operational playbooks and executive reporting to drive continuous improvement.",
        icon: "sliders"
      }
    ],
    processBottomTitle: "Command Enterprise Operations with Clarity.",
    processBottomDesc:
      "ResilBiz-AI OEX synthesizes thousands of facility sensors into clear, board-ready operational metrics.",
    challengesTitle: "Challenges Addressed",
    challenges: [
      "Fragmented, siloed facility data across distributed physical branches.",
      "Manual and labor-intensive monthly compliance report compilation.",
      "Lack of standardized operating procedures across regional teams.",
      "Inability to benchmark top-performing vs lagging facilities."
    ],
    impactTitle: "Enterprise Standardisation & Total Visibility.",
    impactSubtitle:
      "Unify regional operations, streamline compliance reporting, and drive organizational excellence.",
    impactCards: [
      {
        title: "Single Source of Truth",
        description:
          "Eliminate manual spreadsheets with automated, live enterprise dashboards across all sites.",
        icon: "shield"
      },
      {
        title: "Accelerated Incident MTTR",
        description:
          "Respond to operational disruptions 50% faster with standardized escalation protocols.",
        icon: "wallet"
      },
      {
        title: "Executive Clarity",
        description:
          "Provide leadership with real-time insight into capital expenditure efficiency and carbon footprint.",
        icon: "gauge"
      },
      {
        title: "Continuous Benchmarking",
        description:
          "Elevate underperforming facilities by applying best-practice standards discovered platform-wide.",
        icon: "growth"
      }
    ],
    heroImage: "/assets/oex-horizontal.png",
    dashboardImage: "/assets/oex-horizontal.png",
    capabilities: [
      {
        title: "Executive KPI Cockpit",
        description: "Real-time rolling metrics for MTBF, MTTR, and Energy Utilization Index.",
        metric: "Live Multi-Site"
      },
      {
        title: "Automated Incident Dispatch",
        description: "Integrates with enterprise ITSM and ERP systems to escalate critical operational alerts.",
        metric: "Sub-second Routing"
      },
      {
        title: "ESG & Carbon Reporting",
        description: "Generates audit-ready sustainability metrics compliant with global reporting standards.",
        metric: "One-Click PDF/Excel"
      }
    ],
    metrics: [
      { value: "48%", label: "Faster Executive Reporting Cycle" },
      { value: "52%", label: "Reduction in Mean Time to Resolution" },
      { value: "100%", label: "Regional Operational Visibility" }
    ]
  },
  {
    id: "growth",
    slug: "growth",
    tierNumber: "05",
    code: "Growth",
    name: "SCALABLE INTELLIGENCE FOR TOMORROW",
    tagPill: "ResilBiz-AI • Growth",
    heroTitle: "Scalable Enterprise Intelligence for Tomorrow",
    shortDesc:
      "Scale operations seamlessly across new buildings, regions and infrastructure networks with unified AI modules, cross-facility intelligence, and extensible integrations.",
    fullDesc:
      "Scale operations seamlessly across new buildings, regions and infrastructure networks with unified AI modules, cross-facility intelligence, and extensible integrations.",
    features: [
      "Deploy scalable multi-region architectures.",
      "Integrate legacy BMS and modern IoT effortlessly.",
      "Accelerate enterprise sustainability goals."
    ],
    capabilitiesTitle: "Cross-Platform Intelligence & Scalability",
    capabilitiesSubtitle:
      "Expand your operational footprint with modular platform components designed to ingest diverse hardware standards effortlessly.",
    capabilitiesGrid: [
      {
        number: "1",
        title: "Multi-Region Scalability",
        description:
          "Deploy across new regional geographies and international locations with zero architectural friction.",
        icon: "wand"
      },
      {
        number: "2",
        title: "Extensible IoT Integrations",
        description:
          "Connect legacy BMS and modern IoT devices through open APIs, BACnet, Modbus, and MQTT.",
        icon: "chart"
      },
      {
        number: "3",
        title: "Modular AI Expansion",
        description:
          "Activate additional machine learning modules as your enterprise operational maturity evolves.",
        icon: "activity"
      },
      {
        number: "4",
        title: "Custom Dashboard Builder",
        description:
          "Empower operations teams to build tailored visualizations and telemetry views without code.",
        icon: "fingerprint"
      },
      {
        number: "5",
        title: "Enterprise Role-Based Access",
        description:
          "Granular permission controls, SSO, and audit logging built for global enterprise scale.",
        icon: "sliders"
      },
      {
        number: "6",
        title: "Future-Ready Architecture",
        description:
          "High-throughput cloud-native infrastructure capable of processing billions of sensor data points.",
        icon: "zap"
      }
    ],
    ecosystemDesc1:
      "Growth expands this ecosystem across borders and infrastructure scales, enabling seamless enterprise adoption and global intelligence.",
    ecosystemDesc2:
      "ResilBiz-AI brings five specialised solutions together through a unified intelligence platform, helping enterprises manage and optimise their operations. Growth provides the cloud foundation to scale intelligence across thousands of connected facilities worldwide.",
    processTitle: "How Growth Works",
    processSubtitle:
      "From rapid multi-region onboarding to boundless enterprise scalability.",
    processSteps: [
      {
        step: "01",
        title: "Deploy Zero-Touch Gateway",
        description:
          "Connect newly acquired or built facilities via plug-and-play edge hardware connectors.",
        icon: "database"
      },
      {
        step: "02",
        title: "Synchronise Global Models",
        description:
          "Train localized AI models with globally shared weights to accelerate learning curve for new facilities.",
        icon: "brain"
      },
      {
        step: "03",
        title: "Scale Boundlessly",
        description:
          "Expand from tens of facilities to thousands without degradation in latency, security, or uptime.",
        icon: "sliders"
      }
    ],
    processBottomTitle: "The Foundation for Enterprise Expansion.",
    processBottomDesc:
      "ResilBiz-AI Growth guarantees your operational intelligence infrastructure keeps pace with your business growth trajectory.",
    challengesTitle: "Challenges Addressed",
    challenges: [
      "Inflexible legacy architectures unable to scale to new facility acquisitions.",
      "High integration costs and vendor lock-in with proprietary BMS protocols.",
      "Complex compliance and access control management across diverse regions.",
      "Data latency bottlenecks preventing real-time global visibility."
    ],
    impactTitle: "Limitless Growth. Unified Intelligence.",
    impactSubtitle:
      "Accelerate expansion, reduce integration costs, and build a resilient infrastructure footprint.",
    impactCards: [
      {
        title: "Rapid Site Onboarding",
        description:
          "Bring new buildings and facilities online in days instead of months with plug-and-play connectors.",
        icon: "shield"
      },
      {
        title: "Zero Vendor Lock-In",
        description:
          "Integrate any sensor, protocol, or building automation system through open standard adapters.",
        icon: "wallet"
      },
      {
        title: "Global Compliance",
        description:
          "Enforce consistent enterprise-wide governance, security, and data privacy policies globally.",
        icon: "gauge"
      },
      {
        title: "Future-Proof Foundation",
        description:
          "Rest easy knowing your platform seamlessly accommodates new AI models and sensory innovations.",
        icon: "growth"
      }
    ],
    heroImage: "/assets/growth-horizontal.png",
    dashboardImage: "/assets/growth-horizontal.png",
    capabilities: [
      {
        title: "Multi-Cloud Scalable Ingestion",
        description: "Kafka-driven ingestion pipeline handling millions of events with sub-10ms latency.",
        metric: "1M+ Events/sec"
      },
      {
        title: "Enterprise SSO & Role Governance",
        description: "SAML 2.0, OIDC, and fine-grained ABAC permissions for cross-border operations.",
        metric: "Enterprise Grade"
      },
      {
        title: "Open API & Webhook Fabric",
        description: "Bidirectional REST and GraphQL APIs to pipe data into Snowflake, SAP, and custom data lakes.",
        metric: "REST & GraphQL"
      }
    ],
    metrics: [
      { value: "10x", label: "Faster Facility Onboarding Speed" },
      { value: "99.99%", label: "Global Platform Availability SLA" },
      { value: "Zero", label: "Vendor Protocol Lock-in" }
    ]
  }
];
