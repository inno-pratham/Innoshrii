import caseStudiesJson from "@/data/caseStudies.json";

export interface CaseStudyItem {
  id: string;
  slug: string;
  sectorBadge: string;
  category: "Data Centres" | "Industry" | "Smart Cities" | "Aviation" | "Pharma";
  title: string;
  subtitle: string;
  summary: string;
  client: string;
  location: string;
  heroImage: string;
  primaryMetric: {
    value: string;
    label: string;
  };
  metrics: {
    value: string;
    label: string;
    detail: string;
  }[];
  challenge: string[];
  solution: string[];
  results: string[];
  quote: {
    text: string;
    author: string;
    role: string;
  };
  productsUsed: string[];
}

export const CASE_STUDIES: CaseStudyItem[] = caseStudiesJson as CaseStudyItem[];
