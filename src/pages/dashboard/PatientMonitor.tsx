import { useMemo } from 'react';
import { useQuery } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import GlassCard from '../../components/GlassCard';
import ConnectionStatus from '../../components/ConnectionStatus';
import ESP32Panel from '../../components/ESP32Panel';
import { useAuth } from '../../hooks/useAuth';

export default function PatientMonitor() {
  const { user } = useAuth();
  const patients = useQuery(api.patients.list, {}) ?? [];
  const myPatient = patients.find((p) => p.createdBy === user?.email);

  const rawReadings = useQuery(
    api.readings.listByPatient,
    myPatient?._id ? { patientId: myPatient._id, limit: 200 } : 'skip',
  ) ?? [];

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const readings = useMemo(() => [...rawReadings], [JSON.stringify(rawReadings)]);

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
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6">
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="brand-title text-2xl text-ash-900"
        >
          My Monitoring
        </motion.h1>
        <ConnectionStatus />
      </div>

      {/* ESP32 Device Connection */}
      <div className="mb-6">
        <ESP32Panel />
      </div>

      {/* Live values */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-6">
        <GlassCard className="p-4 sm:p-5 text-center stat-rose">
          <p className="text-xs uppercase tracking-wider text-ash-400 mb-1">Heart Rate (BPM)</p>
          <p className="font-display text-3xl sm:text-4xl font-bold text-ash-800">{latestDoppler.toFixed(1)}</p>
          <div className="flex items-center justify-center gap-1.5 mt-2">
            <span className="dot-pulse bg-rose-400" />
            <span className="text-xs text-ash-400">Live</span>
          </div>
        </GlassCard>
        <GlassCard className="p-4 sm:p-5 text-center stat-violet">
          <p className="text-xs uppercase tracking-wider text-ash-400 mb-1">Uterine Activity</p>
          <p className="font-display text-3xl sm:text-4xl font-bold text-ash-800">{latestPiezo.toFixed(2)}</p>
          <div className="flex items-center justify-center gap-1.5 mt-2">
            <span className="dot-pulse bg-violet-400" />
            <span className="text-xs text-ash-400">Live</span>
          </div>
        </GlassCard>
      </div>

      {/* Doppler chart */}
      <GlassCard className="p-4 sm:p-6 mb-4 sm:mb-6">
        <h2 className="font-display text-base font-semibold text-ash-800 mb-4">Heart Rate Waveform</h2>
        {chartData.length === 0 ? (
          <p className="text-sm text-ash-400 py-10 text-center">No readings yet. Connect your device to start.</p>
        ) : (
          <ResponsiveContainer width="100%" height={220}>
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
        <h2 className="font-display text-base font-semibold text-ash-800 mb-4">Contraction Waveform</h2>
        {chartData.length === 0 ? (
          <p className="text-sm text-ash-400 py-10 text-center">No readings yet.</p>
        ) : (
          <ResponsiveContainer width="100%" height={180}>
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
