import React, { useState, useEffect } from 'react';
import { Cpu, RefreshCw, Database, Server, CheckCircle2, AlertTriangle, ShieldCheck, Terminal } from 'lucide-react';

export const AdminPanel: React.FC = () => {
  const [health, setHealth] = useState<any>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [logs, setLogs] = useState<string[]>([
    'FastF1 telemetry engine initialized on port 3000.',
    'Ergast API endpoint sync active.',
    'Gemini 3.6 Flash model ready for AI insights.'
  ]);

  useEffect(() => {
    async function checkHealth() {
      try {
        const res = await fetch('/api/health');
        const data = await res.json();
        setHealth(data);
      } catch (err) {
        console.error('Health check error:', err);
      }
    }
    checkHealth();
  }, []);

  const handleRefreshCache = async () => {
    setRefreshing(true);
    setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] Triggered FastF1 cache refresh...`]);

    try {
      const res = await fetch('/api/admin/refresh-cache', { method: 'POST' });
      const data = await res.json();
      setLogs(prev => [
        ...prev,
        `[${new Date().toLocaleTimeString()}] Cache refreshed: ${data.lapsProcessed} laps & ${data.telemetryPointsCached} points cached.`
      ]);
    } catch (err) {
      setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] Cache refresh failed.`]);
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Admin Header */}
      <div className="p-6 rounded-3xl bg-[#090b10] border border-white/10 shadow-2xl shadow-black/80 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Server className="w-6 h-6 text-red-500" />
          <div>
            <h2 className="text-lg font-bold text-white font-mono uppercase">
              F1 VISION SYSTEM CONTROL & FASTF1 CACHE MONITOR
            </h2>
            <p className="text-xs text-slate-400 font-mono mt-0.5">
              Service status, neural telemetry cache, & Gemini API metrics
            </p>
          </div>
        </div>

        <button
          onClick={handleRefreshCache}
          disabled={refreshing}
          className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-mono font-bold text-xs uppercase flex items-center space-x-2 shadow-lg shadow-red-600/30 disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
          <span>{refreshing ? 'REFRESHING...' : 'FORCE FASTF1 RE-SYNC'}</span>
        </button>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono">
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-md">
          <span className="text-xs text-slate-400 block mb-1">FASTF1 ENGINE STATUS</span>
          <div className="flex items-center space-x-2 text-emerald-400 font-bold text-lg">
            <CheckCircle2 className="w-5 h-5" />
            <span>{health?.fastf1Cache || 'ACTIVE'}</span>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-md">
          <span className="text-xs text-slate-400 block mb-1">GEMINI AI MODEL</span>
          <div className="flex items-center space-x-2 text-amber-400 font-bold text-lg">
            <Cpu className="w-5 h-5" />
            <span>GEMINI 3.6 FLASH</span>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-md">
          <span className="text-xs text-slate-400 block mb-1">TELEMETRY THROUGHPUT</span>
          <div className="text-cyan-400 font-bold text-lg">
            100 Hz SYNCHRONIZED
          </div>
        </div>
      </div>

      {/* Live System Log Output */}
      <div className="p-6 rounded-3xl bg-slate-950 border border-slate-800 shadow-2xl font-mono text-xs space-y-3">
        <div className="flex items-center space-x-2 text-slate-400 border-b border-slate-800 pb-2">
          <Terminal className="w-4 h-4 text-emerald-400" />
          <span>SYSTEM AUDIT & TELEMETRY LOGS</span>
        </div>
        <div className="space-y-1.5 text-slate-300 max-h-48 overflow-y-auto">
          {logs.map((log, i) => (
            <div key={i} className="flex items-center space-x-2">
              <span className="text-red-500">›</span>
              <span>{log}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
