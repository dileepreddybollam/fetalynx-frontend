import { useState } from 'react';
import { useQuery, useMutation } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import type { Id } from '../../../convex/_generated/dataModel';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import GlassCard from '../../components/GlassCard';
import { useAuth } from '../../hooks/useAuth';

export default function Patients() {
  const { user } = useAuth();
  const patients = useQuery(api.patients.list, {}) ?? [];
  const createPatient = useMutation(api.patients.create);
  const removePatient = useMutation(api.patients.remove);

  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', age: '', gestationalAge: '', notes: '' });
  const [saving, setSaving] = useState(false);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await createPatient({
        name: form.name,
        age: Number(form.age),
        gestationalAge: form.gestationalAge,
        notes: form.notes,
        createdBy: user?.email ?? 'unknown',
      });
      setForm({ name: '', age: '', gestationalAge: '', notes: '' });
      setShowForm(false);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: Id<"patients">) => {
    await removePatient({ id });
  };

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="brand-title text-2xl text-ash-900"
        >
          Patients
        </motion.h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="btn-primary rounded-xl px-4 py-2 text-sm font-semibold cursor-pointer"
        >
          {showForm ? 'Cancel' : '+ Add Patient'}
        </button>
      </div>

      {/* Create form */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden mb-6"
          >
            <GlassCard className="p-6">
              <h2 className="font-display text-base font-semibold text-ash-800 mb-4">New Patient</h2>
              <form onSubmit={handleCreate} className="grid sm:grid-cols-2 gap-4">
                <input
                  placeholder="Full name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  className="input-glass rounded-xl px-4 py-2.5 text-sm"
                />
                <input
                  type="number"
                  placeholder="Age"
                  value={form.age}
                  onChange={(e) => setForm({ ...form, age: e.target.value })}
                  required
                  min={1}
                  max={100}
                  className="input-glass rounded-xl px-4 py-2.5 text-sm"
                />
                <input
                  placeholder="Gestational age (e.g. 32 weeks)"
                  value={form.gestationalAge}
                  onChange={(e) => setForm({ ...form, gestationalAge: e.target.value })}
                  required
                  className="input-glass rounded-xl px-4 py-2.5 text-sm"
                />
                <input
                  placeholder="Notes (optional)"
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  className="input-glass rounded-xl px-4 py-2.5 text-sm"
                />
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    disabled={saving}
                    className="btn-vanilla rounded-xl px-5 py-2 text-sm font-semibold disabled:opacity-50 cursor-pointer"
                  >
                    {saving ? 'Saving…' : 'Create Patient'}
                  </button>
                </div>
              </form>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>

      {/* List */}
      {patients.length === 0 ? (
        <GlassCard className="p-10 text-center">
          <p className="text-sm text-ash-400">No patients yet. Click &ldquo;Add Patient&rdquo; above.</p>
        </GlassCard>
      ) : (
        <div className="grid gap-3">
          <AnimatePresence>
            {patients.map((p) => (
              <motion.div
                key={p._id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <GlassCard className="p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-ash-800">{p.name}</p>
                    <p className="text-xs text-ash-400">
                      Age {p.age} &middot; {p.gestationalAge}
                      {p.notes && <> &middot; {p.notes}</>}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Link
                      to="/dashboard/monitor"
                      className="btn-glass rounded-lg px-3 py-1.5 text-xs font-medium text-ash-600 no-underline flex items-center gap-1.5"
                    >
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                      </svg>
                      Monitor
                    </Link>
                    <Link
                      to="/dashboard/ai-reports"
                      className="btn-glass rounded-lg px-3 py-1.5 text-xs font-medium text-emerald-600 no-underline flex items-center gap-1.5"
                    >
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
                      </svg>
                      AI Analyse
                    </Link>
                    <button
                      onClick={() => handleDelete(p._id)}
                      className="btn-glass rounded-lg px-3 py-1.5 text-xs text-danger font-medium cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
