
import React from 'react';
import { Shield, Phone, FileText, Info, Lock } from 'lucide-react';

export const Header: React.FC = () => (
  <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between h-16 items-center">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <Shield className="text-white w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">
            PhoneLookup <span className="text-indigo-600">Pro</span>
          </h1>
        </div>
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Documentation</a>
          <a href="#" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">API Compliance</a>
          <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full border border-emerald-100">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-wider">RGPD/CCPA Secure</span>
          </div>
        </nav>
      </div>
    </div>
  </header>
);

export const Footer: React.FC = () => (
  <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Shield className="text-indigo-500 w-5 h-5" />
            <span className="text-white font-bold">PhoneLookup Pro</span>
          </div>
          <p className="text-sm leading-relaxed">
            Solutions professionnelles d'analyse de métadonnées téléphoniques. Conçu pour les secteurs de la Fintech, de l'Insurtech et de la Cybersécurité.
          </p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-widest">Légal</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">Politique de Confidentialité</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Conditions Générales d'Utilisation</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Droit d'Accès (Art. 15)</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-widest">Sécurité</h4>
          <div className="flex flex-wrap gap-2">
            <span className="bg-slate-800 px-3 py-1 rounded text-xs border border-slate-700">AES-256 Encrypted</span>
            <span className="bg-slate-800 px-3 py-1 rounded text-xs border border-slate-700">ISO 27001 Ready</span>
            <span className="bg-slate-800 px-3 py-1 rounded text-xs border border-slate-700">Zero-Log Policy</span>
          </div>
        </div>
      </div>
      <div className="pt-8 border-t border-slate-800 text-center text-xs">
        &copy; {new Date().getFullYear()} Solutions Conformes SARL. Tous droits réservés. Usage éducatif et professionnel.
      </div>
    </div>
  </footer>
);
