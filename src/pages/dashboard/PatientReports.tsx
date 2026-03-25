import { useQuery } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import { motion, AnimatePresence } from 'framer-motion';
import GlassCard from '../../components/GlassCard';
import { useAuth } from '../../hooks/useAuth';

function verdictBadge(summary: string) {
  const lower = summary.toLowerCase();
  if (lower.includes('critical')) return 'badge-critical';
  if (lower.includes('concerning')) return 'badge-concerning';
  if (lower.includes('caution') || lower.includes('borderline')) return 'badge-caution';
  return 'badge-healthy';
}

function extractVerdict(summary: string) {
  const lines = summary.split('\n').filter(Boolean);
  const verdictLine = lines.find((l) => l.toLowerCase().includes('verdict'));
  if (verdictLine) {
    const match = verdictLine.match(/verdict[:\s-]*(.*)/i);
    return match?.[1]?.trim() || verdictLine.trim();
  }
  return lines[0]?.trim() || 'Report';
}

export default function PatientReports() {
  const { user } = useAuth();
  const patients = useQuery(api.patients.list, {}) ?? [];
  const myPatient = patients.find((p) => p.createdBy === user?.email);

  const reports = useQuery(
    api.aiReports.listByPatient,
    myPatient?._id ? { patientId: myPatient._id } : 'skip',
  ) ?? [];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="brand-title text-2xl text-ash-900"
        >
          My Reports
        </motion.h1>
      </div>

      {reports.length === 0 ? (
        <GlassCard className="p-10 text-center">
          <div className="space-y-2">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="mx-auto text-ash-300">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
            <p className="text-sm text-ash-400">No reports yet. Your doctor will generate them using AI analysis.</p>
          </div>
        </GlassCard>
      ) : (
        <div className="flex flex-col gap-4">
          <AnimatePresence>
            {reports.map((r) => {
              const verdict = extractVerdict(r.summary);
              const badge = verdictBadge(r.summary);
              return (
                <motion.div
                  key={r._id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  <GlassCard className="p-5 sm:p-6">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${badge}`}>
                        {verdict}
                      </span>
                      <span className="text-xs text-ash-400">
                        {new Date(r.createdAt).toLocaleString()}
                      </span>
                    </div>

                    {/* Report lines */}
                    <div className="space-y-2 mb-4 p-4 rounded-xl" style={{ background: 'var(--bg-card-inner)', border: '1px solid var(--border-glass)' }}>
                      {r.summary.split('\n').filter(Boolean).map((line, i) => (
                        <p key={i} className={`text-sm leading-relaxed ${i === 0 ? 'font-semibold text-ash-800' : 'text-ash-600'}`}>
                          {line}
                        </p>
                      ))}
                    </div>

                    {/* Risk indicators */}
                    {r.riskIndicators.length > 0 && (
                      <div className="mb-3">
                        <p className="text-xs font-semibold text-ash-500 uppercase tracking-wider mb-2">
                          Indicators
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {r.riskIndicators.map((ri, i) => (
                            <span
                              key={i}
                              className="inline-block glass rounded-full px-3 py-1 text-xs text-ash-700"
                            >
                              {ri}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Recommendations */}
                    {r.recommendations.length > 0 && (
                      <div>
                        <p className="text-xs font-semibold text-ash-500 uppercase tracking-wider mb-2">
                          Recommendations
                        </p>
                        <ul className="list-disc list-inside text-sm text-ash-600 space-y-1">
                          {r.recommendations.map((rec, i) => (
                            <li key={i}>{rec}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </GlassCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
