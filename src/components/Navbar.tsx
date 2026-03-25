import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import ThemeToggle from './ThemeToggle';

const links = [
  { to: '/', label: 'Home' },
  { to: '/docs', label: 'Docs' },
];

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth();
  const location = useLocation();

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-5xl"
    >
      <div className="glass-strong rounded-2xl px-6 py-3 flex items-center justify-between">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2 no-underline">
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none" className="shrink-0">
            <rect width="32" height="32" rx="8" fill="var(--color-ash-800)" />
            <path
              d="M8 17 L12 13 L14 16 L16 10 L18 16 L20 13 L24 17"
              stroke="var(--color-vanilla-200)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <circle cx="16" cy="22" r="2" fill="var(--color-vanilla-200)" />
          </svg>
          <span className="brand-title text-lg text-ash-800">Fetalynx</span>
        </Link>

        {/* Center links */}
        <div className="hidden sm:flex items-center gap-1">
          {links.map((link) => {
            const active = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`relative px-4 py-1.5 rounded-lg text-sm font-medium no-underline transition-colors ${
                  active ? 'text-ash-800' : 'text-ash-500 hover:text-ash-700'
                }`}
              >
                {active && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-lg bg-vanilla-200/40"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </Link>
            );
          })}
        </div>

        {/* Right */}
        <div className="flex items-center gap-3">
          <ThemeToggle />
          {isAuthenticated ? (
            <>
              <Link
                to="/dashboard"
                className="btn-primary px-4 py-1.5 rounded-lg text-sm font-medium no-underline"
              >
                Dashboard
              </Link>
              <button
                onClick={logout}
                className="btn-glass px-3 py-1.5 rounded-lg text-sm font-medium text-ash-600 cursor-pointer"
              >
                Sign Out
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="btn-primary px-4 py-1.5 rounded-lg text-sm font-medium no-underline"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </motion.nav>
  );
}
