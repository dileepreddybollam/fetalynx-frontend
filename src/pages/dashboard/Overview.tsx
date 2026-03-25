import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useQuery } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import { useAuth } from '../../hooks/useAuth';
import GlassCard from '../../components/GlassCard';
import ConnectionStatus from '../../components/ConnectionStatus';
import PatientOverview from './PatientOverview';

const fade = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.45 },
  }),
};

export default function Overview() {
  const { user } = useAuth();

  if (user?.role === 'patient') return <PatientOverview />;

  const patients = useQuery(api.patients.list, {}) ?? [];

  const stats = [
    { label: 'Patients', value: patients.length, to: '/dashboard/patients', accent: 'stat-violet' },
    { label: 'Live Monitor', value: 'View', to: '/dashboard/monitor', accent: 'stat-rose' },
    { label: 'AI Reports', value: 'Analyse', to: '/dashboard/ai-reports', accent: 'stat-emerald' },
  ];

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-8">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="brand-title text-2xl text-ash-900 mb-1"
          >
            Welcome back
          </motion.h1>
          <p className="text-sm text-ash-500">{user?.email}</p>
        </div>
        <ConnectionStatus />
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-8">
        {stats.map((s, i) => (
          <motion.div key={s.label} custom={i} variants={fade} initial="hidden" animate="visible">
            <Link to={s.to} className="no-underline block">
              <GlassCard className={`p-5 ${s.accent} hover:shadow-lg transition-all cursor-pointer`}>
                <p className="text-xs uppercase tracking-wider text-ash-400 mb-1">{s.label}</p>
                <p className="font-display text-2xl font-bold text-ash-800">{s.value}</p>
              </GlassCard>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Recent patients list */}
      <GlassCard className="p-5 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-lg font-semibold text-ash-800">Recent Patients</h2>
          <Link
            to="/dashboard/patients"
            className="text-xs text-ash-400 hover:text-ash-700 transition-colors no-underline"
          >
            View all &#8250;
          </Link>
        </div>

        {patients.length === 0 ? (
          <p className="text-sm text-ash-400 py-6 text-center">No patients yet. Add one from the Patients page.</p>
        ) : (
          <div className="divide-y divide-ash-100">
            {patients.slice(0, 5).map((p) => (
              <div key={p._id} className="flex items-center justify-between py-3">
                <div>
                  <p className="text-sm font-medium text-ash-800">{p.name}</p>
                  <p className="text-xs text-ash-400">
                    Age {p.age} &middot; {p.gestationalAge}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Link
                    to="/dashboard/ai-reports"
                    className="btn-glass rounded-lg px-3 py-1 text-xs font-medium text-emerald-600 no-underline"
                  >
                    AI Analyse
                  </Link>
                  <Link
                    to="/dashboard/monitor"
                    className="btn-glass rounded-lg px-3 py-1 text-xs font-medium text-ash-600 no-underline"
                  >
                    Monitor
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </GlassCard>
    </div>
  );
}
