
import React, { useState, useRef, useCallback } from 'react';
import { Header, Footer } from './components/Layout';
import { ReportView } from './components/Dashboard';
import { generateReport } from './utils/phone-logic';
import { getAIInsight, extractPhoneFromImage } from './services/gemini';
import { ComplianceReport } from './types';
import { Shield, Phone, Search, AlertCircle, CheckCircle, Camera, X } from 'lucide-react';
import { LEGAL_WARNING } from './constants';

const App: React.FC = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<ComplianceReport | null>(null);
  const [aiSources, setAiSources] = useState<{ title: string; uri: string }[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const startCamera = async () => {
    try {
      setError(null);
      setIsCameraActive(true);
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      setError("Impossible d'accéder à la caméra. Vérifiez les permissions.");
      setIsCameraActive(false);
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
    }
    setIsCameraActive(false);
  };

  const captureAndScan = async () => {
    if (!videoRef.current || !canvasRef.current) return;

    setLoading(true);
    const canvas = canvasRef.current;
    const video = videoRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(video, 0, 0);
      const base64Image = canvas.toDataURL('image/jpeg');
      stopCamera();
      
      const detectedNumber = await extractPhoneFromImage(base64Image);
      if (detectedNumber) {
        setPhoneNumber(detectedNumber);
        // Trigger analysis automatically
        handleAnalyzeInternal(detectedNumber);
      } else {
        setError("Aucun numéro détecté sur l'image. Veuillez saisir manuellement.");
        setLoading(false);
      }
    }
  };

  const handleAnalyzeInternal = async (num: string) => {
    setError(null);
    setReport(null);
    setAiSources([]);
    setLoading(true);

    const result = generateReport(num, consent);
    if (typeof result === 'string') {
      setError(result);
      setLoading(false);
      return;
    }

    try {
      const aiResponse = await getAIInsight(result.analysis);
      setReport({ ...result, aiInsight: aiResponse.text });
      setAiSources(aiResponse.sources);
    } catch (err) {
      console.error("AI Error:", err);
      setReport(result);
    } finally {
      setLoading(false);
    }
  };

  const handleAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneNumber.trim()) {
      setError("Veuillez saisir un numéro de téléphone.");
      return;
    }
    handleAnalyzeInternal(phoneNumber);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-12 max-w-6xl">
        {/* Hero Section */}
        {!report && !isCameraActive && (
          <div className="text-center mb-16 animate-in fade-in slide-in-from-top-4 duration-700">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-50 text-indigo-700 rounded-full text-xs font-bold uppercase tracking-widest border border-indigo-100 mb-6">
              <Shield className="w-3.5 h-3.5" /> Intelligence de Cyber-Audit
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">
              Analyse de Risque <br /><span className="text-indigo-600">Augmentée par IA.</span>
            </h1>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg leading-relaxed">
              Vérifiez la réputation web et les métadonnées de n'importe quel numéro. 
              Utilise le grounding Google Search pour une détection de fraude en temps réel.
            </p>
          </div>
        )}

        {/* Camera Scanner View */}
        {isCameraActive && (
          <div className="max-w-2xl mx-auto mb-12 animate-in zoom-in-95 duration-300">
            <div className="bg-slate-900 rounded-3xl overflow-hidden shadow-2xl relative border-4 border-indigo-500/30">
              <video 
                ref={videoRef} 
                autoPlay 
                playsInline 
                className="w-full aspect-[4/3] object-cover scale-x-[-1]"
              />
              <div className="absolute inset-0 border-2 border-indigo-500/50 pointer-events-none m-8 rounded-lg flex items-center justify-center">
                 <div className="w-full h-[2px] bg-indigo-400/50 animate-pulse" />
              </div>
              <div className="absolute bottom-0 inset-x-0 p-6 flex justify-between items-center bg-gradient-to-t from-black/80 to-transparent">
                <button 
                  onClick={stopCamera}
                  className="p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-all"
                >
                  <X className="w-6 h-6" />
                </button>
                <button 
                  onClick={captureAndScan}
                  className="px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl shadow-lg transition-all active:scale-95"
                >
                  Scanner le numéro
                </button>
                <div className="w-12 h-12" /> {/* Spacer */}
              </div>
            </div>
            <p className="text-center text-slate-500 text-sm mt-4 font-medium italic">
              Positionnez le numéro au centre du cadre pour une extraction optimale via IA.
            </p>
          </div>
        )}

        {/* Input Section */}
        <div className={`transition-all duration-500 ease-in-out ${report ? 'mb-12' : 'max-w-3xl mx-auto'}`}>
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50">
            <form onSubmit={handleAnalyze} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
                <div className="space-y-2">
                  <div className="flex justify-between items-end">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest px-1">Numéro de Téléphone</label>
                    <button 
                      type="button" 
                      onClick={startCamera}
                      className="text-indigo-600 hover:text-indigo-700 font-bold text-xs flex items-center gap-1 transition-colors"
                    >
                      <Camera className="w-3.5 h-3.5" /> Scanner par Caméra
                    </button>
                  </div>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-500 transition-colors">
                      <Phone className="w-5 h-5" />
                    </div>
                    <input 
                      type="text"
                      className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-lg rounded-2xl focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 block p-4 pl-12 transition-all outline-none placeholder:text-slate-300"
                      placeholder="+33 6 12 34 56 78"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                    />
                  </div>
                </div>
                <div>
                  <button 
                    type="submit"
                    disabled={loading}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-black text-lg py-4 px-6 rounded-2xl shadow-lg shadow-indigo-200 transition-all active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-3"
                  >
                    {loading ? (
                      <div className="w-6 h-6 border-4 border-white/20 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <Search className="w-5 h-5" /> Auditer le Numéro
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <div className="relative flex items-center justify-center">
                    <input 
                      type="checkbox" 
                      className="peer h-6 w-6 cursor-pointer appearance-none rounded-lg border border-slate-300 bg-white checked:bg-indigo-600 checked:border-indigo-600 transition-all"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                    />
                    <CheckCircle className="absolute w-4 h-4 text-white opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none" />
                  </div>
                  <span className="text-xs font-semibold text-slate-600 group-hover:text-slate-900 transition-colors">
                    J'atteste avoir un intérêt légitime ou un consentement (KYC).
                  </span>
                </label>
                <div className="flex gap-2">
                  <span className="text-[10px] bg-indigo-100 text-indigo-700 px-2 py-1 rounded font-bold uppercase">
                    Google Grounding ON
                  </span>
                </div>
              </div>

              {error && (
                <div className="bg-rose-50 border border-rose-100 text-rose-600 p-4 rounded-xl flex items-center gap-3 animate-in fade-in zoom-in-95">
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  <p className="text-sm font-bold">{error}</p>
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Hidden Canvas for Camera Capture */}
        <canvas ref={canvasRef} className="hidden" />

        {/* Legal Warning Notice */}
        {!report && !isCameraActive && (
          <div className="max-w-3xl mx-auto mt-12">
            <div className="bg-amber-50 border-l-4 border-amber-400 p-6 rounded-r-2xl">
              <h4 className="text-amber-800 font-black text-xs uppercase tracking-widest mb-2">Avertissement Légal</h4>
              <p className="text-sm text-amber-700 leading-relaxed font-medium">
                {LEGAL_WARNING}
              </p>
            </div>
          </div>
        )}

        {/* Results Area */}
        {report && (
          <div className="mt-12">
             <ReportView report={report} aiSources={aiSources} />
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default App;
