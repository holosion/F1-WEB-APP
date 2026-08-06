import React from 'react';
import { Flag, Search, Radio, SlidersHorizontal, Cpu, Sparkles, BarChart3, ShieldAlert, Award, Compass, Volume2, VolumeX } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenSearch: () => void;
  audioPlaying: boolean;
  toggleAudio: () => void;
  selectedSeason: number;
  setSelectedSeason: (season: number) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenSearch,
  audioPlaying,
  toggleAudio,
  selectedSeason,
  setSelectedSeason
}) => {
  const navItems = [
    { id: 'dashboard', label: 'Race Hub', icon: BarChart3 },
    { id: 'telemetry', label: 'Telemetry', icon: SlidersHorizontal },
    { id: '3d-circuit', label: '3D Circuit', icon: Compass },
    { id: 'ai-insights', label: 'AI Insights', icon: Cpu },
    { id: 'drivers', label: 'Drivers', icon: Flag },
    { id: 'teams', label: 'Constructors', icon: ShieldAlert },
    { id: 'standings', label: 'Standings', icon: Award },
    { id: 'admin', label: 'Admin', icon: Sparkles }
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-red-500/20 bg-[#090b10]/90 backdrop-blur-xl shadow-2xl shadow-black/60">
      {/* Live Session Ticker */}
      <div className="flex items-center justify-between px-4 py-1.5 text-xs border-b border-white/5 bg-[#06070a]/80 text-slate-300">
        <div className="flex items-center space-x-3 overflow-x-auto no-scrollbar">
          <span className="flex items-center space-x-1.5 px-2.5 py-0.5 rounded bg-red-600/20 text-red-400 font-semibold uppercase tracking-wider text-[10px] border border-red-500/30">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
            FASTF1 LIVE DATA
          </span>
          <span className="text-slate-300 font-medium">MONACO GRAND PRIX 2025</span>
          <span className="text-slate-700">•</span>
          <span className="text-emerald-400 font-mono text-[11px]">TRACK TEMP: 38.2°C</span>
          <span className="text-slate-700">•</span>
          <span className="text-cyan-400 font-mono text-[11px]">AIR TEMP: 24.5°C</span>
          <span className="text-slate-700">•</span>
          <span className="text-amber-400 font-mono text-[11px]">AIR PRESSURE: 1014 hPa</span>
        </div>

        <div className="flex items-center space-x-3">
          <label className="text-[11px] font-mono text-slate-400">SEASON:</label>
          <select
            value={selectedSeason}
            onChange={(e) => setSelectedSeason(Number(e.target.value))}
            className="bg-[#0f121a] text-red-400 font-mono text-xs border border-red-500/30 rounded px-2 py-0.5 focus:outline-none focus:ring-1 focus:ring-red-500 cursor-pointer"
          >
            <option value={2026}>2026</option>
            <option value={2025}>2025</option>
            <option value={2024}>2024</option>
            <option value={2023}>2023</option>
          </select>
        </div>
      </div>

      {/* Main Nav Header */}
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <div
          onClick={() => setActiveTab('dashboard')}
          className="flex items-center space-x-3 cursor-pointer group"
        >
          <div className="relative w-9 h-9 rounded-lg bg-gradient-to-tr from-red-600 to-red-500 flex items-center justify-center shadow-lg shadow-red-600/30 group-hover:scale-105 transition-transform">
            <Radio className="w-5 h-5 text-white animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="font-extrabold text-xl tracking-wider text-white font-mono">
                F1<span className="text-red-500">VISION</span>
              </span>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-red-950 text-red-400 border border-red-800 font-mono font-bold">
                PRO
              </span>
            </div>
            <p className="text-[10px] text-slate-400 tracking-widest font-mono uppercase">
              TELEMETRY & AI ANALYTICS
            </p>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="hidden lg:flex items-center space-x-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-red-600/20 text-red-400 border border-red-500/40 shadow-sm shadow-red-500/10'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-red-400' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center space-x-2">
          {/* Audio Sound Toggle */}
          <button
            onClick={toggleAudio}
            title={audioPlaying ? 'Mute Engine Simulation Sound' : 'Enable F1 V6 Hybrid Engine Ambient Audio'}
            className={`p-2 rounded-lg border transition-all ${
              audioPlaying
                ? 'bg-red-600/20 text-red-400 border-red-500/50 shadow-md shadow-red-500/20'
                : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
            }`}
          >
            {audioPlaying ? <Volume2 className="w-4 h-4 animate-bounce" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Quick Search */}
          <button
            onClick={onOpenSearch}
            className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 text-xs font-mono transition-all"
          >
            <Search className="w-3.5 h-3.5 text-slate-400" />
            <span className="hidden sm:inline">SEARCH DRIVERS / TRACKS</span>
            <kbd className="hidden sm:inline-block px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 text-[10px]">
              ⌘K
            </kbd>
          </button>
        </div>
      </div>

      {/* Mobile Tab Bar */}
      <div className="lg:hidden flex items-center overflow-x-auto no-scrollbar border-t border-slate-800/60 px-2 py-1.5 bg-slate-950/90">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center space-x-1.5 px-3 py-1 rounded-md text-xs whitespace-nowrap mr-1 ${
                isActive ? 'bg-red-600 text-white font-medium' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
};
