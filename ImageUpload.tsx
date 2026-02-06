
import React, { useState } from 'react';

interface ImageUploadProps {
  image: string | null;
  onImageSelect: (base64: string) => void;
}

const ImageUpload: React.FC<ImageUploadProps> = ({ image, onImageSelect }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => onImageSelect(reader.result as string);
    reader.readAsDataURL(file);
  };

  return (
    <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-xl">
      <h2 className="text-sm font-black mb-6 text-slate-400 uppercase tracking-widest flex items-center">
        <span className="w-8 h-8 bg-slate-900 text-white rounded-lg flex items-center justify-center mr-3 text-xs shadow-lg">02</span>
        Capture des Données TEG / VET
      </h2>
      
      <label 
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => { e.preventDefault(); setIsDragging(false); if (e.dataTransfer.files[0]) processFile(e.dataTransfer.files[0]); }}
        className={`relative border-3 border-dashed rounded-3xl p-10 flex flex-col items-center justify-center cursor-pointer transition-all duration-300 min-h-[280px] group ${
          isDragging ? 'border-blue-500 bg-blue-50 scale-[0.99]' : 'border-slate-200 hover:border-blue-400 hover:bg-slate-50'
        }`}
      >
        <input type="file" onChange={handleFile} accept="image/*" className="hidden" />
        {image ? (
          <div className="relative w-full flex flex-col items-center">
            <img src={image} className="max-h-64 rounded-2xl shadow-2xl border-4 border-white ring-1 ring-slate-200 transition-transform duration-500 group-hover:scale-[1.02]" alt="TEG preview" />
            <p className="mt-4 text-xs font-bold text-slate-400 uppercase flex items-center tracking-tighter">Image chargée avec succès</p>
          </div>
        ) : (
          <div className="text-center">
            <p className="text-xl font-black text-slate-900 tracking-tight">Importer le Résultat</p>
            <p className="text-sm text-slate-500 mt-2 font-medium">Glissez l'image ou touchez pour prendre une photo</p>
          </div>
        )}
      </label>
    </div>
  );
};

export default ImageUpload;
