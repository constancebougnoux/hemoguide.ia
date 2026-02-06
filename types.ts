
export interface ClinicalData {
  age: number;
  sex: 'M' | 'F';
  weight: number;
  surgeryType: 'Cardiaque';
  isEmergency: boolean;
  preOpPlatelets?: number;
  timeSinceProtamine?: number;
  preOpINR?: number;
}

export interface TEGParameters {
  rTime_CT?: string;
  kTime_CFT?: string;
  alphaAngle?: string;
  ma_MCF?: string;
  ly30_ML?: string;
}

export interface ProductRecommendation {
  product: string;
  recommended: boolean;
  dose?: string;
  rationale: string;
}

export interface AnalysisResult {
  extractedParams: TEGParameters;
  recommendations: ProductRecommendation[];
  globalSummary: string;
}
