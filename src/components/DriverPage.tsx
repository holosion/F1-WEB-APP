import React, { useState } from 'react';
import { Driver } from '../types.js';
import { Award, Flag, ShieldAlert, Trophy, Zap, Flame, UserCheck, BarChart3, Crosshair } from 'lucide-react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

interface DriverPageProps {
  drivers: Driver[];
  selectedDriverId: string;
  onSelectDriver: (id: string) => void;
}

export const DriverPage: React.FC<DriverPageProps> = ({
  drivers,
  selectedDriverId,
  onSelectDriver
}) => {
  const activeDriver = drivers.find(d => d.id === selectedDriverId) || drivers[0];
  const [compareDriverId, setCompareDriverId] = useState<string>('norris');

  const compareDriver = drivers.find(d => d.id === compareDriverId) || drivers[1];

  const radarData = [
    { subject: 'Braking', A: activeDriver.skills.braking, B: compareDriver.skills.braking },
    { subject: 'High-Speed', A: activeDriver.skills.highSpeedCorners, B: compareDriver.skills.highSpeedCorners },
    { subject: 'Low-Speed', A: activeDriver.skills.lowSpeedCorners, B: compareDriver.skills.lowSpeedCorners },
    { subject: 'Tyre Mgmt', A: activeDriver.skills.tyreManagement, B: compareDriver.skills.tyreManagement },
    { subject: 'Racecraft', A: activeDriver.skills.racecraft, B: compareDriver.skills.racecraft },
    { subject: 'Wet Weather', A: activeDriver.skills.wetWeather, B: compareDriver.skills.wetWeather }
  ];

  return (
    <div className="space-y-6">
      {/* Driver Grid Ribbon */}
      <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar p-2 rounded-2xl bg-[#090b10] border border-white/10 shadow-2xl shadow-black/80">
        {drivers.map((driver) => (
          <button
            key={driver.id}
            onClick={() => onSelectDriver(driver.id)}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-mono font-bold whitespace-nowrap transition-all ${
              driver.id === activeDriver.id
                ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
                : 'bg-[#06070a] text-slate-400 hover:text-white border border-white/10'
            }`}
          >
            <span>{driver.countryFlag}</span>
            <span>#{driver.number} {driver.code}</span>
          </button>
        ))}
      </div>

      {/* Driver Profile Hero Card */}
      <div className="p-6 md:p-8 rounded-3xl bg-gradient-to-r from-[#090b10] via-[#090b10] to-[#06070a] border border-white/10 shadow-2xl shadow-black/80 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        {/* Photo Avatar */}
        <div className="relative group mx-auto md:mx-0">
          <div className="w-48 h-48 md:w-56 md:h-56 rounded-3xl overflow-hidden border-2 border-red-500/40 shadow-2xl relative">
            <img
              src={activeDriver.photoUrl}
              alt={activeDriver.lastName}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs font-mono font-bold">
              <span className="text-white bg-red-600 px-2 py-0.5 rounded">#{activeDriver.number}</span>
              <span className="text-slate-300">{activeDriver.countryFlag} {activeDriver.country}</span>
            </div>
          </div>
        </div>

        {/* Info & Stats */}
        <div className="md:col-span-2 space-y-4 text-left">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-xs font-mono text-red-500 font-bold uppercase tracking-widest block">
                {activeDriver.teamName}
              </span>
              <h1 className="text-3xl font-extrabold text-white font-mono uppercase">
                {activeDriver.firstName} {activeDriver.lastName}
              </h1>
            </div>

            {/* Championship Badges */}
            {activeDriver.stats.worldTitles > 0 && (
              <div className="flex items-center space-x-1.5 px-3 py-1 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/40 font-mono text-xs font-bold">
                <Trophy className="w-4 h-4 text-amber-400" />
                <span>{activeDriver.stats.worldTitles}X WORLD CHAMPION</span>
              </div>
            )}
          </div>

          <p className="text-sm text-slate-300 font-sans leading-relaxed">
            {activeDriver.bio}
          </p>

          {/* Key Stat Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono">
            <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800">
              <span className="text-[10px] text-slate-500 uppercase block">RACE WINS</span>
              <span className="text-xl font-bold text-emerald-400">{activeDriver.stats.wins}</span>
            </div>

            <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800">
              <span className="text-[10px] text-slate-500 uppercase block">PODIUMS</span>
              <span className="text-xl font-bold text-amber-400">{activeDriver.stats.podiums}</span>
            </div>

            <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800">
              <span className="text-[10px] text-slate-500 uppercase block">POLE POSITIONS</span>
              <span className="text-xl font-bold text-cyan-400">{activeDriver.stats.poles}</span>
            </div>

            <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800">
              <span className="text-[10px] text-slate-500 uppercase block">CAREER POINTS</span>
              <span className="text-xl font-bold text-white">{activeDriver.stats.careerPoints}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Driver Skill Radar Comparison */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <Crosshair className="w-5 h-5 text-red-500" />
            <h3 className="text-base font-bold text-white font-mono uppercase">
              RADAR SKILL MATRIX & TEAMMATE COMPARISON
            </h3>
          </div>

          <div className="flex items-center space-x-2 text-xs font-mono">
            <span className="text-slate-400">COMPARE WITH:</span>
            <select
              value={compareDriverId}
              onChange={(e) => setCompareDriverId(e.target.value)}
              className="bg-slate-950 text-white border border-slate-800 rounded-lg px-2.5 py-1 focus:outline-none"
            >
              {drivers.map(d => (
                <option key={d.id} value={d.id}>
                  {d.code} - {d.lastName}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
              <PolarGrid stroke="#334155" />
              <PolarAngleAxis dataKey="subject" stroke="#94a3b8" tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#475569" />
              <Radar
                name={activeDriver.lastName}
                dataKey="A"
                stroke={activeDriver.teamColor}
                fill={activeDriver.teamColor}
                fillOpacity={0.4}
              />
              <Radar
                name={compareDriver.lastName}
                dataKey="B"
                stroke={compareDriver.teamColor}
                fill={compareDriver.teamColor}
                fillOpacity={0.3}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
