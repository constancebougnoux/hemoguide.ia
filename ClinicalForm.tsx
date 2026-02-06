
import React from 'react';
import { ClinicalData } from './types';

interface ClinicalFormProps {
  data: ClinicalData;
  onChange: (data: ClinicalData) => void;
}

const ClinicalForm: React.FC<ClinicalFormProps> = ({ data, onChange }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    let finalValue: any = value;
    
    if (type === 'number') finalValue = value === '' ? undefined : parseFloat(value);
    if (type === 'checkbox') finalValue = (e.target as HTMLInputElement).checked;
    
    onChange({ ...data, [name]: finalValue });
  };

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
      <div className="flex justify-between items-center border-b border-slate-100 pb-4">
        <h2 className="text-xs font-black text-slate-400 uppercase tracking-widest">01 - Contexte Clinique</h2>
        <div className="flex items-center space-x-2 bg-slate-50 px-3 py-1 rounded-full border border-slate-200">
          <span className="text-[10px] font-bold text-slate-500 uppercase">Urgence ?</span>
          <input 
            type="checkbox" 
            name="isEmergency" 
            checked={data.isEmergency} 
            onChange={handleChange}
            className="w-4 h-4 rounded border-slate-300 text-red-600 focus:ring-red-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {/* Ligne 1 */}
        <div>
          <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Sexe</label>
          <select 
            name="sex" 
            value={data.sex} 
            onChange={handleChange}
            className="w-full h-11 bg-slate-50 border rounded-xl px-3 font-bold outline-none focus:border-blue-500 text-sm"
          >
            <option value="M">Masculin</option>
            <option value="F">Féminin</option>
          </select>
        </div>

        <div>
          <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Poids (kg)</label>
          <input 
            type="number" 
            name="weight" 
            value={data.weight} 
            onChange={handleChange} 
            className="w-full h-11 bg-slate-50 border rounded-xl px-3 font-bold outline-none focus:border-blue-500 text-sm" 
          />
        </div>

        <div>
          <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">INR pré-opératoire</label>
          <input 
            type="number" 
            step="0.1"
            name="preOpINR" 
            value={data.preOpINR || ''} 
            onChange={handleChange} 
            placeholder="Ex: 1.0"
            className="w-full h-11 bg-slate-50 border rounded-xl px-3 font-bold outline-none focus:border-blue-500 text-sm" 
          />
        </div>

        {/* Ligne 2 */}
        <div>
          <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Plaquettes pré-op (G/L)</label>
          <input 
            type="number" 
            name="preOpPlatelets" 
            value={data.preOpPlatelets || ''} 
            onChange={handleChange} 
            placeholder="Ex: 210"
            className="w-full h-11 bg-slate-50 border rounded-xl px-3 font-bold outline-none focus:border-blue-500 text-sm" 
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Délai depuis administration protamine (min)</label>
          <input 
            type="number" 
            name="timeSinceProtamine" 
            value={data.timeSinceProtamine || ''} 
            onChange={handleChange} 
            placeholder="Ex: 15"
            className="w-full h-11 bg-slate-50 border rounded-xl px-3 font-bold outline-none focus:border-blue-500 text-sm" 
          />
        </div>
      </div>
    </div>
  );
};

export default ClinicalForm;
