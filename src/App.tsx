import React, { useState, useEffect, useRef } from 'react';
import { Navbar } from './components/Navbar.js';
import { SearchModal } from './components/SearchModal.js';
import { Hero3DCar } from './components/Hero3DCar.js';
import { GlobeCircuits } from './components/GlobeCircuits.js';
import { Circuit3DExperience } from './components/Circuit3DExperience.js';
import { TelemetryDashboard } from './components/TelemetryDashboard.tsx';
import { RaceWeekendDashboard } from './components/RaceWeekendDashboard.js';
import { AIInsightsPanel } from './components/AIInsightsPanel.js';
import { DriverPage } from './components/DriverPage.js';
import { TeamPage } from './components/TeamPage.js';
import { StandingsView } from './components/StandingsView.js';
import { AdminPanel } from './components/AdminPanel.js';
import { TeamsSection } from './components/TeamsSection.js';
import { Driver, Constructor, Circuit, GrandPrix } from './types.js';
import { Flag, Trophy, Compass, ShieldAlert, Cpu, Sparkles, ChevronRight, BarChart3, Radio, ArrowUpRight } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedSeason, setSelectedSeason] = useState<number>(2025);
  const [audioPlaying, setAudioPlaying] = useState(false);

  // Data states
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [constructors, setConstructors] = useState<Constructor[]>([]);
  const [circuits, setCircuits] = useState<Circuit[]>([]);
  const [races, setRaces] = useState<GrandPrix[]>([]);
  const [selectedRaceId, setSelectedRaceId] = useState<string>('monaco_gp_2025');
  const [selectedDriverId, setSelectedDriverId] = useState<string>('verstappen');
  const [selectedTeamId, setSelectedTeamId] = useState<string>('red_bull');
  const [selectedCircuitId, setSelectedCircuitId] = useState<string>('monaco');

  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  // Load core data on mount
  useEffect(() => {
    async function loadInitialData() {
      try {
        const [dRes, cRes, circRes, rRes] = await Promise.all([
          fetch('/api/drivers'),
          fetch('/api/constructors'),
          fetch('/api/circuits'),
          fetch(`/api/races?season=${selectedSeason}`)
        ]);

        const [dData, cData, circData, rData] = await Promise.all([
          dRes.json(),
          cRes.json(),
          circRes.json(),
          rRes.json()
        ]);

        setDrivers(dData);
        setConstructors(cData);
        setCircuits(circData);
        setRaces(rData);
      } catch (err) {
        console.error('Error initializing F1 Vision data:', err);
      }
    }
    loadInitialData();
  }, [selectedSeason]);

  // Audio Engine Simulator toggle using Web Audio API Synthesizer
  const toggleAudio = () => {
    if (audioPlaying) {
      if (oscRef.current) {
        try {
          oscRef.current.stop();
        } catch (e) {}
      }
      setAudioPlaying(false);
    } else {
      try {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        const ctx = new AudioCtx();
        audioCtxRef.current = ctx;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        // Synthesizing high-pitched F1 V6 turbo hybrid rumble sound
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(140, ctx.currentTime);

        gain.gain.setValueAtTime(0.08, ctx.currentTime);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();

        oscRef.current = osc;
        gainRef.current = gain;
        setAudioPlaying(true);
      } catch (e) {
        console.error('Web Audio error:', e);
      }
    }
  };

  const activeCircuit = circuits.find(c => c.id === selectedCircuitId) || circuits[0];

  return (
    <div className="min-h-screen bg-[#06070a] text-slate-100 font-sans selection:bg-red-600 selection:text-white relative overflow-x-hidden f1-bg-grid">
      {/* Background Subtle Red Ambient Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />
      <div className="absolute top-1/3 right-10 w-80 h-80 bg-red-900/10 rounded-full blur-3xl pointer-events-none" />

      {/* Navigation Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenSearch={() => setSearchOpen(true)}
        audioPlaying={audioPlaying}
        toggleAudio={toggleAudio}
        selectedSeason={selectedSeason}
        setSelectedSeason={setSelectedSeason}
      />

      {/* Global Keyboard Shortcut Search Modal */}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectDriver={(id) => {
          setSelectedDriverId(id);
          setActiveTab('drivers');
        }}
        onSelectTeam={(id) => {
          setSelectedTeamId(id);
          setActiveTab('teams');
        }}
        onSelectCircuit={(id) => {
          setSelectedCircuitId(id);
          setActiveTab('3d-circuit');
        }}
      />

      {/* Main View Container */}
      <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        {/* VIEW 1: RACE HUB (HOMEPAGE DASHBOARD) */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8 animate-in fade-in duration-200">
            {/* Hero Section */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-6 text-left">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-red-600/10 border border-red-500/30 text-red-400 font-mono text-xs font-bold uppercase tracking-wider">
                  <Radio className="w-3.5 h-3.5 animate-pulse" />
                  <span>3D REAL-TIME TELEMETRY PLATFORM</span>
                </div>

                <h1 className="text-4xl md:text-5xl font-black font-mono tracking-tight text-white leading-none">
                  F1 VISION <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-500 to-amber-400">
                    ANALYTICS
                  </span>
                </h1>

                <p className="text-slate-300 text-sm leading-relaxed font-sans">
                  Immersive 3D Formula One intelligence portal powered by FastF1 telemetry engines, AI race insights, synchronized sector speed traces, and interactive circuit telemetry.
                </p>

                <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                  <button
                    onClick={() => setActiveTab('3d-circuit')}
                    className="px-5 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold flex items-center space-x-2 shadow-lg shadow-red-600/30 transition-all"
                  >
                    <span>LAUNCH 3D CIRCUIT</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => setActiveTab('telemetry')}
                    className="px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 font-bold flex items-center space-x-2 transition-all"
                  >
                    <span>TELEMETRY COMPARE</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Interactive 3D F1 Car Canvas */}
              <div className="lg:col-span-7">
                <Hero3DCar />
              </div>
            </div>

            {/* Formula One Teams Showcase Section */}
            <TeamsSection
              onSelectTeam={(id) => {
                setSelectedTeamId(id);
                setActiveTab('teams');
              }}
            />

            {/* 3D Global Circuits Globe & Race Weekend Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-5">
                <GlobeCircuits
                  circuits={circuits}
                  onSelectCircuit={(id) => {
                    setSelectedCircuitId(id);
                    setActiveTab('3d-circuit');
                  }}
                />
              </div>

              <div className="lg:col-span-7">
                <RaceWeekendDashboard
                  races={races}
                  selectedRaceId={selectedRaceId}
                  onSelectRace={setSelectedRaceId}
                />
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: TELEMETRY DASHBOARD */}
        {activeTab === 'telemetry' && (
          <div className="animate-in fade-in duration-200">
            <TelemetryDashboard drivers={drivers} audioPlaying={audioPlaying} />
          </div>
        )}

        {/* VIEW 3: 3D CIRCUIT EXPERIENCE */}
        {activeTab === '3d-circuit' && activeCircuit && (
          <div className="animate-in fade-in duration-200">
            <Circuit3DExperience circuit={activeCircuit} />
          </div>
        )}

        {/* VIEW 4: AI INSIGHTS */}
        {activeTab === 'ai-insights' && (
          <div className="animate-in fade-in duration-200">
            <AIInsightsPanel />
          </div>
        )}

        {/* VIEW 5: DRIVERS */}
        {activeTab === 'drivers' && (
          <div className="animate-in fade-in duration-200">
            <DriverPage
              drivers={drivers}
              selectedDriverId={selectedDriverId}
              onSelectDriver={setSelectedDriverId}
            />
          </div>
        )}

        {/* VIEW 6: CONSTRUCTORS */}
        {activeTab === 'teams' && (
          <div className="animate-in fade-in duration-200">
            <TeamPage
              constructors={constructors}
              drivers={drivers}
              selectedTeamId={selectedTeamId}
              onSelectTeam={setSelectedTeamId}
              onSelectDriver={(id) => {
                setSelectedDriverId(id);
                setActiveTab('drivers');
              }}
            />
          </div>
        )}

        {/* VIEW 7: STANDINGS */}
        {activeTab === 'standings' && (
          <div className="animate-in fade-in duration-200">
            <StandingsView />
          </div>
        )}

        {/* VIEW 8: ADMIN CONTROL PANEL */}
        {activeTab === 'admin' && (
          <div className="animate-in fade-in duration-200">
            <AdminPanel />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 mt-16 py-8 bg-slate-950 text-slate-500 font-mono text-xs">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <Radio className="w-4 h-4 text-red-500" />
            <span className="font-bold text-white">F1 VISION ANALYTICS</span>
            <span>— FASTF1 DATA INTELLIGENCE</span>
          </div>

          <p className="text-center md:text-right">
            Designed for Formula One enthusiasts, motorsport engineers, and data analysts.
          </p>
        </div>
      </footer>
    </div>
  );
}
