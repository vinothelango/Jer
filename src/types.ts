export interface CompensationResult {
  jobTitle: string;
  marketContext: string;
  payStructure: {
    minimum: number;
    midpoint: number;
    maximum: number;
    currency: string;
    incentiveStructure: string;
  };
  equityRisks: string[];
  strategicActionPlan: string[];
  interactiveQuote: string;
}

export interface PolicyAuditResult {
  policyTitle: string;
  riskLevel: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  riskSummary: string;
  detectedGaps: Array<{
    area: string;
    description: string;
    remedy: string;
  }>;
  improvedDraft: string;
  complianceChecklists: string[];
}

export interface LeadSubmission {
  fullName: string;
  email: string;
  company: string;
  phone: string;
  serviceInterested: string;
  consultationDate: string;
  consultationTime: string;
  message?: string;
  diagnosticContext?: any;
}

export interface ServiceDetail {
  id: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  bullets: string[];
  iconName: string;
  callToAction: string;
}

export interface BlogItem {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  imageUrl: string;
  category: string;
}

export interface DownloadableResource {
  id: string;
  title: string;
  category: string;
  subtitle: string;
}
