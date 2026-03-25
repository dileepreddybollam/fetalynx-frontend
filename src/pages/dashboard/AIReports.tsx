import { useState } from 'react';
import { useQuery, useMutation } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import { motion, AnimatePresence } from 'framer-motion';
import GlassCard from '../../components/GlassCard';
import { geminiAnalyse } from '../../api/auth';

function verdictBadge(text: string) {
  const l = text.toLowerCase();
  if (l.includes('critical')) return 'badge-critical';
  if (l.includes('concerning')) return 'badge-concerning';
  if (l.includes('caution') || l.includes('borderline')) return 'badge-caution';
  return 'badge-healthy';
}

function extractVerdict(summary: string) {
  const lines = summary.split('\n').filter(Boolean);
  const vLine = lines.find((l) => l.toLowerCase().includes('verdict'));
  if (vLine) {
    const m = vLine.match(/verdict[:\s-]*(.*)/i);
    return m?.[1]?.trim() || vLine.trim();
  }
  return lines[0]?.trim() || 'Report';
}

export default function AIReports() {
  const patients = useQuery(api.patients.list, {}) ?? [];
  const [selectedId, setSelectedId] = useState<string>('');
  const patientId = selectedId || patients[0]?._id || '';

  const selectedPatient = patients.find((p) => p._id === patientId);

  const reports = useQuery(
    api.aiReports.listByPatient,
    patientId ? { patientId } : 'skip',
  ) ?? [];

  const createReport = useMutation(api.aiReports.create);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!patientId || !selectedPatient) return;
    setGenerating(true);
    setError('');
    try {
      const result = await geminiAnalyse(
        patientId,
        selectedPatient.gestationalAge,
        selectedPatient.notes || '',
      );

      const report: string = result.report ?? '';
      const lines = report.split('\n').filter(Boolean);

      // Parse Gemini's 5-line report into structured fields
      const verdictLine = lines[0] || 'Analysis complete';
      const riskIndicators = lines.slice(1, 4).filter(Boolean);
      const recommendations = lines.slice(4).filter(Boolean);

      await createReport({
        patientId,
        summary: report,
        riskIndicators: riskIndicators.length > 0 ? riskIndicators : ['See full report'],
        recommendations: recommendations.length > 0 ? recommendations : ['Follow up with specialist'],
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to generate report';
      setError(msg);
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6">
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="brand-title text-2xl text-ash-900"
        >
          AI Reports
        </motion.h1>
        <button
          onClick={handleGenerate}
          disabled={generating || !patientId}
          className="btn-vanilla rounded-xl px-4 py-2 text-sm font-semibold disabled:opacity-50 cursor-pointer flex items-center gap-2"
        >
          {generating ? (
            <>
              <span className="dot-pulse bg-ash-500" />
              Analysing with Gemini…
            </>
          ) : (
            <>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
              </svg>
              Generate AI Report
            </>
          )}
        </button>
      </div>

      {error && (
        <GlassCard className="p-4 mb-4 badge-critical">
          <p className="text-sm">{error}</p>
        </GlassCard>
      )}

      {/* Patient selector */}
      <GlassCard className="p-4 mb-6">
        <label className="text-xs uppercase tracking-wider text-ash-400 block mb-2">Patient</label>
        <select
          value={patientId}
          onChange={(e) => setSelectedId(e.target.value)}
          className="input-glass rounded-xl px-4 py-2 text-sm w-full max-w-xs"
        >
          {patients.length === 0 && <option value="">No patients</option>}
          {patients.map((p) => (
            <option key={p._id} value={p._id}>
              {p.name} — {p.gestationalAge}
            </option>
          ))}
        </select>
      </GlassCard>

      {/* Reports */}
      {reports.length === 0 ? (
        <GlassCard className="p-10 text-center">
          <div className="space-y-2">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="mx-auto text-ash-300">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
            <p className="text-sm text-ash-400">
              No reports yet. Select a patient and click &ldquo;Generate AI Report&rdquo; to run Gemini analysis.
            </p>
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
                    {/* Verdict + timestamp */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-4">
                      <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-bold ${badge}`}>
                        {verdict}
                      </span>
                      <span className="text-xs text-ash-400">
                        {new Date(r.createdAt).toLocaleString()}
                      </span>
                    </div>

                    {/* 5-line report body */}
                    <div className="space-y-2 mb-4 p-4 rounded-xl" style={{ background: 'var(--bg-card-inner)', border: '1px solid var(--border-glass)' }}>
                      {r.summary.split('\n').filter(Boolean).map((line, i) => (
                        <p key={i} className={`text-sm leading-relaxed ${
                          i === 0 ? 'font-bold text-ash-800' : 'text-ash-600'
                        }`}>
                          {line}
                        </p>
                      ))}
                    </div>

                    {/* Risk indicators */}
                    <div className="mb-3">
                      <p className="text-xs font-semibold text-ash-500 uppercase tracking-wider mb-2">
                        Risk Indicators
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

                    {/* Recommendations */}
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
