<div align="center">

<img src="public/assets/logo-cube.svg" alt="InnoShri Logo" width="68" height="68" />
<br />
<img src="public/assets/logo-text.svg" alt="InnoShri Technologies" width="180" />

### Physics-Informed Closed-Loop Intelligence for Mission-Critical Infrastructure

[![Next.js 16](https://img.shields.io/badge/Next.js-16.4.6-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-14+-336791?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Nodemailer](https://img.shields.io/badge/Nodemailer-SMTP-0066FF?style=for-the-badge&logo=gmail&logoColor=white)](https://nodemailer.com/)

[Website](https://innoshri.com) &bull; [Database Schema](schema.sql) &bull; [Documentation](#table-of-contents)

</div>

---

## Table of Contents
1. [Executive Overview](#executive-overview)
2. [System Architecture & Visual Flow](#system-architecture--visual-flow)
3. [Repository Directory & File Structure](#repository-directory--file-structure)
4. [Product Ecosystem (ResilBiz-AI)](#product-ecosystem-resilbiz-ai)
5. [Administrative Portal & ATS](#administrative-portal--ats)
6. [Database Architecture & schema.sql](#database-architecture--schemasql)
7. [Transactional Email Engine](#transactional-email-engine)
8. [Local Setup & Development Guide](#local-setup--development-guide)
9. [Production Deployment](#production-deployment)
10. [SEO & Schema Engine](#seo--schema-engine)
11. [Corporate Governance](#corporate-governance)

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

The platform is designed around a zero-latency, modular Next.js 16 App Router architecture backed by native PostgreSQL connection pooling.

<p align="center">
  <img src="public/assets/architecture-flow.svg" alt="InnoShri Architecture Flow" width="100%" />
</p>

### Architectural Request & Telemetry Sequence

```mermaid
sequenceDiagram
    autonumber
    actor Client as Facility Operator / Candidate
    participant NextApp as Next.js 16 (Turbopack)
    participant API as API Route Handlers
    participant DB as PostgreSQL 14+ (pg Pool)
    participant Mailer as Nodemailer SMTP
    participant Edge as ResilBiz-AI Edge Gateway

    %% 1. Inquiries & Consultations
    Client->>NextApp: Submits Commercial Consultation / Inquiry
    NextApp->>API: POST /api/contact (Sanitized payload)
    API->>DB: INSERT INTO contact_inquiries
    DB-->>API: 201 Created (ID Returned)
    par Parallel Dispatch
        API->>Mailer: Dispatch Team Alert Email (admin + engineering)
        API->>Mailer: Dispatch Branded Acknowledgement to Client
    end
    API-->>Client: 200 OK (Instant Confirmation Feedback)

    %% 2. Administrative Control
    actor Admin as Operations Superadmin
    Admin->>NextApp: Authenticates via /admin/login
    NextApp->>API: POST /api/admin/auth
    API->>DB: Verify bcrypt hash in admin_users
    DB-->>API: User Authorized
    API-->>Admin: Secure HTTP-Only Session Cookie
    Admin->>NextApp: Access Inquiry Triage & Candidate ATS Kanban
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
│   │   └── logo-text.svg         # InnoShri typographic logo
│   └── brand_logos/              # Client & partner enterprise SVGs
├── src/
│   ├── app/                      # Next.js 16 App Router pages & API routes
│   │   ├── admin/                # Back-office management portal (Inquiries, ATS, Jobs, RBAC)
│   │   ├── api/                  # Serverless endpoint handlers (contact, applications, auth)
│   │   ├── capabilities/         # Platform capability pillars & dynamic specification slugs
│   │   ├── case-studies/         # Verified deployment case studies & dynamic slugs
│   │   ├── products/             # ResilBiz-AI product portfolio pages
│   │   ├── layout.tsx            # Global layout with SEO schema & typography
│   │   └── page.tsx              # Public homepage landing
│   ├── components/               # Domain-driven React components
│   │   ├── home/                 # Hero, CaseStudies (2x2 + 1), Capabilities, ROI Calculator
│   │   └── layout/               # Navbar, Footer (collapsible mobile accordion), FloatingActions
│   ├── data/                     # Structured JSON data repositories (content, studies, colors)
│   └── lib/                      # Database pool (db.ts), Mailer (mail.ts), Types & Auth
├── schema.sql                    # Production PostgreSQL DDL initialization script
├── scripts/                      # Automated database migration & testing utilities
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

## Administrative Portal & ATS

The portal at `/admin` offers a unified back-office cockpit for operations and talent acquisition:

- **Dashboard Overview (`/admin`)**: Real-time metrics on unaddressed commercial leads, active applicants in the pipeline, published job roles, and platform health.
- **Inquiry Management (`/admin/inquiries`)**: Enterprise lead triage with status tagging (`New`, `In Progress`, `Contacted`, `Resolved`), sector filtering, and direct email reply hooks.
- **Candidate ATS (`/admin/applications`)**: Multi-stage recruitment Kanban (`New`, `Screening`, `Interviewing`, `Offered`, `Rejected`) with resume viewer and direct contact dispatch.
- **Job Vacancy Publisher (`/admin/jobs`)**: Create, edit, publish, or archive careers listings that automatically synchronize with `/careers` and `/sitemap.ts`.
- **RBAC User Management (`/admin/users`)**: Manage superadmin and admin accounts with encrypted passwords and privilege delegation.

### Default Superadmin Credentials
```
URL:      http://localhost:3000/admin
Username: admin
Password: password
```

---

## Database Architecture & schema.sql

The project uses native **PostgreSQL (`pg` connection pool)** instead of heavy ORMs (like Prisma) to guarantee zero cold-start latency and full raw SQL query control.

### Tables Overview
1. **`admin_users`**: Administrative credentials, roles, and timestamps.
2. **`contact_inquiries`**: Inbound commercial inquiries, facility sectors, and scope notes.
3. **`job_openings`**: Published vacancies, experience tiers, and requirements.
4. **`job_applications`**: Candidate resumes, contact details, and hiring funnel stages.

### Executing the Database Script
You can initialize or reset the database at any time using our pre-built script:
```bash
# Option A: Via NPM script
npm run db:init

# Option B: Via native PostgreSQL psql CLI
psql -U postgres -d postgres -f schema.sql
```

---

## Transactional Email Engine

Every form submission (contact consultation and career application) triggers a **dual-dispatch** email workflow via [src/lib/mail.ts](src/lib/mail.ts):

1. **Internal Team Notification**: Dispatches rich HTML alerts to administrative inboxes (`ADMIN_NOTIFICATION_EMAIL`) with client details, phone, infrastructure sector, and problem scope.
2. **Client / Applicant Confirmation**: Dispatches an instant, professional confirmation email back to the submitter with InnoShri corporate branding, CID logo (`innoshri-logo-email.png`), and a 24-business-hour response commitment.

---

## Local Setup & Development Guide

### 1. Prerequisites
- **Node.js**: `v18.17.0` or higher (Node 20+ recommended)
- **PostgreSQL**: `v14+` running locally or on a cloud provider (AWS RDS, Supabase, Neon)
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
Ensure your database and mail credentials are set:
```ini
# PostgreSQL Connection
PG_HOST=localhost
PG_PORT=5432
PG_USER=postgres
PG_PASSWORD=your_postgres_password
PG_DATABASE=postgres

# Transactional Google SMTP
EMAIL_USER=your-email@example.com
EMAIL_PASS=your_16_character_app_password
ADMIN_NOTIFICATION_EMAIL=admin@example.com
TEST_NOTIFICATION_EMAIL=team@example.com

# Admin Authentication Secret
ADMIN_SECRET=your-secure-random-admin-secret-key
```

### 5. Initialize Database
```bash
npm run db:init
```

### 6. Run Development Server
```bash
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser.

---

## Production Deployment

### Option A: Vercel (Recommended)
1. Push your repository to GitHub.
2. Import the project into Vercel.
3. Configure the environment variables (`PG_HOST`, `PG_PASSWORD`, `EMAIL_USER`, `EMAIL_PASS`, etc.) in the Vercel Project Settings.
4. Set Build Command to `npm run build` and Output Directory to `.next`.
5. Deploy.

### Option B: Linux VPS / Docker (Self-Hosted)
Build and run the Next.js standalone server:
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
- **Email**: [contact.us@innoshri.com](mailto:contact.us@innoshri.com)  
- **Phone**: +91 999999999  
- **Website**: [https://innoshri.com](https://innoshri.com)  
- **All Rights Reserved &copy; 2023&ndash;2026 InnoShri Technologies.**
