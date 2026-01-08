
import React, { useState, useEffect } from 'react';
import { MOCK_HUB_PLAYERS } from '../constants';
import { PlayerStats } from '../types';
import { getPlayerPerformanceInsights } from '../services/geminiService';

const Portal: React.FC = () => {
  const [activeGame, setActiveGame] = useState<'selection' | 'CS2' | 'Valorant'>('selection');
  const [selectedPlayer, setSelectedPlayer] = useState<PlayerStats | null>(null);
  const [aiInsight, setAiInsight] = useState<string>('');
  const [isLoadingInsight, setIsLoadingInsight] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Handle auto-select first player when game is picked
  useEffect(() => {
    if (activeGame !== 'selection') {
      const gamePlayers = MOCK_HUB_PLAYERS.filter(p => p.game === activeGame);
      if (gamePlayers.length > 0) {
        setSelectedPlayer(gamePlayers[0]);
      }
    }
  }, [activeGame]);

  useEffect(() => {
    if (selectedPlayer) {
      setIsLoadingInsight(true);
      getPlayerPerformanceInsights(selectedPlayer).then(insight => {
        setAiInsight(insight);
        setIsLoadingInsight(false);
      });
    }
  }, [selectedPlayer]);

  const filteredPlayers = MOCK_HUB_PLAYERS.filter(p => 
    p.game === activeGame && p.nickname.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (activeGame === 'selection') {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-poly relative overflow-hidden">
        {/* Background pulses */}
        <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-orange-600/10 blur-[150px] rounded-full"></div>
        <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-red-600/10 blur-[150px] rounded-full"></div>

        <div className="max-w-6xl w-full text-center relative z-10">
           <h2 className="text-5xl md:text-8xl font-orbitron font-black uppercase mb-20 tracking-tighter">
             SELECT <span className="text-orange-600">PROTOCOL</span>
           </h2>
           <div className="grid md:grid-cols-2 gap-12">
             {/* CS2 Portal Entry */}
             <div 
               onClick={() => setActiveGame('CS2')}
               className="group relative cursor-pointer glass-heavy p-12 overflow-hidden border-b-8 border-b-orange-600 transition-all hover:-translate-y-4 hover:bg-orange-600/5"
             >
                <div className="absolute top-0 right-0 p-8 opacity-5 text-9xl font-black italic">CS2</div>
                <div className="relative z-10">
                   <img src="https://static.wikia.nocookie.net/logopedia/images/4/4b/Counter-Strike_2_icon.png" className="w-32 h-32 mx-auto mb-10 filter grayscale group-hover:grayscale-0 transition-all" alt="CS2" />
                   <h3 className="text-4xl font-orbitron font-black uppercase group-hover:text-orange-600 transition-colors">COUNTER-STRIKE 2</h3>
                   <p className="text-zinc-500 font-bold uppercase tracking-widest text-xs mt-4">Faceit Hub Integration</p>
                </div>
             </div>

             {/* Valorant Portal Entry */}
             <div 
               onClick={() => setActiveGame('Valorant')}
               className="group relative cursor-pointer glass-heavy p-12 overflow-hidden border-b-8 border-b-red-600 transition-all hover:-translate-y-4 hover:bg-red-600/5"
             >
                <div className="absolute top-0 right-0 p-8 opacity-5 text-9xl font-black italic">VAL</div>
                <div className="relative z-10">
                   <img src="https://vgraphs.com/images/valorant-logo.png" className="w-32 h-32 mx-auto mb-10 filter grayscale group-hover:grayscale-0 transition-all" alt="Valorant" />
                   <h3 className="text-4xl font-orbitron font-black uppercase group-hover:text-red-600 transition-colors">VALORANT</h3>
                   <p className="text-zinc-500 font-bold uppercase tracking-widest text-xs mt-4">Regional Scout Dossier</p>
                </div>
             </div>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-20 min-h-screen bg-[#080808] relative">
      <div className="max-w-[1700px] mx-auto px-6 relative z-10">
        
        {/* SUB-HEADER */}
        <div className="flex items-center justify-between mb-12 border-b border-white/5 pb-8">
           <div className="flex items-center space-x-6">
              <button 
                onClick={() => setActiveGame('selection')}
                className="w-12 h-12 glass flex items-center justify-center text-zinc-500 hover:text-white hover:border-orange-600/50 transition-all"
              >
                 <i className="fa-solid fa-arrow-left"></i>
              </button>
              <div>
                 <h1 className="text-5xl font-orbitron font-black uppercase tracking-tighter">
                   {activeGame} <span className={activeGame === 'CS2' ? 'text-orange-600' : 'text-red-600'}>DATABASE</span>
                 </h1>
                 <p className="text-zinc-600 font-black uppercase text-[10px] tracking-widest mt-1">Verified Professional Signal Tracking</p>
              </div>
           </div>
           
           <div className="flex space-x-4">
              <div className="bg-zinc-950 border border-white/10 flex items-center px-6 py-3">
                 <i className="fa-solid fa-magnifying-glass text-zinc-700 mr-4"></i>
                 <input 
                   type="text" 
                   placeholder="SEARCH TALENT..." 
                   className="bg-transparent outline-none font-black text-[10px] tracking-widest text-white uppercase"
                   value={searchQuery}
                   onChange={(e) => setSearchQuery(e.target.value)}
                 />
              </div>
           </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          
          {/* PLAYER LIST */}
          <div className="lg:col-span-3 space-y-3">
             <h4 className="text-[9px] font-black text-zinc-700 uppercase tracking-widest mb-6">Classified Personnel</h4>
             {filteredPlayers.map(p => (
               <div 
                 key={p.id}
                 onClick={() => setSelectedPlayer(p)}
                 className={`p-4 cursor-pointer border-l-4 transition-all ${selectedPlayer?.id === p.id ? 'bg-white/5 border-orange-600' : 'bg-transparent border-transparent hover:bg-white/5'}`}
               >
                  <div className="flex items-center space-x-4">
                     <div className="relative">
                        <img src={p.avatar} className="w-12 h-12 object-cover grayscale" />
                        <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-black text-white ${p.game === 'CS2' ? 'bg-orange-600' : 'bg-red-600'}`}>
                           {p.faceitLevel || 'IM'}
                        </div>
                     </div>
                     <div className="flex-1 min-w-0">
                        <p className="font-black text-white uppercase text-sm">{p.nickname}</p>
                        <p className="text-[9px] font-mono text-zinc-500 uppercase">{p.role} • LVL 10</p>
                     </div>
                  </div>
               </div>
             ))}
          </div>

          {/* MAIN VIEW - FACEIT CLONE STYLE */}
          <div className="lg:col-span-9">
             {selectedPlayer ? (
               <div className="grid xl:grid-cols-3 gap-8">
                  {/* Stats Main */}
                  <div className="xl:col-span-2 space-y-8">
                     <div className="glass-heavy p-10 relative overflow-hidden bg-gradient-to-br from-zinc-900 to-black">
                        <div className="absolute top-0 right-0 p-10 opacity-5 text-9xl font-black italic">#{selectedPlayer.rank}</div>
                        
                        <div className="flex items-start space-x-10 mb-12">
                           <div className="relative group">
                              <img src={selectedPlayer.avatar} className="w-40 h-40 border-4 border-zinc-800 object-cover grayscale group-hover:grayscale-0 transition-all" />
                              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-orange-600 text-black font-black text-[10px] uppercase">LEVEL 10</div>
                           </div>
                           <div className="flex-1">
                              <h2 className="text-7xl font-orbitron font-black uppercase glow-text-orange mb-2">{selectedPlayer.nickname}</h2>
                              <div className="flex items-center space-x-6 mb-8 text-zinc-400 font-bold text-xs">
                                 <span className="flex items-center"><i className="fa-solid fa-earth-africa mr-2"></i> ALGERIA</span>
                                 <span className="flex items-center"><i className="fa-solid fa-shield-halved mr-2"></i> FDZ HUB ELITE</span>
                              </div>
                              <div className="flex flex-wrap gap-2">
                                 {selectedPlayer.achievements.map((a, i) => (
                                   <span key={i} className="px-3 py-1 border border-orange-600/30 text-orange-600 font-black text-[8px] uppercase">{a}</span>
                                 ))}
                              </div>
                           </div>
                        </div>

                        {/* FACEIT Stats Strip */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                           <div className="bg-black/50 p-6 border-b-2 border-orange-600">
                              <p className="text-[9px] font-black text-zinc-600 uppercase mb-2">ELO</p>
                              <p className="text-3xl font-orbitron font-black text-white">{selectedPlayer.elo}</p>
                           </div>
                           <div className="bg-black/50 p-6 border-b-2 border-white/10">
                              <p className="text-[9px] font-black text-zinc-600 uppercase mb-2">K/D RATIO</p>
                              <p className="text-3xl font-orbitron font-black text-green-500">{selectedPlayer.kd}</p>
                           </div>
                           <div className="bg-black/50 p-6 border-b-2 border-white/10">
                              <p className="text-[9px] font-black text-zinc-600 uppercase mb-2">WIN RATE</p>
                              <p className="text-3xl font-orbitron font-black text-white">{selectedPlayer.winRate}</p>
                           </div>
                           <div className="bg-black/50 p-6 border-b-2 border-white/10">
                              <p className="text-[9px] font-black text-zinc-600 uppercase mb-2">HEADSHOT %</p>
                              <p className="text-3xl font-orbitron font-black text-white">{selectedPlayer.headshotRate}</p>
                           </div>
                        </div>
                     </div>

                     {/* Match History - Faceit Style */}
                     <div className="glass-heavy p-10">
                        <div className="flex justify-between items-center mb-10 border-b border-white/5 pb-6">
                           <h4 className="text-[10px] font-black uppercase tracking-widest text-zinc-500">RECENT ENGAGEMENTS</h4>
                           <div className="flex space-x-8 text-[9px] font-black uppercase">
                              <span className="text-green-500">WINS: 14</span>
                              <span className="text-red-500">LOSSES: 6</span>
                           </div>
                        </div>
                        <div className="space-y-4">
                           {selectedPlayer.history.map((m, i) => (
                             <div key={i} className="flex items-center justify-between p-6 bg-zinc-950/50 border border-white/5 hover:border-orange-600/30 transition-all">
                                <div className="flex items-center space-x-8">
                                   <div className={`w-1 h-12 ${m.result === 'Win' ? 'bg-green-500' : 'bg-red-500'}`}></div>
                                   <div className="w-16 h-10 bg-zinc-900 overflow-hidden">
                                      <img src={`https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=100&auto=format&fit=crop`} className="w-full h-full object-cover grayscale" />
                                   </div>
                                   <div>
                                      <p className="text-sm font-black text-white uppercase">{m.map}</p>
                                      <p className="text-[9px] font-mono text-zinc-600 uppercase">Opponent: {m.opponent}</p>
                                   </div>
                                </div>
                                <div className="flex items-center space-x-12">
                                   <div className="text-center">
                                      <p className="text-xs font-black text-white">{m.kills} / {m.deaths}</p>
                                      <p className="text-[8px] font-black text-zinc-600 uppercase">K / D</p>
                                   </div>
                                   <div className="text-right">
                                      <p className={`text-xl font-orbitron font-black ${m.result === 'Win' ? 'text-green-500' : 'text-red-500'}`}>{m.score}</p>
                                      <p className="text-[8px] font-black text-zinc-700 uppercase">{m.date}</p>
                                   </div>
                                </div>
                             </div>
                           ))}
                        </div>
                     </div>
                  </div>

                  {/* Scouting Column */}
                  <div className="space-y-8">
                     <div className="glass-heavy p-8 border-t-2 border-orange-600">
                        <h5 className="text-[10px] font-black text-zinc-500 uppercase mb-8">TACTICAL INTEL</h5>
                        <div className="space-y-8">
                           {[
                             { label: 'ADR (AVG DMG)', val: selectedPlayer.adr, target: 100 },
                             { label: 'IMPACT RATING', val: selectedPlayer.impactRating, target: 1.5 },
                             { label: 'CLUTCH RATE', val: '64%', target: 100 },
                             { label: 'ENTRY SUCCESS', val: '58%', target: 100 }
                           ].map(intel => (
                             <div key={intel.label}>
                                <div className="flex justify-between text-[9px] font-black uppercase mb-2">
                                   <span className="text-zinc-600">{intel.label}</span>
                                   <span className="text-white">{intel.val}</span>
                                </div>
                                <div className="w-full h-1 bg-zinc-900">
                                   <div className="h-full bg-orange-600 w-3/4"></div>
                                </div>
                             </div>
                           ))}
                        </div>
                     </div>

                     <div className="glass-heavy p-8 bg-orange-600/5 border border-orange-600/20">
                        <h5 className="text-[9px] font-black text-orange-600 uppercase mb-6 flex items-center">
                           <i className="fa-solid fa-microchip mr-2"></i> AI SCOUT SUMMARY
                        </h5>
                        {isLoadingInsight ? (
                          <div className="flex space-x-2"><div className="w-1 h-1 bg-orange-600 rounded-full animate-bounce"></div><div className="w-1 h-1 bg-orange-600 rounded-full animate-bounce delay-75"></div></div>
                        ) : (
                          <p className="text-xs text-zinc-400 italic leading-relaxed font-medium">"{aiInsight}"</p>
                        )}
                     </div>

                     {/* Specific Game Meta */}
                     {activeGame === 'CS2' ? (
                       <div className="glass-heavy p-8 bg-zinc-950/50">
                          <h5 className="text-[9px] font-black text-zinc-500 uppercase mb-6">MULTI-KILL RECORD</h5>
                          <div className="grid grid-cols-3 gap-4 text-center">
                             <div><p className="text-xl font-black">{selectedPlayer.tripleKills}</p><p className="text-[8px] text-zinc-600 uppercase font-black">3K</p></div>
                             <div><p className="text-xl font-black">{selectedPlayer.quadKills}</p><p className="text-[8px] text-zinc-600 uppercase font-black">4K</p></div>
                             <div><p className="text-xl font-black text-orange-600">{selectedPlayer.pentaKills}</p><p className="text-[8px] text-orange-600 uppercase font-black">ACES</p></div>
                          </div>
                       </div>
                     ) : (
                       <div className="glass-heavy p-8 bg-zinc-950/50">
                          <h5 className="text-[9px] font-black text-zinc-500 uppercase mb-6">AGENT MASTERY</h5>
                          <div className="flex flex-wrap gap-2">
                             {selectedPlayer.favoriteAgents?.map(agent => (
                               <span key={agent} className="px-3 py-1 bg-red-600 text-black font-black text-[9px] uppercase tracking-widest">{agent}</span>
                             ))}
                          </div>
                       </div>
                     )}
                  </div>
               </div>
             ) : (
               <div className="h-full flex flex-col items-center justify-center p-20 border border-dashed border-white/10">
                  <i className="fa-solid fa-id-badge text-6xl text-zinc-800 mb-8"></i>
                  <p className="text-zinc-600 font-black uppercase text-xs tracking-widest">Select an agent for full signal decryption</p>
               </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Portal;
