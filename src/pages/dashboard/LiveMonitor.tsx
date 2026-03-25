import { useState, useMemo } from 'react';
import { useQuery } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import GlassCard from '../../components/GlassCard';
import ConnectionStatus from '../../components/ConnectionStatus';
import ESP32Panel from '../../components/ESP32Panel';

export default function LiveMonitor() {
  const patients = useQuery(api.patients.list, {}) ?? [];
  const [selectedId, setSelectedId] = useState<string>('');

  const patientId = selectedId || patients[0]?._id || '';

  const rawReadings = useQuery(
    api.readings.listByPatient,
    patientId ? { patientId, limit: 200 } : 'skip',
  ) ?? [];

  const readings = useMemo(() => [...rawReadings].reverse(), [rawReadings]);

  const chartData = useMemo(
    () =>
      readings.map((r) => ({
        time: new Date(r.timestamp).toLocaleTimeString(),
        doppler: Number(r.doppler.toFixed(1)),
        piezo: Number(r.piezo.toFixed(2)),
      })),
    [readings],
  );

  const latestDoppler = readings.at(-1)?.doppler ?? 0;
  const latestPiezo = readings.at(-1)?.piezo ?? 0;

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6">
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="brand-title text-2xl text-ash-900"
        >
          Live Monitor
        </motion.h1>
        <div className="flex items-center gap-3">
          <Link
            to="/dashboard/ai-reports"
            className="btn-vanilla rounded-xl px-4 py-2 text-sm font-semibold no-underline flex items-center gap-2"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
            </svg>
            AI Analyse
          </Link>
          <ConnectionStatus />
        </div>
      </div>

      {/* ESP32 Device Connection */}
      <div className="mb-6">
        <ESP32Panel />
      </div>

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

      {/* Live values */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-6">
        <GlassCard className="p-4 sm:p-5 text-center stat-rose">
          <p className="text-xs uppercase tracking-wider text-ash-400 mb-1">Doppler (BPM)</p>
          <p className="font-display text-3xl sm:text-4xl font-bold text-ash-800">{latestDoppler.toFixed(1)}</p>
          <div className="flex items-center justify-center gap-1.5 mt-2">
            <span className="dot-pulse bg-rose-400" />
            <span className="text-xs text-ash-400">Live</span>
          </div>
        </GlassCard>
        <GlassCard className="p-4 sm:p-5 text-center stat-violet">
          <p className="text-xs uppercase tracking-wider text-ash-400 mb-1">Piezo</p>
          <p className="font-display text-3xl sm:text-4xl font-bold text-ash-800">{latestPiezo.toFixed(2)}</p>
          <div className="flex items-center justify-center gap-1.5 mt-2">
            <span className="dot-pulse bg-violet-400" />
            <span className="text-xs text-ash-400">Live</span>
          </div>
        </GlassCard>
      </div>

      {/* Doppler chart */}
      <GlassCard className="p-4 sm:p-6 mb-4 sm:mb-6">
        <h2 className="font-display text-base font-semibold text-ash-800 mb-4">Doppler Waveform</h2>
        {chartData.length === 0 ? (
          <p className="text-sm text-ash-400 py-10 text-center">No readings for this patient.</p>
        ) : (
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" />
              <XAxis dataKey="time" tick={{ fontSize: 10, fill: 'var(--chart-tick)' }} interval="preserveStartEnd" />
              <YAxis tick={{ fontSize: 10, fill: 'var(--chart-tick)' }} />
              <Tooltip
                contentStyle={{
                  background: 'var(--tooltip-bg)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid var(--tooltip-border)',
                  borderRadius: 12,
                  fontSize: 12,
                }}
              />
              <Line type="monotone" dataKey="doppler" stroke="#F43F5E" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        )}
      </GlassCard>

      {/* Piezo chart */}
      <GlassCard className="p-4 sm:p-6">
        <h2 className="font-display text-base font-semibold text-ash-800 mb-4">Piezo Waveform</h2>
        {chartData.length === 0 ? (
          <p className="text-sm text-ash-400 py-10 text-center">No readings for this patient.</p>
        ) : (
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" />
              <XAxis dataKey="time" tick={{ fontSize: 10, fill: 'var(--chart-tick)' }} interval="preserveStartEnd" />
              <YAxis tick={{ fontSize: 10, fill: 'var(--chart-tick)' }} />
              <Tooltip
                contentStyle={{
                  background: 'var(--tooltip-bg)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid var(--tooltip-border)',
                  borderRadius: 12,
                  fontSize: 12,
                }}
              />
              <Line type="monotone" dataKey="piezo" stroke="#8B5CF6" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        )}
      </GlassCard>
    </div>
  );
}
