
import React, { useState } from 'react';
import ClinicalForm from './ClinicalForm';
import ImageUpload from './ImageUpload';
import RecommendationResult from './RecommendationResult';
import { ClinicalData, AnalysisResult } from './types';
import { APP_TITLE, APP_SUBTITLE, InfoIcon } from './constants';
import { analyzeTEG } from './geminiService';

const App: React.FC = () => {
  const [clinicalData, setClinicalData] = useState<ClinicalData>({
    age: 65,
    sex: 'M',
    weight: 80,
    surgeryType: 'Cardiaque',
    isEmergency: false,
    preOpPlatelets: 200,
    timeSinceProtamine: 15,
    preOpINR: 1.0
  });
  const [image, setImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!image) {
      setError("Veuillez importer un résultat (Photo ou Capture).");
      return;
    }
    setError(null);
    setIsAnalyzing(true);
    try {
      const analysisResult = await analyzeTEG(image, clinicalData);
      setResult(analysisResult);
    } catch (err: any) {
      console.error(err);
      setError("Erreur d'analyse. Vérifiez la clarté de l'image.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fcfcfd] font-sans text-slate-900 pb-20">
      {/* Banner Prototype */}
      <div className="bg-amber-500 text-white text-[10px] font-black uppercase tracking-[0.2em] text-center py-1.5 px-4">
        Prototype IA - Aide à la décision clinique - Validation médicale requise
      </div>

      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-slate-900 p-2 rounded-xl">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
            </div>
            <div>
              <h1 className="text-lg font-black tracking-tight">{APP_TITLE}</h1>
              <p className="text-[9px] font-bold text-blue-600 uppercase tracking-tighter">Compatible TEG / ROTEM / QUANTRA</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8">
        {!result ? (
          <div className="space-y-6">
            <ClinicalForm data={clinicalData} onChange={setClinicalData} />
            <ImageUpload image={image} onImageSelect={setImage} />
            
            {error && (
              <div className="p-4 bg-red-50 text-red-700 rounded-xl border border-red-100 text-xs font-bold text-center">
                {error}
              </div>
            )}

            <button
              onClick={handleAnalyze}
              disabled={isAnalyzing || !image}
              className={`w-full py-5 rounded-2xl font-black text-white shadow-xl transition-all active:scale-95 ${isAnalyzing || !image ? 'bg-slate-200' : 'bg-blue-600 hover:bg-blue-700'}`}
            >
              {isAnalyzing ? "ANALYSE EXPERTE EN COURS..." : "LANCER L'ANALYSE CLINIQUE"}
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
                <button onClick={() => setResult(null)} className="text-xs font-black text-slate-400 hover:text-slate-900 transition-colors uppercase tracking-widest flex items-center">
                  <span className="mr-2">←</span> Nouveau Patient
                </button>
                <span className="text-[10px] font-bold bg-green-100 text-green-700 px-3 py-1 rounded-full uppercase">Analyse Terminée</span>
            </div>
            <RecommendationResult result={result} />
          </div>
        )}
      </main>

      <footer className="max-w-3xl mx-auto px-4 mt-8 text-center space-y-2">
        <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wide">
          HémoGuide AI v1.5 - Prototype de recherche hospitalière
        </p>
        <p className="text-[9px] text-slate-300 leading-relaxed max-w-lg mx-auto italic">
          Attention : Ce système est un prototype basé sur l'IA. Les résultats doivent être vérifiés par un médecin spécialiste. 
          L'application ne remplace pas le jugement clinique ni les protocoles institutionnels en vigueur.
        </p>
      </footer>
    </div>
  );
};

export default App;
