export interface CapabilityItem {
  number?: string;
  title: string;
  description: string;
  icon?: string;
  metric?: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  icon?: string;
}

export interface ImpactCard {
  title: string;
  description: string;
  icon?: string;
}

export interface ProductTier {
  id: string;
  slug: string;
  tierNumber: string;
  code: string;
  name: string;
  tagPill?: string;
  heroTitle?: string;
  heroDesc?: string;
  shortDesc: string;
  fullDesc: string;
  features: string[];
  capabilitiesTitle?: string;
  capabilitiesSubtitle?: string;
  capabilitiesGrid?: CapabilityItem[];
  capabilities: {
    title: string;
    description: string;
    metric?: string;
  }[];
  ecosystemDesc1?: string;
  ecosystemDesc2?: string;
  processTitle?: string;
  processSubtitle?: string;
  processSteps?: ProcessStep[];
  processBottomTitle?: string;
  processBottomDesc?: string;
  challengesTitle?: string;
  challenges?: string[];
  impactTitle?: string;
  impactSubtitle?: string;
  impactCards?: ImpactCard[];
  heroImage: string;
  dashboardImage: string;
  metrics: {
    value: string;
    label: string;
  }[];
}

export interface JobOpening {
  id: string;
  slug?: string;
  title: string;
  department: "Engineering" | "Product" | "Operations" | "Design" | "Sales";
  location: string;
  type: "Full-Time" | "Hybrid" | "Remote";
  experience: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  status: "Active" | "Draft" | "Closed";
  postedAt: string;
}

export interface JobApplication {
  id: string;
  jobId: string;
  jobTitle: string;
  fullName: string;
  email: string;
  phone: string;
  linkedin?: string;
  portfolio?: string;
  experienceYears: string;
  resumeFileName?: string;
  resumeData?: string;
  coverNote?: string;
  status: "New" | "Reviewing" | "Shortlisted" | "Interview" | "Rejected";
  submittedAt: string;
}
