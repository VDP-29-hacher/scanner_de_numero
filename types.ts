
export enum RiskLevel {
  LOW = "low",
  MEDIUM = "medium",
  HIGH = "high",
  CRITICAL = "critical"
}

export interface PhoneAnalysis {
  number_e164: string;
  number_formatted: string;
  country: string;
  countryCode: string;
  region: string;
  carrier: string;
  lineType: string;
  timezones: string[];
  isValid: boolean;
  riskLevel: RiskLevel;
  fraudReports: number;
  spamScore: number;
  consentVerified: boolean;
  analysisTimestamp: string;
  dataRetentionUntil: string;
}

export interface ComplianceReport {
  reportId: string;
  analysis: PhoneAnalysis;
  legalNotice: string;
  gdprCompliant: boolean;
  dataRetentionDays: number;
  consentProof: string;
  aiInsight?: string;
}
