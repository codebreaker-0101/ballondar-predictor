'use client';

import { useState } from 'react';
import { Trophy, Search, ArrowRight, Star, Goal, Activity } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    playerName: '',
    goals: '',
    assists: '',
    matches: '',
    trophies: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams({
      name: formData.playerName,
      goals: formData.goals,
      assists: formData.assists,
      matches: formData.matches,
      trophies: formData.trophies,
    });
    router.push(`/results?${params.toString()}`);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-[#d4af37]/30">
      {/* Header */}
      <header className="border-b border-[#d4af37]/20 py-6 px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-full bg-gradient-to-br from-[#d4af37] to-[#b8860b]">
              <Trophy className="w-6 h-6 text-black" />
            </div>
            <h1 className="text-2xl font-bold tracking-tighter gold-text">
              BALLON D'OR PREDICTOR
            </h1>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-6xl font-black mb-4 tracking-tight">
            PREDICT THE <span className="gold-text">NEXT LEGEND</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Enter the season statistics to analyze the probability of winning the most prestigious individual award in football.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8 bg-[#111] p-8 rounded-2xl border border-[#d4af37]/10 shadow-2xl shadow-[#d4af37]/5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-[#d4af37] uppercase tracking-widest">Player Name</label>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  required
                  type="text"
                  placeholder="e.g. Erling Haaland"
                  className="w-full bg-black border border-[#d4af37]/20 rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:border-[#d4af37] transition-colors"
                  value={formData.playerName}
                  onChange={(e) => setFormData({ ...formData, playerName: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-[#d4af37] uppercase tracking-widest flex items-center gap-2">
                <Goal className="w-4 h-4" /> Goals
              </label>
              <input
                required
                type="number"
                placeholder="0"
                className="w-full bg-black border border-[#d4af37]/20 rounded-xl py-4 px-4 focus:outline-none focus:border-[#d4af37] transition-colors"
                value={formData.goals}
                onChange={(e) => setFormData({ ...formData, goals: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-[#d4af37] uppercase tracking-widest flex items-center gap-2">
                <Star className="w-4 h-4" /> Assists
              </label>
              <input
                required
                type="number"
                placeholder="0"
                className="w-full bg-black border border-[#d4af37]/20 rounded-xl py-4 px-4 focus:outline-none focus:border-[#d4af37] transition-colors"
                value={formData.assists}
                onChange={(e) => setFormData({ ...formData, assists: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-[#d4af37] uppercase tracking-widest flex items-center gap-2">
                <Activity className="w-4 h-4" /> Matches Played
              </label>
              <input
                required
                type="number"
                placeholder="0"
                className="w-full bg-black border border-[#d4af37]/20 rounded-xl py-4 px-4 focus:outline-none focus:border-[#d4af37] transition-colors"
                value={formData.matches}
                onChange={(e) => setFormData({ ...formData, matches: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-[#d4af37] uppercase tracking-widest flex items-center gap-2">
                <Trophy className="w-4 h-4" /> Major Trophies
              </label>
              <input
                required
                type="number"
                placeholder="0"
                className="w-full bg-black border border-[#d4af37]/20 rounded-xl py-4 px-4 focus:outline-none focus:border-[#d4af37] transition-colors"
                value={formData.trophies}
                onChange={(e) => setFormData({ ...formData, trophies: e.target.value })}
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full gold-gradient text-black font-bold py-5 rounded-xl flex items-center justify-center gap-2 hover:opacity-90 transition-opacity group"
          >
            ANALYZE PERFORMANCE
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>
      </main>

      {/* Background Watermark */}
      <div className="fixed bottom-[-10%] right-[-5%] opacity-[0.03] pointer-events-none select-none">
        <Trophy className="w-[600px] h-[600px]" />
      </div>
    </div>
  );
}
