import React, { useState, useEffect } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ReferenceLine
} from 'recharts';
import { TelemetryComparison, Driver } from '../types.js';
import { Sliders, Volume2, Play, Pause, RotateCcw, Gauge, Zap, Flame, ShieldAlert } from 'lucide-react';

interface TelemetryDashboardProps {
  drivers: Driver[];
  audioPlaying: boolean;
}

export const TelemetryDashboard: React.FC<TelemetryDashboardProps> = ({ drivers, audioPlaying }) => {
  const [driver1Code, setDriver1Code] = useState('VER');
  const [driver2Code, setDriver2Code] = useState('NOR');
  const [telemetry, setTelemetry] = useState<TelemetryComparison | null>(null);
  const [activeDistanceIndex, setActiveDistanceIndex] = useState<number>(30);
  const [isAutoPlay, setIsAutoPlay] = useState(false);
  const [loading, setLoading] = useState(false);

  // Fetch telemetry from server API
  useEffect(() => {
    async function loadTelemetry() {
      setLoading(true);
      try {
        const res = await fetch(`/api/telemetry?driver1=${driver1Code}&driver2=${driver2Code}`);
        const data = await res.json();
        setTelemetry(data);
      } catch (err) {
        console.error('Failed to load telemetry:', err);
      } finally {
        setLoading(false);
      }
    }
    loadTelemetry();
  }, [driver1Code, driver2Code]);

  // Auto-play scrubber animation loop
  useEffect(() => {
    let interval: any;
    if (isAutoPlay && telemetry) {
      interval = setInterval(() => {
        setActiveDistanceIndex((prev) => (prev + 1) % telemetry.driver1.points.length);
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isAutoPlay, telemetry]);

  if (loading || !telemetry) {
    return (
      <div className="p-12 text-center font-mono text-slate-400 animate-pulse bg-slate-900/60 rounded-3xl border border-slate-800">
        Extracting high-frequency telemetry traces from FastF1 engine...
      </div>
    );
  }

  // Combine point data for synchronized Recharts rendering
  const chartData = telemetry.driver1.points.map((p1, idx) => {
    const p2 = telemetry.driver2.points[idx] || p1;
    return {
      distance: p1.distanceMeters,
      time1: p1.timeSeconds,
      time2: p2.timeSeconds,
      speed1: p1.speedKmh,
      speed2: p2.speedKmh,
      throttle1: p1.throttle,
      throttle2: p2.throttle,
      brake1: p1.brakePressureBar,
      brake2: p2.brakePressureBar,
      rpm1: p1.rpm,
      rpm2: p2.rpm,
      gear1: p1.gear,
      gear2: p2.gear,
      delta: p2.timeDeltaToRef
    };
  });

  const activePoint = chartData[activeDistanceIndex] || chartData[0];
  const d1Info = drivers.find(d => d.code === driver1Code) || drivers[0];
  const d2Info = drivers.find(d => d.code === driver2Code) || drivers[1];

  return (
    <div className="space-y-6">
      {/* Top Driver Selector & Scrubber Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-[#090b10] border border-white/10 shadow-2xl shadow-black/80">
        <div className="flex flex-wrap items-center gap-4">
          {/* Driver 1 Selector */}
          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: d1Info?.teamColor || '#3671C6' }} />
            <span className="text-xs font-mono text-slate-400">DRIVER 1:</span>
            <select
              value={driver1Code}
              onChange={(e) => setDriver1Code(e.target.value)}
              className="bg-[#06070a] text-white font-mono text-sm border border-white/10 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-red-500 cursor-pointer"
            >
              {drivers.map(d => (
                <option key={d.code} value={d.code}>
                  {d.code} - {d.lastName} ({d.teamName})
                </option>
              ))}
            </select>
          </div>

          <span className="text-slate-600 font-mono text-xs">VS</span>

          {/* Driver 2 Selector */}
          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: d2Info?.teamColor || '#FF8000' }} />
            <span className="text-xs font-mono text-slate-400">DRIVER 2:</span>
            <select
              value={driver2Code}
              onChange={(e) => setDriver2Code(e.target.value)}
              className="bg-[#06070a] text-white font-mono text-sm border border-white/10 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-red-500 cursor-pointer"
            >
              {drivers.map(d => (
                <option key={d.code} value={d.code}>
                  {d.code} - {d.lastName} ({d.teamName})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Playback Controls */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsAutoPlay(!isAutoPlay)}
            className={`flex items-center space-x-1.5 px-3 py-1.5 text-xs font-mono rounded-lg border transition-all ${
              isAutoPlay ? 'bg-red-600 text-white border-red-500' : 'bg-slate-800 text-slate-300 border-slate-700'
            }`}
          >
            {isAutoPlay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isAutoPlay ? 'PAUSE TELEMETRY' : 'PLAY LAP SCRUB'}</span>
          </button>

          <button
            onClick={() => setActiveDistanceIndex(0)}
            className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white border border-slate-700"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Live Gauge Cluster at Current Distance Point */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Speed Gauge */}
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 shadow-md">
          <div className="flex justify-between text-xs font-mono text-slate-400 mb-2">
            <span>SPEED (KM/H)</span>
            <Gauge className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="flex items-baseline space-x-3">
            <span className="text-2xl font-extrabold font-mono text-blue-400">
              {activePoint.speed1}
            </span>
            <span className="text-xs font-mono text-slate-500">VS</span>
            <span className="text-2xl font-extrabold font-mono text-orange-400">
              {activePoint.speed2}
            </span>
          </div>
          <div className="mt-2 text-[10px] font-mono text-slate-400">
            DELTA: {(activePoint.speed1 - activePoint.speed2).toFixed(1)} KM/H
          </div>
        </div>

        {/* Throttle Gauge */}
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 shadow-md">
          <div className="flex justify-between text-xs font-mono text-slate-400 mb-2">
            <span>THROTTLE %</span>
            <Zap className="w-4 h-4 text-amber-400" />
          </div>
          <div className="flex items-baseline space-x-3">
            <span className="text-2xl font-extrabold font-mono text-blue-400">
              {activePoint.throttle1}%
            </span>
            <span className="text-xs font-mono text-slate-500">VS</span>
            <span className="text-2xl font-extrabold font-mono text-orange-400">
              {activePoint.throttle2}%
            </span>
          </div>
          <div className="w-full bg-slate-950 h-1.5 rounded-full mt-2 overflow-hidden flex">
            <div className="bg-blue-500 h-full" style={{ width: `${activePoint.throttle1}%` }} />
          </div>
        </div>

        {/* Brake Pressure Gauge */}
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 shadow-md">
          <div className="flex justify-between text-xs font-mono text-slate-400 mb-2">
            <span>BRAKE (BAR)</span>
            <Flame className="w-4 h-4 text-red-400" />
          </div>
          <div className="flex items-baseline space-x-3">
            <span className="text-2xl font-extrabold font-mono text-blue-400">
              {activePoint.brake1} BAR
            </span>
            <span className="text-xs font-mono text-slate-500">VS</span>
            <span className="text-2xl font-extrabold font-mono text-orange-400">
              {activePoint.brake2} BAR
            </span>
          </div>
          <div className="w-full bg-slate-950 h-1.5 rounded-full mt-2 overflow-hidden flex">
            <div className="bg-red-500 h-full" style={{ width: `${Math.min(activePoint.brake1, 100)}%` }} />
          </div>
        </div>

        {/* Time Delta Gauge */}
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 shadow-md">
          <div className="flex justify-between text-xs font-mono text-slate-400 mb-2">
            <span>TIME DELTA</span>
            <ShieldAlert className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-2xl font-extrabold font-mono text-cyan-400">
            {activePoint.delta > 0 ? `+${activePoint.delta.toFixed(3)}s` : `${activePoint.delta.toFixed(3)}s`}
          </div>
          <div className="mt-2 text-[10px] font-mono text-slate-400">
            DISTANCE: {activePoint.distance} M
          </div>
        </div>
      </div>

      {/* Synchronized Recharts Stack */}
      <div className="p-5 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl space-y-8">
        {/* 1. SPEED CHART */}
        <div>
          <div className="flex items-center justify-between text-xs font-mono font-bold text-slate-300 mb-3">
            <span className="text-red-400 uppercase tracking-wider">1. SPEED PROFILE (KM/H)</span>
            <div className="flex items-center space-x-4">
              <span className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d1Info?.teamColor }} />
                <span>{driver1Code} ({telemetry.driver1.lapTime})</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d2Info?.teamColor }} />
                <span>{driver2Code} ({telemetry.driver2.lapTime})</span>
              </span>
            </div>
          </div>
          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={chartData}
                onMouseMove={(e) => {
                  if (e && e.activeTooltipIndex !== undefined) {
                    setActiveDistanceIndex(Number(e.activeTooltipIndex));
                  }
                }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="distance" stroke="#64748b" tickFormatter={(v) => `${v}m`} />
                <YAxis domain={[60, 340]} stroke="#64748b" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }}
                />
                <ReferenceLine x={activePoint.distance} stroke="#ef4444" strokeWidth={2} />
                <Line
                  type="monotone"
                  dataKey="speed1"
                  stroke={d1Info?.teamColor || '#3671C6'}
                  strokeWidth={2.5}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="speed2"
                  stroke={d2Info?.teamColor || '#FF8000'}
                  strokeWidth={2.5}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 2. THROTTLE & BRAKE CHART */}
        <div>
          <div className="flex items-center justify-between text-xs font-mono font-bold text-slate-300 mb-3">
            <span className="text-amber-400 uppercase tracking-wider">2. THROTTLE % & BRAKE PRESSURE</span>
          </div>
          <div className="h-44 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={chartData}
                onMouseMove={(e) => {
                  if (e && e.activeTooltipIndex !== undefined) {
                    setActiveDistanceIndex(Number(e.activeTooltipIndex));
                  }
                }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="distance" stroke="#64748b" tickFormatter={(v) => `${v}m`} />
                <YAxis domain={[0, 100]} stroke="#64748b" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }}
                />
                <ReferenceLine x={activePoint.distance} stroke="#ef4444" strokeWidth={2} />
                <Line
                  type="monotone"
                  dataKey="throttle1"
                  stroke={d1Info?.teamColor || '#3671C6'}
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="throttle2"
                  stroke={d2Info?.teamColor || '#FF8000'}
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="brake1"
                  stroke="#ef4444"
                  strokeWidth={1.5}
                  strokeDasharray="4 4"
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 3. TIME DELTA CHART */}
        <div>
          <div className="flex items-center justify-between text-xs font-mono font-bold text-slate-300 mb-3">
            <span className="text-cyan-400 uppercase tracking-wider">3. TIME DELTA GAP (SECONDS)</span>
          </div>
          <div className="h-36 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={chartData}
                onMouseMove={(e) => {
                  if (e && e.activeTooltipIndex !== undefined) {
                    setActiveDistanceIndex(Number(e.activeTooltipIndex));
                  }
                }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="distance" stroke="#64748b" tickFormatter={(v) => `${v}m`} />
                <YAxis domain={[-0.5, 0.5]} stroke="#64748b" />
                <ReferenceLine y={0} stroke="#475569" />
                <ReferenceLine x={activePoint.distance} stroke="#ef4444" strokeWidth={2} />
                <Line
                  type="monotone"
                  dataKey="delta"
                  stroke="#22d3ee"
                  strokeWidth={2.5}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
