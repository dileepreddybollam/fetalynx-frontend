type Props = { status?: 'connected' | 'no-data' | 'offline' };

const cfg = {
  connected: { label: 'Live', color: 'text-success', bg: 'bg-success' },
  'no-data': { label: 'No Data', color: 'text-warning', bg: 'bg-warning' },
  offline: { label: 'Offline', color: 'text-danger', bg: 'bg-danger' },
};

export default function ConnectionStatus({ status = 'connected' }: Props) {
  const c = cfg[status];
  return (
    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full glass">
      <div className={`w-1.5 h-1.5 rounded-full ${c.bg} pulse-glow ${c.color}`} />
      <span className={`text-xs font-medium ${c.color}`}>{c.label}</span>
    </div>
  );
}
