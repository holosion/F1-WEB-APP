import React from 'react';
import { motion } from 'motion/react';
import { F1_TEAMS } from '../data/teamsData.js';
import { TeamCard } from './TeamCard.js';
import { Trophy, Shield, Sparkles, Flag } from 'lucide-react';

interface TeamsSectionProps {
  onSelectTeam: (teamId: string) => void;
}

export const TeamsSection: React.FC<TeamsSectionProps> = ({ onSelectTeam }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } }
  };

  return (
    <section className="relative space-y-6 pt-4 pb-8">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800/80 pb-4">
        <div className="space-y-2 text-left">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-red-600/10 border border-red-500/30 text-red-400 font-mono text-xs font-bold uppercase tracking-wider">
            <Flag className="w-3.5 h-3.5" />
            <span>2026 WORLD CONSTRUCTORS GRID</span>
          </div>

          <h2 className="text-3xl md:text-4xl font-black font-mono tracking-tight text-white uppercase flex items-center gap-3">
            <span>Formula One Teams</span>
            <span className="text-xs font-mono px-2.5 py-1 rounded-lg bg-red-600 text-white font-bold align-middle">
              {F1_TEAMS.length} TEAMS
            </span>
          </h2>

          <p className="text-slate-400 text-xs md:text-sm font-sans max-w-2xl">
            Explore the official Formula One constructors grid, technical specifications, power unit suppliers, and championship legacy.
          </p>
        </div>
      </div>

      {/* Grid Container: Desktop 5 cards, Tablet 2-3 cards, Mobile 1 card */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5"
      >
        {F1_TEAMS.map((team) => (
          <motion.div key={team.id} variants={itemVariants}>
            <TeamCard team={team} onExplore={onSelectTeam} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};
