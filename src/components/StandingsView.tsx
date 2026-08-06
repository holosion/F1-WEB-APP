import React, { useState, useEffect } from 'react';
import { StandingsDriver, StandingsConstructor } from '../types.js';
import { Award, Trophy, ShieldAlert, Flag, TrendingUp, Medal } from 'lucide-react';

export const StandingsView: React.FC = () => {
  const [tab, setTab] = useState<'DRIVERS' | 'CONSTRUCTORS'>('DRIVERS');
  const [driverStandings, setDriverStandings] = useState<StandingsDriver[]>([]);
  const [constructorStandings, setConstructorStandings] = useState<StandingsConstructor[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function loadStandings() {
      setLoading(true);
      try {
        const [dRes, cRes] = await Promise.all([
          fetch('/api/standings/drivers'),
          fetch('/api/standings/constructors')
        ]);
        const dData = await dRes.json();
        const cData = await cRes.json();
        setDriverStandings(dData);
        setConstructorStandings(cData);
      } catch (err) {
        console.error('Failed to load standings:', err);
      } finally {
        setLoading(false);
      }
    }
    loadStandings();
  }, []);

  const maxDriverPoints = driverStandings[0]?.points || 340;
  const maxTeamPoints = constructorStandings[0]?.points || 580;

  return (
    <div className="space-y-6">
      {/* Tab Switcher */}
      <div className="flex items-center justify-between p-4 rounded-3xl bg-[#090b10] border border-white/10 shadow-2xl shadow-black/80">
        <div className="flex items-center space-x-2">
          <Trophy className="w-6 h-6 text-amber-400" />
          <h2 className="text-lg font-bold text-white font-mono uppercase">
            2025 WORLD CHAMPIONSHIP STANDINGS
          </h2>
        </div>

        <div className="flex items-center space-x-1 p-1 rounded-xl bg-slate-950 border border-slate-800">
          <button
            onClick={() => setTab('DRIVERS')}
            className={`px-4 py-1.5 text-xs font-mono rounded-lg transition-all ${
              tab === 'DRIVERS' ? 'bg-red-600 text-white font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            DRIVERS (WDC)
          </button>
          <button
            onClick={() => setTab('CONSTRUCTORS')}
            className={`px-4 py-1.5 text-xs font-mono rounded-lg transition-all ${
              tab === 'CONSTRUCTORS' ? 'bg-red-600 text-white font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            CONSTRUCTORS (WCC)
          </button>
        </div>
      </div>

      {loading ? (
        <div className="p-12 text-center font-mono text-slate-400 animate-pulse bg-slate-900/60 rounded-3xl border border-slate-800">
          Calculating World Championship points progression...
        </div>
      ) : (
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden">
          {tab === 'DRIVERS' ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left font-mono text-xs text-slate-300">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-500 uppercase tracking-wider text-[11px]">
                    <th className="py-3 px-4">POS</th>
                    <th className="py-3 px-4">DRIVER</th>
                    <th className="py-3 px-4">TEAM</th>
                    <th className="py-3 px-4">WINS</th>
                    <th className="py-3 px-4">PODIUMS</th>
                    <th className="py-3 px-4">POINTS</th>
                    <th className="py-3 px-4">PROGRESSION</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {driverStandings.map((item) => {
                    const percent = (item.points / maxDriverPoints) * 100;
                    return (
                      <tr key={item.driver.id} className="hover:bg-slate-800/40 transition-colors">
                        <td className="py-3 px-4 font-bold text-base">
                          {item.position === 1 ? (
                            <span className="text-amber-400 flex items-center space-x-1">
                              <Trophy className="w-4 h-4" /> <span>P1</span>
                            </span>
                          ) : (
                            <span className="text-slate-400">P{item.position}</span>
                          )}
                        </td>
                        <td className="py-3 px-4 font-bold text-white text-sm">
                          <div className="flex items-center space-x-2">
                            <span>{item.driver.countryFlag}</span>
                            <span>{item.driver.firstName} {item.driver.lastName}</span>
                            <span className="text-slate-500 text-xs">#{item.driver.number}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span className="flex items-center space-x-2">
                            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.driver.teamColor }} />
                            <span>{item.driver.teamName}</span>
                          </span>
                        </td>
                        <td className="py-3 px-4 text-emerald-400 font-bold">{item.wins}</td>
                        <td className="py-3 px-4 text-amber-400">{item.podiums}</td>
                        <td className="py-3 px-4 font-extrabold text-white text-base">{item.points} PTS</td>
                        <td className="py-3 px-4 w-48">
                          <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-red-600 to-red-400 rounded-full"
                              style={{ width: `${percent}%` }}
                            />
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left font-mono text-xs text-slate-300">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-500 uppercase tracking-wider text-[11px]">
                    <th className="py-3 px-4">POS</th>
                    <th className="py-3 px-4">CONSTRUCTOR</th>
                    <th className="py-3 px-4">POWER UNIT</th>
                    <th className="py-3 px-4">WINS</th>
                    <th className="py-3 px-4">PODIUMS</th>
                    <th className="py-3 px-4">POINTS</th>
                    <th className="py-3 px-4">PROGRESSION</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {constructorStandings.map((item) => {
                    const percent = (item.points / maxTeamPoints) * 100;
                    return (
                      <tr key={item.constructor.id} className="hover:bg-slate-800/40 transition-colors">
                        <td className="py-3 px-4 font-bold text-base text-slate-300">
                          P{item.position}
                        </td>
                        <td className="py-3 px-4 font-bold text-white text-sm">
                          <div className="flex items-center space-x-2">
                            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.constructor.teamColor }} />
                            <span>{item.constructor.name}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-slate-400">{item.constructor.powerUnit}</td>
                        <td className="py-3 px-4 text-emerald-400 font-bold">{item.wins}</td>
                        <td className="py-3 px-4 text-amber-400">{item.podiums}</td>
                        <td className="py-3 px-4 font-extrabold text-white text-base">{item.points} PTS</td>
                        <td className="py-3 px-4 w-48">
                          <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                            <div
                              className="h-full rounded-full"
                              style={{ width: `${percent}%`, backgroundColor: item.constructor.teamColor }}
                            />
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
