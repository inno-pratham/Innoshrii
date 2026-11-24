import capabilitiesJson from "@/data/capabilities.json";

export interface CapabilityDetail {
  id: string;
  slug: string;
  title: string;
  shortDesc: string;
  heroHeadline: string;
  heroDescription: string;
  image: string;
  tags: string[];
  keyFeatures: {
    title: string;
    description: string;
  }[];
  protocolsAndStandards: string[];
  operationalBenefits: {
    metric: string;
    label: string;
  }[];
  architectureSteps: {
    number: string;
    step: string;
    description: string;
  }[];
}

export const CAPABILITIES: CapabilityDetail[] = capabilitiesJson as CapabilityDetail[];
