export type User = {
  email: string;
  role: string;
};

export type AuthResponse = {
  token: string;
  email: string;
  role: string;
};

export type Patient = {
  _id: string;
  name: string;
  age: number;
  gestationalAge: string;
  notes: string;
  createdBy: string;
  createdAt: number;
};

export type Reading = {
  _id: string;
  patientId: string;
  doppler: number;
  piezo: number;
  timestamp: number;
};

export type AIReport = {
  _id: string;
  patientId: string;
  summary: string;
  riskIndicators: string[];
  recommendations: string[];
  createdAt: number;
};
