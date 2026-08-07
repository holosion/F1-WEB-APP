import React from 'react';
import { motion } from 'motion/react';
import { F1TeamItem } from '../data/teamsData.js';
import { ChevronRight, Trophy, Flag, Cpu, ShieldCheck } from 'lucide-react';

interface TeamCardProps {
  team: F1TeamItem;
  onExplore: (teamId: string) => void;
}

export const TeamCard: React.FC<TeamCardProps> = ({ team, onExplore }) => {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="group relative flex flex-col justify-between rounded-3xl bg-[#0a0d14]/85 backdrop-blur-xl border border-white/10 overflow-hidden p-5 shadow-xl transition-all hover:border-red-500/40 hover:shadow-2xl hover:shadow-red-950/30"
    >
      {/* Background Subtle Team Accent Gradient */}
      <div
        className="absolute top-0 right-0 w-36 h-36 rounded-full blur-3xl opacity-15 transition-opacity group-hover:opacity-30 pointer-events-none"
        style={{ backgroundColor: team.teamColor }}
      />

      {/* Top Header Row */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          {/* Team Badge with Color Dot */}
          <div className="flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-900/90 border border-slate-800">
            <span
              className="w-2.5 h-2.5 rounded-full shadow-sm"
              style={{ backgroundColor: team.teamColor }}
            />
            <span className="text-[10px] font-mono font-bold tracking-widest text-slate-300 uppercase">
              {team.id}
            </span>
          </div>

          {/* Championships badge */}
          {team.worldChampionships > 0 && (
            <div className="flex items-center space-x-1 text-amber-400 text-xs font-mono font-bold bg-amber-500/10 border border-amber-500/20 px-2.5 py-0.5 rounded-full">
              <Trophy className="w-3 h-3" />
              <span>{team.worldChampionships}x</span>
            </div>
          )}
        </div>

        {/* Team Car Image Frame */}
        <div className="relative w-full h-36 my-2 flex items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-b from-slate-950/40 via-[#06070a] to-[#090b10] p-2 border border-white/5">
          {/* Subtle reflection floor line */}
          <div
            className="absolute bottom-1 left-1/2 -translate-x-1/2 w-3/4 h-1 rounded-full opacity-30 blur-sm pointer-events-none"
            style={{ backgroundColor: team.teamColor }}
          />

          <motion.img
            src={team.carImage}
            alt={`${team.name} F1 Car`}
            loading="lazy"
            whileHover={{ scale: 1.08, x: 4 }}
            transition={{ duration: 0.4 }}
            className="w-full h-full object-contain filter drop-shadow-[0_10px_15px_rgba(0,0,0,0.8)] pointer-events-none"
          />
        </div>

        {/* Team Info */}
        <div className="mt-3 space-y-1 text-left">
          <h3 className="text-lg font-mono font-black text-white tracking-tight group-hover:text-red-400 transition-colors line-clamp-1">
            {team.name}
          </h3>

          <p className="text-xs text-slate-400 font-sans line-clamp-2 leading-relaxed h-9">
            {team.description}
          </p>
        </div>
      </div>

      {/* Footer / Specs & Button */}
      <div className="mt-4 pt-3 border-t border-slate-800/80 space-y-3">
        {/* Specs snippet */}
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span className="truncate max-w-[120px]">
            PU: <strong className="text-slate-200">{team.powerUnit.split(' ')[0]}</strong>
          </span>
          <span>
            WINS: <strong className="text-emerald-400">{team.raceWins}</strong>
          </span>
        </div>

        {/* Explore Team Button */}
        <button
          onClick={() => onExplore(team.id)}
          className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-red-600 text-slate-200 hover:text-white font-mono text-xs font-bold flex items-center justify-center space-x-2 border border-slate-800 hover:border-red-500 shadow-md transition-all group/btn"
        >
          <span>EXPLORE TEAM</span>
          <ChevronRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
        </button>
      </div>
    </motion.div>
  );
};
