-- ==============================================================================
-- InnoShri Technologies & ResilBiz-AI Enterprise Platform Database Schema
-- Database Engine: PostgreSQL 14+
-- Architecture: Direct pg connection pool (No heavy ORM dependencies)
-- ==============================================================================

-- 1. Enable UUID Extension (Optional if UUIDs are used in enterprise migrations)
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ------------------------------------------------------------------------------
-- Table 1: admin_users
-- Enterprise RBAC credentials for InnoShri back-office administrative portal
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS admin_users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(100) UNIQUE NOT NULL,
    email VARCHAR(180) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(120) NOT NULL DEFAULT 'Innoshri Administrator',
    role VARCHAR(50) NOT NULL DEFAULT 'superadmin',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Seed default superadmin if not exists (Username: admin, Password: password)
INSERT INTO admin_users (username, email, password_hash, name, role)
VALUES ('admin', 'admin@innoshri.com', 'password', 'Innoshri Administrator', 'superadmin')
ON CONFLICT (username) DO NOTHING;


-- ------------------------------------------------------------------------------
-- Table 2: contact_inquiries
-- Commercial inquiries, live sandbox demo bookings & consultation submissions
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS contact_inquiries (
    id SERIAL PRIMARY KEY,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(180) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    sector VARCHAR(100),
    engagement VARCHAR(100),
    overview TEXT NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'New',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_contact_inquiries_email ON contact_inquiries(email);
CREATE INDEX IF NOT EXISTS idx_contact_inquiries_created_at ON contact_inquiries(created_at DESC);


-- ------------------------------------------------------------------------------
-- Table 3: job_openings
-- Active careers and engineering roles published on the careers portal
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS job_openings (
    id SERIAL PRIMARY KEY,
    slug VARCHAR(255) UNIQUE NOT NULL,
    title VARCHAR(255) NOT NULL,
    department VARCHAR(100) NOT NULL DEFAULT 'Engineering',
    location VARCHAR(150) NOT NULL DEFAULT 'Pune, India (Hybrid)',
    type VARCHAR(100) NOT NULL DEFAULT 'Full-time',
    experience VARCHAR(100) NOT NULL DEFAULT 'Senior-Role',
    description TEXT NOT NULL,
    responsibilities TEXT,
    requirements TEXT NOT NULL,
    benefits TEXT,
    status VARCHAR(50) NOT NULL DEFAULT 'Active',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_job_openings_slug ON job_openings(slug);

-- Seed Initial Open Roles
INSERT INTO job_openings (
    slug, title, department, location, type, experience, description, responsibilities, requirements, benefits, status
) VALUES 
(
    'senior-ai-ml-engineer',
    'Senior AI/ML Engineer',
    'Engineering',
    'Pune, India (Hybrid)',
    'Full-Time',
    'Senior-Role',
    'Build and deploy machine learning models for predictive maintenance and anomaly detection across our ResilBiz-AI platform. Work directly with time-series sensor telemetry from data centres, airports, and cleanroom facilities.',
    'Train and optimize physics-informed neural networks for thermodynamic modeling.\nImplement real-time streaming inference microservices at the industrial edge.\nMaintain high fault-tolerance across mission-critical client infrastructure.',
    '4+ years building production ML systems.\nStrong proficiency in Python, PyTorch, or TensorFlow.\nDeep experience with streaming sensor telemetry, SCADA, or time-series forecasting.\nSolid foundation in Docker, Kubernetes, and gRPC.',
    'Competitive compensation & high-impact equity grants.\nComprehensive family medical insurance.\nFlexible hybrid working structure at our Pune R&D lab.',
    'Active'
),
(
    'lead-embedded-systems-architect',
    'Lead Embedded Systems Architect',
    'Hardware & Edge Engineering',
    'Pune, India (On-site / Hybrid)',
    'Full-Time',
    'Lead-Role',
    'Design and validate high-reliability, air-gapped IoT edge gateways tapping BACnet, Modbus RTU/TCP, and OPC-UA control networks.',
    'Design hardware interlock fail-safes and dead-man switches.\nArchitect sub-50ms deterministic telemetry ingestion micro-gateways.\nConduct electrical compliance and CE/FCC/UL certification testing.',
    '6+ years in industrial automation, SCADA protocols, or embedded Linux.\nDeep mastery of RS-485, Modbus, BACnet/IP, and CAN bus.\nExperience with C/C++, Rust, and RTOS on ARM architectures.',
    'Top-tier compensation package.\nState-of-the-art Pune lab equipment and rapid prototyping budgets.\nRelocation assistance for Pune.',
    'Active'
)
ON CONFLICT (slug) DO NOTHING;


-- ------------------------------------------------------------------------------
-- Table 4: job_applications
-- Candidate job applications, resumes, portfolios, and hiring pipeline status
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS job_applications (
    id SERIAL PRIMARY KEY,
    job_id INT REFERENCES job_openings(id) ON DELETE SET NULL,
    job_title VARCHAR(255) NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(180) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    linkedin VARCHAR(255),
    portfolio VARCHAR(255),
    experience_years VARCHAR(50),
    resume_file_name VARCHAR(255),
    resume_data TEXT,
    cover_note TEXT,
    status VARCHAR(50) NOT NULL DEFAULT 'New',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_job_applications_email ON job_applications(email);
CREATE INDEX IF NOT EXISTS idx_job_applications_created_at ON job_applications(created_at DESC);
