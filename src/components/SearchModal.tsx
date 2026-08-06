import React, { useState, useEffect } from 'react';
import { Search, X, Flag, ShieldAlert, Compass, Calendar, ChevronRight } from 'lucide-react';
import { Driver, Constructor, Circuit, GrandPrix } from '../types.js';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectDriver: (driverId: string) => void;
  onSelectTeam: (teamId: string) => void;
  onSelectCircuit: (circuitId: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectDriver,
  onSelectTeam,
  onSelectCircuit
}) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<{
    drivers: Driver[];
    constructors: Constructor[];
    circuits: Circuit[];
    races: GrandPrix[];
  }>({ drivers: [], constructors: [], circuits: [], races: [] });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Open search modal
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!query.trim()) {
      setResults({ drivers: [], constructors: [], circuits: [], races: [] });
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
        const data = await res.json();
        setResults(data);
      } catch (err) {
        console.error('Search error:', err);
      } finally {
        setLoading(false);
      }
    }, 200);

    return () => clearTimeout(timer);
  }, [query]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 bg-[#06070a]/85 backdrop-blur-xl">
      <div className="relative w-full max-w-2xl bg-[#090b10] border border-white/10 rounded-2xl shadow-2xl shadow-black/90 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Search Header */}
        <div className="flex items-center px-4 py-3.5 border-b border-white/10 bg-[#06070a]/90">
          <Search className="w-5 h-5 text-red-500 mr-3" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Verstappen, McLaren, Monaco, 2025 GP..."
            autoFocus
            className="w-full bg-transparent text-white text-base focus:outline-none placeholder:text-slate-500 font-sans"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 mr-2"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="px-2.5 py-1 text-xs font-mono rounded bg-slate-800 text-slate-400 hover:text-white"
          >
            ESC
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-6">
          {loading && (
            <div className="py-8 text-center text-slate-400 text-sm font-mono animate-pulse">
              Querying FastF1 Database & Circuit Indices...
            </div>
          )}

          {!loading && !query && (
            <div className="py-8 text-center text-slate-500 text-sm font-mono">
              Type driver name (e.g. NOR), constructor (e.g. Ferrari), or track (e.g. Monaco)
            </div>
          )}

          {!loading && query && (
            results.drivers.length === 0 &&
            results.constructors.length === 0 &&
            results.circuits.length === 0 &&
            results.races.length === 0
          ) && (
            <div className="py-8 text-center text-slate-400 text-sm font-mono">
              No matching FastF1 records found for "{query}"
            </div>
          )}

          {/* Drivers */}
          {results.drivers.length > 0 && (
            <div>
              <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-wider text-red-400 mb-2">
                <Flag className="w-3.5 h-3.5" />
                <span>Drivers ({results.drivers.length})</span>
              </div>
              <div className="space-y-1">
                {results.drivers.map((driver) => (
                  <div
                    key={driver.id}
                    onClick={() => {
                      onSelectDriver(driver.id);
                      onClose();
                    }}
                    className="flex items-center justify-between p-2.5 rounded-lg bg-slate-800/40 hover:bg-red-600/20 border border-slate-800 hover:border-red-500/40 cursor-pointer transition-all group"
                  >
                    <div className="flex items-center space-x-3">
                      <span className="font-mono font-bold text-sm text-red-400 w-8">
                        #{driver.number}
                      </span>
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="text-white font-semibold text-sm">
                            {driver.firstName} {driver.lastName}
                          </span>
                          <span className="text-xs px-1.5 rounded bg-slate-800 text-slate-300 font-mono">
                            {driver.code}
                          </span>
                        </div>
                        <span className="text-xs text-slate-400">{driver.teamName}</span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-red-400" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Teams */}
          {results.constructors.length > 0 && (
            <div>
              <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-wider text-cyan-400 mb-2">
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>Constructors ({results.constructors.length})</span>
              </div>
              <div className="space-y-1">
                {results.constructors.map((team) => (
                  <div
                    key={team.id}
                    onClick={() => {
                      onSelectTeam(team.id);
                      onClose();
                    }}
                    className="flex items-center justify-between p-2.5 rounded-lg bg-slate-800/40 hover:bg-cyan-600/20 border border-slate-800 hover:border-cyan-500/40 cursor-pointer transition-all group"
                  >
                    <div className="flex items-center space-x-3">
                      <div
                        className="w-3 h-3 rounded-full shadow"
                        style={{ backgroundColor: team.teamColor }}
                      />
                      <div>
                        <div className="text-white font-semibold text-sm">{team.name}</div>
                        <span className="text-xs text-slate-400">{team.powerUnit} Power</span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Circuits */}
          {results.circuits.length > 0 && (
            <div>
              <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-wider text-amber-400 mb-2">
                <Compass className="w-3.5 h-3.5" />
                <span>Circuits ({results.circuits.length})</span>
              </div>
              <div className="space-y-1">
                {results.circuits.map((circuit) => (
                  <div
                    key={circuit.id}
                    onClick={() => {
                      onSelectCircuit(circuit.id);
                      onClose();
                    }}
                    className="flex items-center justify-between p-2.5 rounded-lg bg-slate-800/40 hover:bg-amber-600/20 border border-slate-800 hover:border-amber-500/40 cursor-pointer transition-all group"
                  >
                    <div>
                      <div className="text-white font-semibold text-sm">{circuit.name}</div>
                      <span className="text-xs text-slate-400">
                        {circuit.location}, {circuit.country} • {circuit.lengthKm} km
                      </span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-amber-400" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
