import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import WaveformBackground from '../components/WaveformBackground';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'doctor' | 'patient'>('doctor');
  const [isRegister, setIsRegister] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (isRegister) {
        await register(email, password, role);
      } else {
        await login(email, password);
      }
      navigate('/dashboard');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Authentication failed';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (type: 'doctor' | 'patient') => {
    if (type === 'doctor') {
      setEmail('demo@fetalynx.com');
      setPassword('demo123');
    } else {
      setEmail('patient@fetalynx.com');
      setPassword('patient123');
    }
    setIsRegister(false);
  };

  return (
    <div className="grain min-h-screen flex items-center justify-center px-4 relative">
      <WaveformBackground />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-sm"
      >
        {/* Back */}
        <Link
          to="/"
          className="inline-flex items-center gap-1 text-sm text-ash-500 hover:text-ash-700 transition-colors no-underline mb-6"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" />
          </svg>
          Back
        </Link>

        <div className="glass-strong rounded-2xl p-8">
          {/* Header */}
          <div className="flex items-center gap-2 mb-1">
            <svg width="24" height="24" viewBox="0 0 32 32" fill="none">
              <rect width="32" height="32" rx="8" fill="var(--color-ash-800)" />
              <path d="M8 17 L12 13 L14 16 L16 10 L18 16 L20 13 L24 17" stroke="var(--color-vanilla-200)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <circle cx="16" cy="22" r="2" fill="var(--color-vanilla-200)" />
            </svg>
            <span className="brand-title text-lg text-ash-800">Fetalynx</span>
          </div>
          <p className="text-sm text-ash-500 mb-6">
            {isRegister ? 'Create your account' : 'Sign in to continue'}
          </p>

          {error && (
            <div className="mb-4 rounded-lg bg-danger/10 border border-danger/20 px-3 py-2 text-sm text-danger">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              className="input-glass rounded-xl px-4 py-2.5 text-sm"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete={isRegister ? 'new-password' : 'current-password'}
              className="input-glass rounded-xl px-4 py-2.5 text-sm"
            />

            {/* Role selector for registration */}
            {isRegister && (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setRole('doctor')}
                  className={`flex-1 rounded-xl px-3 py-2 text-sm font-medium transition-all cursor-pointer border ${
                    role === 'doctor'
                      ? 'bg-ash-800 text-vanilla-50 border-ash-700'
                      : 'glass border-ash-200 text-ash-500 hover:text-ash-700'
                  }`}
                >
                  Doctor
                </button>
                <button
                  type="button"
                  onClick={() => setRole('patient')}
                  className={`flex-1 rounded-xl px-3 py-2 text-sm font-medium transition-all cursor-pointer border ${
                    role === 'patient'
                      ? 'bg-ash-800 text-vanilla-50 border-ash-700'
                      : 'glass border-ash-200 text-ash-500 hover:text-ash-700'
                  }`}
                >
                  Patient
                </button>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary rounded-xl px-4 py-2.5 text-sm font-semibold disabled:opacity-50 cursor-pointer"
            >
              {loading ? 'Please wait…' : isRegister ? 'Create Account' : 'Sign In'}
            </button>
          </form>

          <div className="mt-4 flex items-center justify-between text-xs text-ash-400">
            <button
              type="button"
              onClick={() => setIsRegister(!isRegister)}
              className="hover:text-ash-700 transition-colors underline bg-transparent border-none cursor-pointer text-xs text-ash-400"
            >
              {isRegister ? 'Already have an account?' : 'Need an account?'}
            </button>
          </div>

          {/* Demo buttons */}
          <div className="mt-3 pt-3 border-t border-ash-100 flex gap-2">
            <button
              type="button"
              onClick={() => fillDemo('doctor')}
              className="flex-1 text-xs text-ash-400 hover:text-ash-700 transition-colors bg-transparent border border-ash-100 rounded-lg px-2 py-1.5 cursor-pointer hover:bg-vanilla-100/50"
            >
              Demo Doctor &#8250;
            </button>
            <button
              type="button"
              onClick={() => fillDemo('patient')}
              className="flex-1 text-xs text-ash-400 hover:text-ash-700 transition-colors bg-transparent border border-ash-100 rounded-lg px-2 py-1.5 cursor-pointer hover:bg-vanilla-100/50"
            >
              Demo Patient &#8250;
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
