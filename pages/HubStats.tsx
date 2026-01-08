
import React, { useState, useEffect } from 'react';
import { MOCK_HUB_PLAYERS } from '../constants';
import { PlayerStats } from '../types';
import { getPlayerPerformanceInsights } from '../services/geminiService';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const HubStats: React.FC = () => {
  const [selectedPlayer, setSelectedPlayer] = useState<PlayerStats | null>(null);
  const [aiInsight, setAiInsight] = useState<string>('');
  const [isLoadingInsight, setIsLoadingInsight] = useState(false);

  const fetchInsight = async (player: PlayerStats) => {
    setIsLoadingInsight(true);
    const insight = await getPlayerPerformanceInsights(player);
    setAiInsight(insight);
    setIsLoadingInsight(false);
  };

  useEffect(() => {
    if (selectedPlayer) {
      fetchInsight(selectedPlayer);
    }
  }, [selectedPlayer]);

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-6">
      <div className="grid lg:grid-cols-3 gap-12">
        {/* Leaderboard Column */}
        <div className="lg:col-span-2">
          <header className="mb-10">
            <h1 className="text-4xl font-orbitron font-black mb-4 uppercase">Private Hub <span className="text-red-600">Leaderboard</span></h1>
            <p className="text-gray-500">Live rankings based on Faceit API integration for FDZ Elite members.</p>
          </header>

          <div className="overflow-x-auto">
            <table className="w-full border-separate border-spacing-y-3">
              <thead>
                <tr className="text-zinc-500 text-xs font-bold uppercase tracking-widest text-left">
                  <th className="px-6 py-4">Rank</th>
                  <th className="px-6 py-4">Player</th>
                  <th className="px-6 py-4">ELO</th>
                  <th className="px-6 py-4">K/D</th>
                  <th className="px-6 py-4">Win %</th>
                  <th className="px-6 py-4">Action</th>
                </tr>
              </thead>
              <tbody>
                {MOCK_HUB_PLAYERS.map((player) => (
                  <tr 
                    key={player.id} 
                    className={`group bg-zinc-900 border border-white/5 hover:border-red-600/30 transition-all cursor-pointer ${selectedPlayer?.id === player.id ? 'border-red-600 ring-1 ring-red-600/50' : ''}`}
                    onClick={() => setSelectedPlayer(player)}
                  >
                    <td className="px-6 py-4 font-orbitron font-bold text-xl text-zinc-600 group-hover:text-red-500">#{player.rank}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-4">
                        <img src={player.avatar} alt={player.nickname} className="w-10 h-10 rounded-lg object-cover" />
                        <span className="font-bold text-lg">{player.nickname}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-bold">{player.elo}</td>
                    <td className="px-6 py-4 text-green-400 font-bold">{player.kd}</td>
                    <td className="px-6 py-4">{player.winRate}</td>
                    <td className="px-6 py-4">
                      <button className="text-xs font-bold text-red-500 hover:underline">DETAILS</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-12 p-8 bg-zinc-900 rounded-2xl border border-white/5">
            <h3 className="text-xl font-orbitron font-bold mb-8">ELO DISTRIBUTION</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={MOCK_HUB_PLAYERS}>
                  <XAxis dataKey="nickname" stroke="#52525b" />
                  <YAxis stroke="#52525b" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#18181b', border: '1px solid rgba(255,255,255,0.1)' }}
                    itemStyle={{ color: '#ef4444' }}
                  />
                  <Bar dataKey="elo" radius={[4, 4, 0, 0]}>
                    {MOCK_HUB_PLAYERS.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 0 ? '#ef4444' : '#3f3f46'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Player Detail / AI Section */}
        <div className="lg:col-span-1">
          {selectedPlayer ? (
            <div className="sticky top-32 bg-zinc-900 rounded-3xl border border-white/5 p-8 shadow-2xl overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/10 blur-3xl rounded-full"></div>
              
              <div className="relative text-center mb-8">
                <img src={selectedPlayer.avatar} alt={selectedPlayer.nickname} className="w-24 h-24 rounded-2xl mx-auto mb-4 border-2 border-red-600 p-1 object-cover" />
                <h2 className="text-2xl font-orbitron font-bold uppercase">{selectedPlayer.nickname}</h2>
                <p className="text-red-500 font-bold text-xs tracking-widest uppercase">Elite Competitive Player</p>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-black/40 p-4 rounded-xl text-center">
                  <p className="text-[10px] text-zinc-500 uppercase font-black mb-1">K/D Ratio</p>
                  <p className="text-xl font-bold">{selectedPlayer.kd}</p>
                </div>
                <div className="bg-black/40 p-4 rounded-xl text-center">
                  <p className="text-[10px] text-zinc-500 uppercase font-black mb-1">HS %</p>
                  <p className="text-xl font-bold">{selectedPlayer.headshotRate}</p>
                </div>
                <div className="bg-black/40 p-4 rounded-xl text-center">
                  <p className="text-[10px] text-zinc-500 uppercase font-black mb-1">Avg Kills</p>
                  <p className="text-xl font-bold">{selectedPlayer.avgKills}</p>
                </div>
                <div className="bg-black/40 p-4 rounded-xl text-center">
                  <p className="text-[10px] text-zinc-500 uppercase font-black mb-1">Matches</p>
                  <p className="text-xl font-bold">{selectedPlayer.matchesPlayed}</p>
                </div>
              </div>

              <div className="bg-red-600/5 border border-red-600/20 p-6 rounded-2xl">
                <div className="flex items-center space-x-2 mb-4">
                  <i className="fa-solid fa-robot text-red-500"></i>
                  <span className="text-xs font-black text-red-500 uppercase tracking-widest">AI Scouting Insight</span>
                </div>
                {isLoadingInsight ? (
                  <div className="flex items-center space-x-2 animate-pulse">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  </div>
                ) : (
                  <p className="text-sm text-zinc-300 leading-relaxed italic">
                    "{aiInsight}"
                  </p>
                )}
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-center p-8 border border-dashed border-white/10 rounded-3xl">
              <i className="fa-solid fa-id-card text-5xl text-zinc-800 mb-6"></i>
              <h3 className="text-lg font-bold text-zinc-500 uppercase">Select a player <br /> to see deep analytics</h3>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HubStats;
