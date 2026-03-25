import { useState } from 'react';
import GlassCard from './GlassCard';

type ConnectionState = 'disconnected' | 'connecting' | 'connected';

export default function ESP32Panel() {
  const [deviceUrl, setDeviceUrl] = useState('');
  const [status, setStatus] = useState<ConnectionState>('disconnected');

  const handleConnect = () => {
    if (!deviceUrl.trim()) return;
    setStatus('connecting');
    // Future: actual WebSocket/MQTT connection to ESP32
    // For now, simulate a brief connection attempt
    setTimeout(() => {
      setStatus('disconnected');
    }, 3000);
  };

  const handleDisconnect = () => {
    setStatus('disconnected');
  };

  const statusConfig = {
    disconnected: { label: 'Disconnected', dot: 'esp-disconnected', textColor: 'text-red-500' },
    connecting: { label: 'Connecting...', dot: 'esp-connecting', textColor: 'text-amber-500' },
    connected: { label: 'Connected', dot: 'esp-connected', textColor: 'text-emerald-500' },
  };

  const cfg = statusConfig[status];

  return (
    <GlassCard className="p-5 live-border rounded-2xl">
      <div className="flex items-center gap-3 mb-4">
        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-sm">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="6" width="20" height="12" rx="2" />
            <path d="M6 12h.01M10 12h.01" />
            <path d="M14 12h4" />
          </svg>
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-ash-800">ESP32 Device Connection</p>
          <div className="flex items-center gap-2 mt-0.5">
            <span className={`esp-status-dot ${cfg.dot}`} />
            <span className={`text-xs font-medium ${cfg.textColor}`}>{cfg.label}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          placeholder="Device IP or URL (e.g. 192.168.1.100)"
          value={deviceUrl}
          onChange={(e) => setDeviceUrl(e.target.value)}
          disabled={status === 'connected'}
          className="input-glass rounded-xl px-4 py-2 text-sm flex-1"
        />
        {status === 'disconnected' ? (
          <button
            onClick={handleConnect}
            disabled={!deviceUrl.trim()}
            className="btn-vanilla rounded-xl px-4 py-2 text-sm font-semibold disabled:opacity-50 cursor-pointer whitespace-nowrap"
          >
            Connect
          </button>
        ) : status === 'connecting' ? (
          <button
            disabled
            className="btn-glass rounded-xl px-4 py-2 text-sm font-semibold opacity-50 cursor-not-allowed whitespace-nowrap"
          >
            <span className="dot-pulse bg-amber-400 inline-block mr-2" style={{ width: 6, height: 6 }} />
            Connecting...
          </button>
        ) : (
          <button
            onClick={handleDisconnect}
            className="btn-glass rounded-xl px-4 py-2 text-sm font-semibold text-red-500 cursor-pointer whitespace-nowrap"
          >
            Disconnect
          </button>
        )}
      </div>

      <p className="text-xs text-ash-400 mt-3">
        Enter your ESP32 device address to stream live Doppler &amp; piezo sensor data.
        {status === 'disconnected' && ' Currently using demo data via Convex.'}
      </p>
    </GlassCard>
  );
}
