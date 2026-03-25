import { motion } from 'framer-motion';
import GlassCard from '../../components/GlassCard';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../context/ThemeContext';
import ESP32Panel from '../../components/ESP32Panel';

export default function Settings() {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <div>
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="brand-title text-2xl text-ash-900 mb-6"
      >
        Settings
      </motion.h1>

      <div className="grid gap-5 max-w-2xl">
        {/* Profile */}
        <GlassCard className="p-6">
          <h2 className="font-display text-base font-semibold text-ash-800 mb-4">Profile</h2>
          <div className="space-y-3">
            <div>
              <label className="text-xs text-ash-400 block mb-1">Email</label>
              <div className="input-glass rounded-xl px-4 py-2.5 text-sm text-ash-600">
                {user?.email ?? '—'}
              </div>
            </div>
            <div>
              <label className="text-xs text-ash-400 block mb-1">Role</label>
              <div className="input-glass rounded-xl px-4 py-2.5 text-sm text-ash-600">
                {user?.role ?? '—'}
              </div>
            </div>
          </div>
        </GlassCard>

        {/* Appearance */}
        <GlassCard className="p-6">
          <h2 className="font-display text-base font-semibold text-ash-800 mb-4">Appearance</h2>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-ash-700 font-medium">Theme</p>
              <p className="text-xs text-ash-400">Switch between light and dark mode</p>
            </div>
            <button
              onClick={toggleTheme}
              className="flex items-center gap-2 btn-glass rounded-xl px-4 py-2 text-sm font-medium cursor-pointer"
            >
              {theme === 'light' ? (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" /><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" /><line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" /><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                  </svg>
                  Light Mode
                </>
              ) : (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                  </svg>
                  Dark Mode
                </>
              )}
            </button>
          </div>
        </GlassCard>

        {/* ESP32 Device */}
        <div>
          <h2 className="font-display text-base font-semibold text-ash-800 mb-3">ESP32 Device</h2>
          <ESP32Panel />
        </div>

        {/* System */}
        <GlassCard className="p-6">
          <h2 className="font-display text-base font-semibold text-ash-800 mb-4">System</h2>
          <div className="space-y-2 text-sm text-ash-600">
            <div className="flex justify-between">
              <span>Backend</span>
              <span className="font-mono text-xs text-ash-400">Java Spring Boot · port 8100</span>
            </div>
            <div className="flex justify-between">
              <span>Real-time Data</span>
              <span className="font-mono text-xs text-ash-400">Convex Cloud</span>
            </div>
            <div className="flex justify-between">
              <span>Frontend</span>
              <span className="font-mono text-xs text-ash-400">React 19 + Vite</span>
            </div>
          </div>
        </GlassCard>

        {/* About */}
        <GlassCard className="p-6">
          <h2 className="font-display text-base font-semibold text-ash-800 mb-2">About</h2>
          <p className="text-sm text-ash-500 leading-relaxed">
            Fetalynx is a real-time fetal monitoring platform combining Doppler &amp; piezo sensors
            with AI-powered risk analysis. Designed for clinicians who demand precision.
          </p>
        </GlassCard>
      </div>
    </div>
  );
}
