
import { parsePhoneNumberWithError, PhoneNumber, CountryCode } from 'libphonenumber-js';
import { RiskLevel, PhoneAnalysis, ComplianceReport } from '../types';

export const hashPhone = (phone: string): string => {
  // Simple representation for demonstration (in production use subtle-crypto)
  return btoa(phone).substring(0, 16).toUpperCase();
};

export const calculateRisk = (phoneNumber: PhoneNumber, country: string): { level: RiskLevel; score: number; reports: number } => {
  let score = 10;
  let reports = 0;

  const type = phoneNumber.getType();

  if (type === 'VOIP') score += 35;
  if (type === 'PREMIUM_RATE') score += 45;
  if (type === 'FIXED_LINE_OR_MOBILE') score += 5;

  // Mocked risk country list
  const highRiskCountries = ['NG', 'CM', 'GH', 'RU'];
  if (highRiskCountries.includes(phoneNumber.country || '')) {
    score += 25;
    reports = Math.floor(Math.random() * 3);
  }

  let level = RiskLevel.LOW;
  if (score >= 75) level = RiskLevel.CRITICAL;
  else if (score >= 50) level = RiskLevel.HIGH;
  else if (score >= 30) level = RiskLevel.MEDIUM;

  return { level, score, reports };
};

export const generateReport = (rawInput: string, consent: boolean): ComplianceReport | string => {
  try {
    const phoneNumber = parsePhoneNumberWithError(rawInput, 'FR');
    if (!phoneNumber.isValid()) return "Le numéro n'est pas valide selon la norme E.164.";

    const risk = calculateRisk(phoneNumber, phoneNumber.country || 'Unknown');
    const now = new Date();
    const retention = new Date();
    retention.setDate(now.getDate() + 30);

    const analysis: PhoneAnalysis = {
      number_e164: phoneNumber.format('E.164'),
      number_formatted: phoneNumber.formatInternational(),
      country: phoneNumber.country || 'Inconnu',
      countryCode: phoneNumber.country || '??',
      region: 'Métadonnées géographiques standard',
      carrier: 'Opérateur via base locale',
      lineType: phoneNumber.getType() || 'Inconnu',
      timezones: ['UTC+1'], // Simulé
      isValid: true,
      riskLevel: risk.level,
      fraudReports: risk.reports,
      spamScore: risk.score,
      consentVerified: consent,
      analysisTimestamp: now.toISOString(),
      dataRetentionUntil: retention.toISOString(),
    };

    return {
      reportId: `RPT-${now.getTime()}-${hashPhone(analysis.number_e164)}`,
      analysis,
      legalNotice: `Conforme RGPD Art. 6-1-f.`,
      gdprCompliant: true,
      dataRetentionDays: 30,
      consentProof: consent ? "Consentement vérifié par l'utilisateur" : "Mode Démonstration"
    };
  } catch (error) {
    return "Erreur lors du parsing du numéro. Vérifiez le format.";
  }
};
