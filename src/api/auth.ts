import api from './axios';
import type { AuthResponse } from '../types';

export async function login(email: string, password: string): Promise<AuthResponse> {
  const res = await api.post<AuthResponse>('/auth/login', { email, password });
  return res.data;
}

export async function register(email: string, password: string, role = 'doctor'): Promise<AuthResponse> {
  const res = await api.post<AuthResponse>('/auth/register', { email, password, role });
  return res.data;
}

export async function geminiAnalyse(patientId: string, gestationalAge: string, notes: string): Promise<{ report: string; patientId: string; readingsAnalysed?: number }> {
  const res = await api.post('/gemini/analyse', { patientId, gestationalAge, notes });
  return res.data;
}
