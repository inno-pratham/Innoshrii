<div align="center">

<img src="public/assets/logo-cube.svg" alt="InnoShri Logo" width="68" height="68" />
<br />
<img src="public/assets/logo-text.svg" alt="InnoShri Technologies" width="180" />

### Physics-Informed Closed-Loop Intelligence for Mission-Critical Infrastructure

[![Next.js 16](https://img.shields.io/badge/Next.js-16.4.6-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Nodemailer](https://img.shields.io/badge/Nodemailer-SMTP-0066FF?style=for-the-badge&logo=gmail&logoColor=white)](https://nodemailer.com/)

[Website](https://innoshri.com) &bull; [Products](/products/wea) &bull; [Capabilities](/capabilities) &bull; [Case Studies](/case-studies) &bull; [Careers](/careers) &bull; [Documentation](#table-of-contents)

</div>

---

## Table of Contents
1. [Executive Overview](#executive-overview)
2. [System Architecture & Visual Flow](#system-architecture--visual-flow)
3. [Repository Directory & File Structure](#repository-directory--file-structure)
4. [Product Ecosystem (ResilBiz-AI)](#product-ecosystem-resilbiz-ai)
5. [Transactional Email Engine](#transactional-email-engine)
6. [External Careers & Jobs API Integration](#external-careers--jobs-api-integration)
7. [Local Setup & Development Guide](#local-setup--development-guide)
8. [Production Deployment](#production-deployment)
9. [SEO & Schema Engine](#seo--schema-engine)
10. [Corporate Governance](#corporate-governance)

---

## Executive Overview

**InnoShri Technologies Pvt. Ltd.** engineers sovereign, physics-informed AI platforms for mission-critical infrastructure. From hyperscale server halls and international airport terminals to pharmaceutical cleanrooms and smart cities, our flagship enterprise software suite—**ResilBiz-AI**—replaces passive BMS/SCADA monitoring with autonomous, closed-loop predictive supervisory control.

### Core Key Milestones
- **20,000+** telemetry points ingested per screen with sub-50ms latency.
- **1.14 PUE** achieved across tropical climate hyperscale colocation facilities.
- **42%** reduction in unplanned mechanical downtime through vibration & thermal forecasting.
- **Zero** rip-and-replace: Non-invasive gateway taps ingest BACnet, Modbus RTU/TCP, OPC-UA, and SNMP.

---

## System Architecture & Visual Flow

The platform is designed around a lightweight, high-performance Next.js 16 App Router architecture backed by serverless API route handlers and direct transactional email dispatch.

<p align="center">
  <img src="public/assets/architecture-flow.svg" alt="InnoShri Architecture Flow" width="100%" />
</p>

### Architectural Request & Telemetry Sequence

```mermaid
sequenceDiagram
    autonumber
    actor Client as Enterprise Client / Candidate
    participant Web as Next.js 16 (App Router)
    participant API as Serverless Route Handlers
    participant Mailer as Nodemailer SMTP Engine
    participant ExtJobs as External Jobs API (Optional)

    %% Flow 1: Client Consultation
    Note over Client,Mailer: 1. Commercial Consultation / Inquiry
    Client->>Web: Submits /contact Inquiry Form
    Web->>API: POST /api/contact (Sanitized Payload)
    par Dual Transactional Dispatch
        API->>Mailer: Dispatch Team Notification to support@innoshri.com
        API->>Mailer: Dispatch Branded Confirmation Receipt to Client
    end
    API-->>Web: 200 OK (Instant Feedback)
    Web-->>Client: Displays Success Notification

    %% Flow 2: Career Application
    Note over Client,Mailer: 2. Career Application Pipeline
    Client->>Web: Submits Application on /apply
    Web->>API: POST /api/applications (Resume & Profile)
    par Dual Transactional Dispatch
        API->>Mailer: Dispatch Application Package to careers@innoshri.com
        API->>Mailer: Dispatch Application Receipt to Candidate
    end
    API-->>Web: 201 Created Feedback

    %% Flow 3: External Jobs Feed
    Note over Web,ExtJobs: 3. Dynamic Careers Listing
    Web->>API: GET /api/jobs (Filter by Slug or ID)
    alt External Jobs API Configured
        API->>ExtJobs: Fetch Open Roles (EXTERNAL_JOBS_API_URL)
        ExtJobs-->>API: Normalized Job Openings JSON
    else Static Fallback
        API-->>Web: Active Engineering & Pre-Sales Roles
    end
    Web-->>Client: Renders Careers Catalog
```

---

## Repository Directory & File Structure

The codebase is organized into cleanly segregated presentation, data model, business logic, and backend domains:

<p align="center">
  <img src="public/assets/file-structure.svg" alt="InnoShri File Structure" width="100%" />
</p>

```
innoshri/
├── public/                       # Static public assets
│   ├── assets/                   # Vector graphics, product diagrams & verified imagery
│   │   ├── architecture-flow.svg # System architecture diagram
│   │   ├── file-structure.svg    # Codebase directory layout diagram
│   │   ├── logo-cube.svg         # InnoShri 3D geometric brandmark
│   │   ├── logo-text.svg         # InnoShri typographic logo
│   │   └── frame-377.png         # Challenges addressed mockup
│   └── brand_logos/              # Client & partner enterprise SVGs
├── src/
│   ├── app/                      # Next.js 16 App Router pages & API routes
│   │   ├── api/                  # Serverless endpoint handlers (contact, applications, jobs)
│   │   ├── about/                # Corporate mission, philosophy & Pune R&D centre
│   │   ├── capabilities/         # Platform capability pillars & dynamic specification slugs
│   │   ├── case-studies/         # Verified deployment case studies & dynamic slugs
│   │   ├── products/             # ResilBiz-AI product portfolio pages (WEA, EAM, CBM, OEX, Growth)
│   │   ├── careers/              # Open positions directory & direct submission
│   │   ├── apply/                # Job application form with dual-dispatch mailer
│   │   ├── contact/              # Full-bleed 60/40 consultation inquiry page
│   │   ├── layout.tsx            # Global layout with SEO schema & typography
│   │   ├── page.tsx              # Public homepage landing
│   │   ├── robots.ts             # Search engine crawling policies
│   │   └── sitemap.ts            # Dynamic XML sitemap generator
│   ├── components/               # Domain-driven React components
│   │   ├── home/                 # Hero, ProductsSlider, Capabilities, CaseStudies (2x2 + 1)
│   │   └── layout/               # Navbar, Footer, FloatingActions
│   ├── data/                     # Structured JSON data repositories (content, studies, colors)
│   └── lib/                      # Transactional mailer (mail.ts), productsData, types
├── .env.example                  # Sanitized environment configuration template
└── package.json                  # Scripts & production dependencies
```

---

## Product Ecosystem (ResilBiz-AI)

InnoShri's enterprise software consists of five specialized operational modules:

| Module | Core Purpose | Protocol Ingestion | Primary Impact |
| :--- | :--- | :--- | :--- |
| **ResilBiz-AI WEA** | Water, Energy & Air Management | BACnet/IP, Modbus RTU | 15–25% Chiller & AHU Energy Reduction |
| **ResilBiz-AI EAM** | Enterprise Asset Lifecycle & CMMS | OPC-UA, RESTful API | ISO 55001 Failure Prevention |
| **ResilBiz-AI CBM** | Condition-Based Predictive Monitoring | Piezoelectric 4–20mA | Early mechanical bearing & motor anomaly detection |
| **ResilBiz-AI OEX** | Operational Excellence & Closed-Loop | BACnet MS/TP, SNMP | Eliminates Delta-T syndrome & manual setpoint errors |
| **ResilBiz-AI Growth** | Multi-Facility Portfolio Analytics | Cloud MQTT, gRPC-web | Real-time global carbon & PUE benchmarking |

---

## Transactional Email Engine

Every form submission on the platform triggers a **dual-dispatch** email workflow via [src/lib/mail.ts](src/lib/mail.ts):

1. **Commercial Consultations & Inquiries (`/contact`)**:
   - **Internal Team Alert**: Dispatched to `support@innoshri.com` with client name, phone, infrastructure sector, and system overview.
   - **Client Confirmation**: Dispatched to the submitter with InnoShri corporate branding and a 24-business-hour response SLA.

2. **Job Applications (`/apply`)**:
   - **Talent Hiring Board Alert**: Dispatched to `careers@innoshri.com` with candidate details, experience, cover note, and uploaded resume.
   - **Candidate Confirmation**: Dispatched to the candidate confirming receipt and evaluation by the technical engineering board.

---

## External Careers & Jobs API Integration

The careers subsystem is completely decoupled from any local database. When candidates view `/careers` or `/apply`, the application requests `GET /api/jobs`.

### Connecting Your External Jobs Service
Set the `EXTERNAL_JOBS_API_URL` environment variable in `.env`:
```ini
EXTERNAL_JOBS_API_URL=https://your-ats-service.com/api/jobs
```

The route handler automatically forwards search queries (`?slug=...` or `?id=...`) and normalizes the response:
```json
[
  {
    "id": "1",
    "slug": "senior-ai-ml-engineer",
    "title": "Senior AI/ML Engineer",
    "department": "Engineering",
    "location": "Pune, India (Hybrid)",
    "type": "Full-time",
    "experience": "4-7 Years",
    "description": "Role overview and mission...",
    "responsibilities": ["Time-series anomaly detection", "Edge inference optimization"],
    "requirements": ["4+ years ML with Python/PyTorch", "Streaming telemetry"],
    "status": "Active"
  }
]
```

---

## Local Setup & Development Guide

### 1. Prerequisites
- **Node.js**: `v18.17.0` or higher (Node 20+ recommended)
- **Git**

### 2. Clone Repository
```bash
git clone https://github.com/InnoshriInd/company-website.git
cd company-website
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Configure Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
Configure your mail credentials in `.env`:
```ini
# Transactional SMTP Configuration
EMAIL_USER=your-smtp-account@example.com
EMAIL_PASS=your-16-character-app-password
ADMIN_NOTIFICATION_EMAIL=support@innoshri.com
CAREERS_NOTIFICATION_EMAIL=careers@innoshri.com

# Optional External Jobs REST API
EXTERNAL_JOBS_API_URL=
```

### 5. Run Development Server
```bash
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser.

---

## Production Deployment

### Option A: Vercel (Recommended)
1. Push your repository to GitHub.
2. Import the project into Vercel.
3. Configure environment variables (`EMAIL_USER`, `EMAIL_PASS`, etc.) in Project Settings.
4. Set Build Command to `npm run build` and Output Directory to `.next`.
5. Deploy.

### Option B: Linux VPS / Docker (Self-Hosted)
Build and run the Next.js production server:
```bash
# Build the production bundle
npm run build

# Start production server with PM2
pm2 start npm --name "innoshri-web" -- start -- -p 3000
pm2 save
pm2 startup
```

---

## SEO & Schema Engine

InnoShri's web platform is built for high search visibility and rich SERP indexing:
- **JSON-LD Schema**: Embedded `@type: Organization`, `@type: SoftwareApplication` (ResilBiz-AI), and `@type: WebSite` metadata in [src/app/layout.tsx](src/app/layout.tsx).
- **Targeted Keywords**: 25+ domain keywords covering critical infrastructure AI, PUE optimization, predictive maintenance, cleanrooms, airports, and industrial IoT.
- **Dynamic Sitemaps & Robots**: Automated XML indexing via [src/app/sitemap.ts](src/app/sitemap.ts) and [src/app/robots.ts](src/app/robots.ts).

---

## Corporate Governance

**InnoShri Pvt. Ltd.**  
DS Ikon, 4th Floor, Laxman Nagar, Baner, Pune 411045, Maharashtra, India  
- **Support**: [support@innoshri.com](mailto:support@innoshri.com)  
- **Careers**: [careers@innoshri.com](mailto:careers@innoshri.com)  
- **General Inquiries**: [contact.us@innoshri.com](mailto:contact.us@innoshri.com)  
- **Website**: [https://innoshri.com](https://innoshri.com)  
- **All Rights Reserved &copy; 2023&ndash;2026 InnoShri Technologies.**
