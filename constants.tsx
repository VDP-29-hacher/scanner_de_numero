
import React from 'react';

export const LEGAL_WARNING = `
⚠️ AVERTISSEMENT LÉGAL CRUCIAL :
Ce logiciel ne permet pas de récupérer le nom associé sans consentement, 
la géolocalisation GPS précise ou les comptes réseaux sociaux. 
Toute tentative de contournement constitue une violation du RGPD.
`;

export const SOCIAL_WARNING = `
🔒 RECHERCHE RÉSEAUX SOCIAUX - IMPOSSIBLE SANS CONSENTEMENT
Conformément aux politiques de Facebook, Google, et Apple :
• Aucune API publique ne permet de lier un numéro à des comptes sociaux sans authentification OAuth explicite.
• Le scraping viole les CGU et constitue une infraction pénale (CFAA aux USA, art. 323-3 en France).
`;

export const COLORS = {
  [ "low" ]: "bg-emerald-500",
  [ "medium" ]: "bg-amber-500",
  [ "high" ]: "bg-orange-600",
  [ "critical" ]: "bg-red-600",
};

export const RISK_LABEL = {
  [ "low" ]: "Risque Faible",
  [ "medium" ]: "Risque Modéré",
  [ "high" ]: "Risque Élevé",
  [ "critical" ]: "Risque Critique",
};
