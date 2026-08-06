import React from 'react';
import { Constructor, Driver } from '../types.js';
import { ShieldAlert, Trophy, Award, Gauge, Zap, Wrench, UserCheck } from 'lucide-react';
import { Hero3DCar } from './Hero3DCar.js';

interface TeamPageProps {
  constructors: Constructor[];
  drivers: Driver[];
  selectedTeamId: string;
  onSelectTeam: (id: string) => void;
  onSelectDriver: (id: string) => void;
}

export const TeamPage: React.FC<TeamPageProps> = ({
  constructors,
  drivers,
  selectedTeamId,
  onSelectTeam,
  onSelectDriver
}) => {
  const activeTeam = constructors.find(c => c.id === selectedTeamId) || constructors[0];
  const teamDrivers = drivers.filter(d => activeTeam.driverIds.includes(d.id));

  return (
    <div className="space-y-6">
      {/* Team Ribbon Selector */}
      <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar p-2 rounded-2xl bg-slate-900 border border-slate-800">
        {constructors.map((team) => (
          <button
            key={team.id}
            onClick={() => onSelectTeam(team.id)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-mono font-bold whitespace-nowrap transition-all ${
              team.id === activeTeam.id
                ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: team.teamColor }} />
            <span>{team.name}</span>
          </button>
        ))}
      </div>

      {/* Team Header Card */}
      <div className="p-6 md:p-8 rounded-3xl bg-[#090b10] border border-white/10 shadow-2xl shadow-black/80 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <div className="flex items-center space-x-2">
              <span className="w-4 h-4 rounded-full" style={{ backgroundColor: activeTeam.teamColor }} />
              <h1 className="text-3xl font-extrabold text-white font-mono uppercase">
                {activeTeam.fullTeamName}
              </h1>
            </div>
            <p className="text-xs text-slate-400 font-mono mt-1">
              BASE: {activeTeam.baseLocation} • CHASSIS: {activeTeam.chassis} • POWER UNIT: {activeTeam.powerUnit}
            </p>
          </div>

          <div className="flex items-center space-x-3 font-mono text-xs">
            <span className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-300">
              PRINCIPAL: <strong className="text-white">{activeTeam.teamPrincipal}</strong>
            </span>
            <span className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-300">
              FIRST ENTRY: <strong className="text-white">{activeTeam.firstEntryYear}</strong>
            </span>
          </div>
        </div>

        <p className="text-sm text-slate-300 font-sans leading-relaxed">
          {activeTeam.description}
        </p>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono">
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
            <span className="text-xs text-slate-500 uppercase block">WORLD TITLES</span>
            <span className="text-2xl font-bold text-amber-400">{activeTeam.worldChampionships}</span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
            <span className="text-xs text-slate-500 uppercase block">RACE WINS</span>
            <span className="text-2xl font-bold text-emerald-400">{activeTeam.raceWins}</span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
            <span className="text-xs text-slate-500 uppercase block">PODIUMS</span>
            <span className="text-2xl font-bold text-cyan-400">{activeTeam.podiums}</span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
            <span className="text-xs text-slate-500 uppercase block">POLE POSITIONS</span>
            <span className="text-2xl font-bold text-red-400">{activeTeam.polePositions}</span>
          </div>
        </div>
      </div>

      {/* 3D Car Livery & Technical Specs Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Hero3DCar activeTeamColor={activeTeam.teamColor} />
        </div>

        {/* Technical Specs Card */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-4 font-mono">
          <div className="flex items-center space-x-2">
            <Wrench className="w-5 h-5 text-red-500" />
            <h3 className="text-base font-bold text-white uppercase">
              CAR SPECIFICATIONS ({activeTeam.chassis})
            </h3>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex justify-between">
              <span className="text-slate-400">MINIMUM WEIGHT:</span>
              <span className="text-white font-bold">{activeTeam.carSpecs.weightKg} KG</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex justify-between">
              <span className="text-slate-400">MAX ENGINE RPM:</span>
              <span className="text-amber-400 font-bold">{activeTeam.carSpecs.maxRpm} RPM</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex justify-between">
              <span className="text-slate-400">TOP SPEED:</span>
              <span className="text-emerald-400 font-bold">{activeTeam.carSpecs.topSpeedKmh} KM/H</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex justify-between">
              <span className="text-slate-400">PEAK DOWNFORCE:</span>
              <span className="text-cyan-400 font-bold">{activeTeam.carSpecs.downforceKg} KG</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex justify-between">
              <span className="text-slate-400">0 - 100 KM/H:</span>
              <span className="text-red-400 font-bold">{activeTeam.carSpecs['0To100KmhSec']} SEC</span>
            </div>
          </div>
        </div>
      </div>

      {/* Driver Lineup */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-4">
        <div className="flex items-center space-x-2">
          <UserCheck className="w-5 h-5 text-cyan-400" />
          <h3 className="text-base font-bold text-white font-mono uppercase">
            DRIVER LINEUP ({activeTeam.name})
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {teamDrivers.map((driver) => (
            <div
              key={driver.id}
              onClick={() => onSelectDriver(driver.id)}
              className="p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-red-500/50 cursor-pointer transition-all flex items-center space-x-4 group"
            >
              <img
                src={driver.photoUrl}
                alt={driver.lastName}
                className="w-16 h-16 rounded-xl object-cover border border-slate-700 group-hover:scale-105 transition-transform"
              />
              <div>
                <div className="flex items-center space-x-2">
                  <span className="text-red-500 font-mono font-bold text-sm">#{driver.number}</span>
                  <span className="text-white font-bold text-base">
                    {driver.firstName} {driver.lastName}
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-mono mt-0.5">
                  {driver.countryFlag} {driver.country} • {driver.stats.wins} WINS
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
