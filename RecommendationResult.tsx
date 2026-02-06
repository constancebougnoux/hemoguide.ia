import React from 'react';
import { AnalysisResult } from './types';

const RecommendationResult: React.FC<{ result: AnalysisResult }> = ({ result }) => {
  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xl">
        <h3 className="font-extrabold text-slate-900 mb-6 flex items-center text-sm uppercase tracking-wider">
          <span className="w-2 h-6 bg-blue-600 rounded-full mr-3"></span>
          Paramètres Identifiés par l'IA
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {Object.entries(result.extractedParams).map(([key, val]) => (
            <div key={key} className="bg-slate-50 border border-slate-100 p-4 rounded-xl text-center">
              <div className="text-[10px] uppercase font-black text-slate-400 mb-1 tracking-tighter">{key}</div>
              <div className="text-2xl font-black text-slate-900">{val || '--'}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {result.recommendations.map((rec, i) => (
          <div 
            key={i} 
            className={`relative p-6 rounded-2xl border-2 transition-all shadow-lg ${
              rec.recommended ? 'bg-white border-red-500 ring-4 ring-red-500/10' : 'bg-slate-50 border-slate-200 opacity-70'
            }`}
          >
            <h4 className="font-black text-xl text-slate-900 mb-2">{rec.product}</h4>
            {rec.recommended && rec.dose && (
              <div className="mb-4">
                <div className="text-[10px] font-black text-red-600 uppercase mb-1">Dose Recommandée</div>
                <div className="text-3xl font-black text-red-600 tracking-tight">{rec.dose}</div>
              </div>
            )}
            <p className="text-sm text-slate-700 leading-relaxed font-medium">{rec.rationale}</p>
          </div>
        ))}
      </div>

      <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-2xl">
        <h4 className="font-black mb-4 uppercase text-xs tracking-[0.2em] text-blue-400">Synthèse de l'Hémostase</h4>
        <p className="text-xl md:text-2xl font-bold leading-relaxed tracking-tight text-white/95">
          "{result.globalSummary}"
        </p>
      </div>
    </div>
  );
};

export default RecommendationResult;