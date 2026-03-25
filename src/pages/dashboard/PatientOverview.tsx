import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useQuery } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import { useAuth } from '../../hooks/useAuth';
import GlassCard from '../../components/GlassCard';
import ConnectionStatus from '../../components/ConnectionStatus';

const fade = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.45 },
  }),
};

export default function PatientOverview() {
  const { user } = useAuth();
  const patients = useQuery(api.patients.list, {}) ?? [];
  const myPatient = patients.find((p) => p.createdBy === user?.email);

  const rawReadings = useQuery(
    api.readings.listByPatient,
    myPatient?._id ? { patientId: myPatient._id, limit: 50 } : 'skip',
  ) ?? [];

  const latestDoppler = rawReadings[0]?.doppler ?? 0;
  const latestPiezo = rawReadings[0]?.piezo ?? 0;

  const stats = [
    { label: 'Heart Rate', value: latestDoppler ? `${latestDoppler.toFixed(0)} BPM` : '—', accent: 'stat-rose' },
    { label: 'Uterine Activity', value: latestPiezo ? latestPiezo.toFixed(2) : '—', accent: 'stat-violet' },
    { label: 'Gestational Age', value: myPatient?.gestationalAge ?? '—', accent: 'stat-amber' },
    { label: 'Readings', value: rawReadings.length, accent: 'stat-emerald' },
  ];

  return (
    <div>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-8">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="brand-title text-2xl text-ash-900 mb-1"
          >
            My Dashboard
          </motion.h1>
          <p className="text-sm text-ash-500">Welcome, {user?.email}</p>
        </div>
        <ConnectionStatus />
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8">
        {stats.map((s, i) => (
          <motion.div key={s.label} custom={i} variants={fade} initial="hidden" animate="visible">
            <GlassCard className={`p-4 sm:p-5 ${s.accent} transition-all`}>
              <p className="text-xs uppercase tracking-wider text-ash-400 mb-1">{s.label}</p>
              <p className="font-display text-xl sm:text-2xl font-bold text-ash-800">{s.value}</p>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      {/* Quick actions */}
      <div className="grid sm:grid-cols-2 gap-4 mb-8">
        <Link to="/dashboard/my-monitor" className="no-underline block">
          <GlassCard className="p-5 stat-rose hover:shadow-lg transition-all cursor-pointer">
            <div className="flex items-center gap-3">
              <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-rose-400 to-pink-500 text-white shadow-sm">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                </svg>
              </span>
              <div>
                <p className="font-display text-sm font-semibold text-ash-800">Live Monitoring</p>
                <p className="text-xs text-ash-500">View real-time signals</p>
              </div>
            </div>
          </GlassCard>
        </Link>
        <Link to="/dashboard/my-reports" className="no-underline block">
          <GlassCard className="p-5 stat-emerald hover:shadow-lg transition-all cursor-pointer">
            <div className="flex items-center gap-3">
              <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 text-white shadow-sm">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                </svg>
              </span>
              <div>
                <p className="font-display text-sm font-semibold text-ash-800">AI Reports</p>
                <p className="text-xs text-ash-500">View health analysis</p>
              </div>
            </div>
          </GlassCard>
        </Link>
      </div>

      {/* Patient info card */}
      {myPatient ? (
        <GlassCard className="p-6 live-border rounded-2xl">
          <h2 className="font-display text-lg font-semibold text-ash-800 mb-3">My Profile</h2>
          <div className="grid sm:grid-cols-2 gap-3 text-sm">
            <div>
              <span className="text-ash-400">Name:</span>{' '}
              <span className="text-ash-700 font-medium">{myPatient.name}</span>
            </div>
            <div>
              <span className="text-ash-400">Age:</span>{' '}
              <span className="text-ash-700 font-medium">{myPatient.age}</span>
            </div>
            <div>
              <span className="text-ash-400">Gestational Age:</span>{' '}
              <span className="text-ash-700 font-medium">{myPatient.gestationalAge}</span>
            </div>
            <div>
              <span className="text-ash-400">Notes:</span>{' '}
              <span className="text-ash-700 font-medium">{myPatient.notes || 'None'}</span>
            </div>
          </div>
        </GlassCard>
      ) : (
        <GlassCard className="p-10 text-center">
          <p className="text-sm text-ash-400">No patient profile linked. Contact your doctor.</p>
        </GlassCard>
      )}
    </div>
  );
}
