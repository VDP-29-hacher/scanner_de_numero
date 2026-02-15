
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell 
} from 'recharts';
import { 
  AlertTriangle, CheckCircle2, Globe, Radio, Clock, Fingerprint, Download, 
  ExternalLink, BrainCircuit, ShieldAlert, FileSearch, Link2, Lock 
} from 'lucide-react';
import { ComplianceReport, RiskLevel } from '../types';
import { COLORS, RISK_LABEL, SOCIAL_WARNING } from '../constants';

interface DashboardProps {
  report: ComplianceReport;
  aiSources?: { title: string; uri: string }[];
}

export const ReportView: React.FC<DashboardProps> = ({ report, aiSources = [] }) => {
  const { analysis } = report;

  const chartData = [
    { name: 'Spam Score', value: analysis.spamScore, full: 100 },
    { name: 'Fraud Reports', value: analysis.fraudReports * 20, full: 100 },
    { name: 'Metadata Quality', value: analysis.carrier !== 'Inconnu' ? 90 : 40, full: 100 },
  ];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-1">Détails de l'Analyse</h2>
          <p className="text-slate-500 text-sm flex items-center gap-1.5">
            <Fingerprint className="w-4 h-4" />
            ID Rapport: <span className="mono font-medium text-indigo-600">{report.reportId}</span>
          </p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-all shadow-sm">
            <Download className="w-4 h-4" /> Export PDF
          </button>
          <div className="bg-emerald-100 text-emerald-700 px-3 py-2 rounded-lg text-xs font-bold uppercase border border-emerald-200">
            Conformité Validée
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
            <div className={`h-2 ${COLORS[analysis.riskLevel]}`} />
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className={`p-3 rounded-xl ${analysis.riskLevel === RiskLevel.LOW ? 'bg-emerald-50' : 'bg-rose-50'}`}>
                    {analysis.riskLevel === RiskLevel.LOW ? 
                      <CheckCircle2 className="w-6 h-6 text-emerald-600" /> : 
                      <AlertTriangle className="w-6 h-6 text-rose-600" />
                    }
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 uppercase tracking-wide text-sm">Évaluation du Risque</h3>
                    <p className={`text-lg font-black ${analysis.riskLevel === RiskLevel.LOW ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {RISK_LABEL[analysis.riskLevel]}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-4xl font-black text-slate-900">{analysis.spamScore}</span>
                  <span className="text-slate-400 text-sm font-bold">/100</span>
                </div>
              </div>

              <div className="h-48 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                    <XAxis type="number" hide domain={[0, 100]} />
                    <YAxis dataKey="name" type="category" width={100} tick={{ fontSize: 12, fontWeight: 500 }} stroke="#64748b" />
                    <Tooltip 
                      cursor={{fill: '#f8fafc'}}
                      contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                    />
                    <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={24}>
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.value > 60 ? '#e11d48' : '#6366f1'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {report.aiInsight && (
            <div className="bg-indigo-900 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
                <BrainCircuit className="w-24 h-24" />
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                  <div className="p-2 bg-indigo-500/30 rounded-lg">
                    <BrainCircuit className="w-5 h-5 text-indigo-200" />
                  </div>
                  <h3 className="font-bold text-indigo-100 uppercase tracking-widest text-xs">Analyse Prédictive IA (Grounding)</h3>
                </div>
                <p className="text-lg leading-relaxed font-medium text-indigo-50 italic mb-6">
                  "{report.aiInsight}"
                </p>

                {aiSources.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-[10px] uppercase font-black text-indigo-300 tracking-wider">Sources de Grounding Google Search</h4>
                    <div className="flex flex-wrap gap-2">
                      {aiSources.map((source, i) => (
                        <a 
                          key={i} 
                          href={source.uri} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 bg-indigo-800/50 hover:bg-indigo-700/50 border border-indigo-700/50 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
                        >
                          <Link2 className="w-3 h-3" />
                          <span className="truncate max-w-[150px]">{source.title}</span>
                          <ExternalLink className="w-3 h-3 opacity-50" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Globe className="w-4 h-4 text-indigo-600" /> Métadonnées
            </h3>
            <div className="space-y-4">
              <InfoRow label="Numéro E.164" value={analysis.number_e164} icon={<Fingerprint />} />
              <InfoRow label="Pays" value={analysis.country} icon={<Globe />} />
              <InfoRow label="Région" value={analysis.region} icon={<FileSearch />} />
              <InfoRow label="Opérateur" value={analysis.carrier} icon={<Radio />} />
              <InfoRow label="Type de ligne" value={analysis.lineType} icon={<ShieldAlert />} />
              <InfoRow label="Fuseau Horaire" value={analysis.timezones[0]} icon={<Clock />} />
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6">
            <h3 className="font-bold text-amber-900 mb-2 flex items-center gap-2">
              {/* Fix: Icon now correctly resolved via Lucide import */}
              <Lock className="w-4 h-4" /> Protection des données
            </h3>
            <p className="text-xs text-amber-800 leading-relaxed mb-4">
              Ce rapport sera automatiquement supprimé de nos systèmes le :
              <br />
              <span className="font-bold">{new Date(analysis.dataRetentionUntil).toLocaleDateString('fr-FR', { dateStyle: 'long' })}</span>
            </p>
            <div className="bg-white/50 p-3 rounded-lg border border-amber-200">
               <span className="text-[10px] uppercase font-black text-amber-700">Preuve de Consentement</span>
               <p className="text-xs font-medium text-amber-900 mt-1">{report.consentProof}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 bg-slate-100 rounded-xl p-4 border border-slate-200">
        <h4 className="text-xs font-black uppercase tracking-tighter text-slate-500 mb-2">Notice de Non-Divulgation</h4>
        <p className="text-[10px] text-slate-400 leading-tight whitespace-pre-line">
          {SOCIAL_WARNING}
        </p>
      </div>
    </div>
  );
};

const InfoRow: React.FC<{ label: string; value: string; icon: React.ReactNode }> = ({ label, value, icon }) => (
  <div className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
    <div className="flex items-center gap-2 text-slate-500">
      {/* Fix: Cast icon to ReactElement<any> to satisfy cloneElement's expectations for dynamic props like className */}
      {React.cloneElement(icon as React.ReactElement<any>, { className: 'w-3.5 h-3.5' })}
      <span className="text-xs font-medium">{label}</span>
    </div>
    <span className="text-xs font-bold text-slate-900">{value}</span>
  </div>
);
