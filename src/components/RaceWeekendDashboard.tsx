import React, { useState, useEffect } from 'react';
import { GrandPrix, SessionType, LapData, PitStop, RaceWeather } from '../types.js';
import { Calendar, CloudSun, Timer, ShieldAlert, Award, ChevronRight, Gauge, Flame, Flag, Activity } from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

interface RaceWeekendProps {
  races: GrandPrix[];
  selectedRaceId: string;
  onSelectRace: (raceId: string) => void;
}

export const RaceWeekendDashboard: React.FC<RaceWeekendProps> = ({
  races,
  selectedRaceId,
  onSelectRace
}) => {
  const [session, setSession] = useState<SessionType>('Race');
  const [laps, setLaps] = useState<LapData[]>([]);
  const [pitStops, setPitStops] = useState<PitStop[]>([]);
  const [weather, setWeather] = useState<RaceWeather | null>(null);
  const [activeDriverFilter, setActiveDriverFilter] = useState<string>('ALL');

  const activeRace = races.find(r => r.id === selectedRaceId) || races[0];

  useEffect(() => {
    async function loadRaceData() {
      try {
        const [lapsRes, pitsRes, weatherRes] = await Promise.all([
          fetch(`/api/laps?raceId=${selectedRaceId}`),
          fetch('/api/pitstops'),
          fetch('/api/weather')
        ]);
        const lapsData = await lapsRes.json();
        const pitsData = await pitsRes.json();
        const weatherData = await weatherRes.json();

        setLaps(lapsData);
        setPitStops(pitsData);
        setWeather(weatherData);
      } catch (err) {
        console.error('Failed to load race weekend data:', err);
      }
    }
    loadRaceData();
  }, [selectedRaceId]);

  const filteredLaps = activeDriverFilter === 'ALL'
    ? laps.filter(l => l.lapNumber === 8) // Show representative lap across drivers
    : laps.filter(l => l.driverCode === activeDriverFilter);

  // Group lap times for degradation chart
  const degradationChartData = Array.from({ length: 15 }).map((_, i) => {
    const lapNum = i + 1;
    const verLap = laps.find(l => l.driverCode === 'VER' && l.lapNumber === lapNum);
    const norLap = laps.find(l => l.driverCode === 'NOR' && l.lapNumber === lapNum);
    const lecLap = laps.find(l => l.driverCode === 'LEC' && l.lapNumber === lapNum);

    return {
      lap: lapNum,
      VER: verLap ? verLap.lapTimeSeconds : null,
      NOR: norLap ? norLap.lapTimeSeconds : null,
      LEC: lecLap ? lecLap.lapTimeSeconds : null
    };
  });

  return (
    <div className="space-y-6">
      {/* Top Race & Session Selector */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-3xl bg-[#090b10] border border-white/10 shadow-2xl shadow-black/80">
        <div className="flex items-center space-x-3">
          <span className="text-3xl">{activeRace?.country === 'Monaco' ? '🇲🇨' : (activeRace?.country === 'Belgium' ? '🇧🇪' : '🇬🇧')}</span>
          <div>
            <select
              value={selectedRaceId}
              onChange={(e) => onSelectRace(e.target.value)}
              className="bg-[#06070a] text-white font-mono font-bold text-lg border border-white/10 rounded-xl px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-red-500 cursor-pointer"
            >
              {races.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name} ({r.season})
                </option>
              ))}
            </select>
            <p className="text-xs text-slate-400 font-mono mt-1">
              {activeRace?.circuitName} • {activeRace?.date}
            </p>
          </div>
        </div>

        {/* Session Selector */}
        <div className="flex items-center space-x-1 p-1 rounded-xl bg-[#06070a] border border-white/10">
          {(['FP1', 'FP2', 'FP3', 'Sprint', 'Qualifying', 'Race'] as SessionType[]).map((sess) => (
            <button
              key={sess}
              onClick={() => setSession(sess)}
              className={`px-3 py-1.5 text-xs font-mono rounded-lg transition-all ${
                session === sess
                  ? 'bg-red-600 text-white font-bold shadow-md shadow-red-600/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {sess}
            </button>
          ))}
        </div>
      </div>

      {/* Weather & Track Status Grid */}
      {weather && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 font-mono">
          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center space-x-3">
            <CloudSun className="w-8 h-8 text-amber-400" />
            <div>
              <span className="text-xs text-slate-400 block">TRACK TEMP</span>
              <span className="text-lg font-bold text-white">{weather.trackTempC}°C</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center space-x-3">
            <Gauge className="w-8 h-8 text-cyan-400" />
            <div>
              <span className="text-xs text-slate-400 block">AIR TEMP</span>
              <span className="text-lg font-bold text-white">{weather.airTempC}°C</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center space-x-3">
            <Activity className="w-8 h-8 text-emerald-400" />
            <div>
              <span className="text-xs text-slate-400 block">HUMIDITY</span>
              <span className="text-lg font-bold text-white">{weather.humidityPercent}%</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center space-x-3">
            <Flame className="w-8 h-8 text-blue-400" />
            <div>
              <span className="text-xs text-slate-400 block">RAIN RISK</span>
              <span className="text-lg font-bold text-emerald-400">{weather.rainfallProbability}%</span>
            </div>
          </div>
        </div>
      )}

      {/* Main Grid: Lap Times & Pit Stop Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Lap Times Breakdown Table */}
        <div className="lg:col-span-2 p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Timer className="w-5 h-5 text-red-500" />
              <h3 className="text-base font-bold text-white font-mono uppercase">
                LAP TIMES & SECTOR BREAKDOWN ({session})
              </h3>
            </div>

            <select
              value={activeDriverFilter}
              onChange={(e) => setActiveDriverFilter(e.target.value)}
              className="bg-slate-950 text-slate-300 font-mono text-xs border border-slate-800 rounded-lg px-2.5 py-1 focus:outline-none"
            >
              <option value="ALL">ALL DRIVERS (REPRESENTATIVE LAP)</option>
              <option value="VER">VERSTAPPEN (#1)</option>
              <option value="NOR">NORRIS (#4)</option>
              <option value="LEC">LECLERC (#16)</option>
              <option value="HAM">HAMILTON (#44)</option>
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs text-slate-300">
              <thead>
                <tr className="border-b border-slate-800 text-slate-500 uppercase tracking-wider text-[11px]">
                  <th className="py-2.5 px-3">POS</th>
                  <th className="py-2.5 px-3">DRIVER</th>
                  <th className="py-2.5 px-3">LAP TIME</th>
                  <th className="py-2.5 px-3">S1</th>
                  <th className="py-2.5 px-3">S2</th>
                  <th className="py-2.5 px-3">S3</th>
                  <th className="py-2.5 px-3">TYRE</th>
                  <th className="py-2.5 px-3">SPEED TRAP</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {filteredLaps.map((lap, idx) => (
                  <tr key={`${lap.driverCode}-${lap.lapNumber}-${idx}`} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-2.5 px-3 font-bold text-red-400">{lap.position}</td>
                    <td className="py-2.5 px-3 font-bold text-white flex items-center space-x-1.5">
                      <span className="w-2 h-2 rounded-full bg-red-500" />
                      <span>{lap.driverCode}</span>
                    </td>
                    <td className="py-2.5 px-3 font-bold text-emerald-400">{lap.lapTime}</td>
                    <td className="py-2.5 px-3 text-slate-300">{lap.sector1}s</td>
                    <td className="py-2.5 px-3 text-slate-300">{lap.sector2}s</td>
                    <td className="py-2.5 px-3 text-slate-300">{lap.sector3}s</td>
                    <td className="py-2.5 px-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        lap.compound === 'SOFT' ? 'bg-red-500/20 text-red-400 border border-red-500/40' :
                        (lap.compound === 'MEDIUM' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40' : 'bg-slate-700 text-slate-200')
                      }`}>
                        {lap.compound} ({lap.tyreAgeLaps}L)
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-cyan-400">{lap.speedTrapKmh} KM/H</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pit Stop Duration Leaderboard */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center space-x-2">
            <Award className="w-5 h-5 text-amber-400" />
            <h3 className="text-base font-bold text-white font-mono uppercase">
              PIT STOP LEADERBOARD
            </h3>
          </div>

          <div className="space-y-3 font-mono">
            {pitStops.map((pit) => (
              <div
                key={`${pit.driverCode}-${pit.lap}`}
                className="p-3 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between"
              >
                <div>
                  <span className="text-white font-bold text-sm block">{pit.driverName}</span>
                  <span className="text-xs text-slate-500">
                    LAP {pit.lap} • {pit.teamName}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-emerald-400 font-extrabold text-base block">
                    {pit.durationSeconds}s
                  </span>
                  <span className="text-[10px] text-slate-500">LANE: {pit.totalPitLaneTimeSeconds}s</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stint Degradation Curves Chart */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-4">
        <div className="flex items-center space-x-2">
          <Activity className="w-5 h-5 text-cyan-400" />
          <h3 className="text-base font-bold text-white font-mono uppercase">
            TYRE DEGRADATION & STINT PACE EVOLUTION
          </h3>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={degradationChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="lap" stroke="#64748b" tickFormatter={(v) => `L${v}`} />
              <YAxis domain={[72, 74]} stroke="#64748b" />
              <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }} />
              <Line type="monotone" dataKey="VER" stroke="#3671C6" strokeWidth={2.5} dot={false} name="VERSTAPPEN" />
              <Line type="monotone" dataKey="NOR" stroke="#FF8000" strokeWidth={2.5} dot={false} name="NORRIS" />
              <Line type="monotone" dataKey="LEC" stroke="#E80020" strokeWidth={2.5} dot={false} name="LECLERC" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
