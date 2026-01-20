'use client';

import { Trophy, ArrowLeft, Share2, Download } from 'lucide-react';
import Link from 'next/link';

export default function Results() {
  // Mock data for now
  const player = {
    name: "Erling Haaland",
    stats: {
      goals: 52,
      assists: 9,
      matches: 53,
      trophies: 3
    },
    probability: 85
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <header className="border-b border-[#d4af37]/20 py-6 px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-gray-400 hover:text-[#d4af37] transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Input</span>
          </Link>
          <div className="flex items-center gap-3">
            <Trophy className="w-6 h-6 text-[#d4af37]" />
            <h1 className="text-xl font-bold gold-text">ANALYSIS REPORT</h1>
          </div>
          <div className="flex gap-4">
            <button className="p-2 rounded-full border border-[#d4af37]/20 hover:bg-[#d4af37]/10 transition-colors">
              <Share2 className="w-5 h-5 text-[#d4af37]" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Player Card */}
          <div className="lg:col-span-1">
            <div className="bg-[#111] rounded-3xl border border-[#d4af37]/30 overflow-hidden relative group">
              <div className="aspect-[3/4] bg-gradient-to-b from-[#1a1a1a] to-black relative">
                {/* Placeholder for player image */}
                <div className="absolute inset-0 flex items-center justify-center opacity-20">
                  <Trophy className="w-32 h-32 text-[#d4af37]" />
                </div>
                
                <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black via-black/80 to-transparent">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="h-px w-8 bg-[#d4af37]"></div>
                    <span className="text-[#d4af37] text-xs font-bold tracking-[0.2em] uppercase">Elite Candidate</span>
                  </div>
                  <h2 className="text-3xl font-black tracking-tight mb-1">{player.name}</h2>
                  <p className="text-gray-400 font-medium">Manchester City / Norway</p>
                </div>
              </div>
              
              <div className="p-8 space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-black/50 p-4 rounded-xl border border-[#d4af37]/10">
                    <p className="text-xs text-gray-500 uppercase mb-1">Goals</p>
                    <p className="text-2xl font-bold text-[#d4af37]">{player.stats.goals}</p>
                  </div>
                  <div className="bg-black/50 p-4 rounded-xl border border-[#d4af37]/10">
                    <p className="text-xs text-gray-500 uppercase mb-1">Assists</p>
                    <p className="text-2xl font-bold text-[#d4af37]">{player.stats.assists}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Analysis Section */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-[#111] p-8 rounded-3xl border border-[#d4af37]/10">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-2xl font-bold mb-1">Prediction Score</h3>
                  <p className="text-gray-400">Based on historical Ballon d'Or winning metrics</p>
                </div>
                <div className="text-right">
                  <span className="text-5xl font-black gold-text">{player.probability}%</span>
                  <p className="text-xs text-[#d4af37] font-bold tracking-widest mt-1 uppercase">Win Probability</p>
                </div>
              </div>
              
              {/* Chart Placeholder */}
              <div className="aspect-video bg-black/40 rounded-2xl border border-[#d4af37]/5 flex items-center justify-center">
                <p className="text-gray-600 italic">Chart visualization will be implemented in the next step</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-[#111] p-6 rounded-2xl border border-[#d4af37]/10">
                <h4 className="font-bold mb-4 flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-[#d4af37]" /> Key Strengths
                </h4>
                <ul className="space-y-3 text-sm text-gray-400">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#d4af37]"></div>
                    Exceptional goal-to-game ratio
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#d4af37]"></div>
                    Major domestic and continental success
                  </li>
                </ul>
              </div>
              <div className="bg-[#111] p-6 rounded-2xl border border-[#d4af37]/10">
                <h4 className="font-bold mb-4 flex items-center gap-2">
                  <Download className="w-4 h-4 text-[#d4af37]" /> Next Steps
                </h4>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Maintain current performance levels in international competitions to solidify the top spot.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
