
import React, { useState, useEffect } from 'react';
import { MOCK_SPONSOR_LEADS, DEFAULT_BANNER, MOCK_RECENT_TOURNAMENTS, ROADMAP as INITIAL_ROADMAP, PARTNERS as INITIAL_PARTNERS, SITE_CONFIG, MOCK_HUB_PLAYERS as INITIAL_PLAYERS } from '../constants';
import { Tournament, SponsorLead, BannerConfig, DZPLMetric, RoadmapItem, Partner, SiteConfig, PlayerStats } from '../types';

const Admin: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'content' | 'config' | 'dzpl' | 'roadmap' | 'players' | 'partners' | 'sponsors'>('content');
  const [recentTournaments, setRecentTournaments] = useState<Tournament[]>(MOCK_RECENT_TOURNAMENTS);
  const [partners, setPartners] = useState<Partner[]>(INITIAL_PARTNERS.map((p, i) => ({ ...p, id: `p${i}` })));
  const [sponsors, setSponsors] = useState<SponsorLead[]>(MOCK_SPONSOR_LEADS);
  const [roadmap, setRoadmap] = useState<RoadmapItem[]>(INITIAL_ROADMAP);
  const [players, setPlayers] = useState<PlayerStats[]>(INITIAL_PLAYERS);
  const [banner, setBanner] = useState<BannerConfig>(DEFAULT_BANNER);
  const [config, setConfig] = useState<SiteConfig>(SITE_CONFIG);
  const [saveStatus, setSaveStatus] = useState<string>('');

  useEffect(() => {
    const savedRoadmap = localStorage.getItem('fdz_roadmap');
    const savedBanner = localStorage.getItem('fdz_banner');
    const savedRecent = localStorage.getItem('fdz_recent');
    const savedPartners = localStorage.getItem('fdz_partners');
    const savedConfig = localStorage.getItem('fdz_site_config');
    const savedPlayers = localStorage.getItem('fdz_players');

    if (savedRoadmap) setRoadmap(JSON.parse(savedRoadmap));
    if (savedBanner) setBanner(JSON.parse(savedBanner));
    if (savedRecent) setRecentTournaments(JSON.parse(savedRecent));
    if (savedPartners) setPartners(JSON.parse(savedPartners));
    if (savedConfig) setConfig(JSON.parse(savedConfig));
    if (savedPlayers) setPlayers(JSON.parse(savedPlayers));
  }, []);

  const handleSaveAll = () => {
    localStorage.setItem('fdz_roadmap', JSON.stringify(roadmap));
    localStorage.setItem('fdz_banner', JSON.stringify(banner));
    localStorage.setItem('fdz_recent', JSON.stringify(recentTournaments));
    localStorage.setItem('fdz_partners', JSON.stringify(partners));
    localStorage.setItem('fdz_site_config', JSON.stringify(config));
    localStorage.setItem('fdz_players', JSON.stringify(players));
    
    setSaveStatus('CENTRAL HUB SYNCHRONIZED');
    setTimeout(() => setSaveStatus(''), 3000);
  };

  const updateMetric = (game: 'cs2' | 'valorant', idx: number, field: keyof DZPLMetric, val: string) => {
    const newConfig = { ...config };
    if (game === 'cs2') newConfig.cs2Metrics[idx] = { ...newConfig.cs2Metrics[idx], [field]: val };
    else newConfig.valorantMetrics[idx] = { ...newConfig.valorantMetrics[idx], [field]: val };
    setConfig(newConfig);
  };

  return (
    <div className="pt-32 pb-20 bg-poly min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
           <div>
              <h1 className="text-5xl font-orbitron font-black uppercase mb-4 tracking-tighter">BETA <span className="text-orange-600">COMMAND</span></h1>
              <p className="text-zinc-500 font-bold uppercase tracking-widest text-[10px]">Secure Hub Access Protocol Active</p>
           </div>
           
           <div className="flex flex-col items-end space-y-4">
              {saveStatus && <span className="text-[10px] font-black text-orange-500 animate-pulse uppercase tracking-[0.3em]">{saveStatus}</span>}
              <div className="flex flex-wrap gap-2 bg-zinc-900 p-1.5 rounded-2xl border border-white/5">
                {(['content', 'config', 'dzpl', 'roadmap', 'players', 'partners', 'sponsors'] as const).map(tab => (
                  <button 
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-5 py-3 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${activeTab === tab ? 'bg-orange-600 text-white shadow-lg' : 'text-zinc-500 hover:text-white'}`}
                  >
                    {tab.toUpperCase()}
                  </button>
                ))}
              </div>
           </div>
        </header>

        <div className="glass-heavy p-10 relative min-h-[600px]">
          {activeTab === 'config' && (
            <div className="max-w-3xl space-y-12">
               <h3 className="text-2xl font-orbitron font-black mb-10 uppercase">Identity Configuration</h3>
               <div className="space-y-8">
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-zinc-600 uppercase">Logo URL</label>
                    <input 
                     type="text" 
                     value={config.mainLogo}
                     onChange={(e) => setConfig({...config, mainLogo: e.target.value})}
                     className="w-full bg-black/50 border border-white/10 p-5 rounded font-mono text-xs text-orange-500" 
                    />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-zinc-600 uppercase">Brand Name</label>
                    <input 
                     type="text" 
                     value={config.brandName}
                     onChange={(e) => setConfig({...config, brandName: e.target.value})}
                     className="w-full bg-black/50 border border-white/10 p-5 rounded font-orbitron font-black uppercase" 
                    />
                 </div>
                 <button onClick={handleSaveAll} className="px-10 py-5 bg-orange-600 hover:bg-orange-700 rounded font-black text-[10px] uppercase tracking-widest transition-all">Synchronize Central Brand</button>
               </div>
            </div>
          )}

          {activeTab === 'players' && (
            <div className="space-y-12">
               <h3 className="text-2xl font-orbitron font-black uppercase mb-10">Talent Registry (Manual Injection)</h3>
               <div className="grid gap-8">
                 {players.map((p, idx) => (
                    <div key={idx} className="p-8 border border-white/5 bg-zinc-950/50 rounded flex gap-8">
                       <img src={p.avatar} className="w-24 h-24 border border-white/10 object-cover" />
                       <div className="flex-1 grid grid-cols-3 gap-6">
                          <div className="space-y-2">
                             <label className="text-[8px] font-black text-zinc-600 uppercase">Nickname</label>
                             <input value={p.nickname} onChange={(e) => {
                                const np = [...players]; np[idx].nickname = e.target.value; setPlayers(np);
                             }} className="w-full bg-black p-2 text-xs font-black text-white" />
                          </div>
                          <div className="space-y-2">
                             <label className="text-[8px] font-black text-zinc-600 uppercase">Game</label>
                             <select value={p.game} onChange={(e) => {
                                const np = [...players]; np[idx].game = e.target.value as any; setPlayers(np);
                             }} className="w-full bg-black p-2 text-xs font-black text-white">
                                <option value="CS2">CS2</option>
                                <option value="Valorant">Valorant</option>
                             </select>
                          </div>
                          <div className="space-y-2">
                             <label className="text-[8px] font-black text-zinc-600 uppercase">K/D</label>
                             <input value={p.kd} onChange={(e) => {
                                const np = [...players]; np[idx].kd = parseFloat(e.target.value); setPlayers(np);
                             }} className="w-full bg-black p-2 text-xs font-black text-white" />
                          </div>
                          {p.game === 'Valorant' && (
                            <div className="space-y-2">
                               <label className="text-[8px] font-black text-zinc-600 uppercase">ACS (Valorant Only)</label>
                               <input value={p.acs || 0} onChange={(e) => {
                                  const np = [...players]; np[idx].acs = parseInt(e.target.value); setPlayers(np);
                               }} className="w-full bg-black p-2 text-xs font-black text-white" />
                            </div>
                          )}
                       </div>
                    </div>
                 ))}
               </div>
               <button onClick={handleSaveAll} className="px-10 py-5 bg-orange-600 hover:bg-orange-700 rounded font-black text-[10px] uppercase transition-all mt-10">Deploy Talent Signal</button>
            </div>
          )}

          {activeTab === 'dzpl' && (
            <div className="space-y-12">
               <h3 className="text-2xl font-orbitron font-black uppercase">DZPL Engine Parcour</h3>
               <div className="grid lg:grid-cols-2 gap-10">
                 <div className="space-y-6">
                    <h4 className="text-orange-600 font-black text-xs uppercase tracking-widest border-b border-white/5 pb-2">CS2 HUB METRICS</h4>
                    {config.cs2Metrics.map((m, i) => (
                      <div key={m.id} className="p-4 bg-zinc-900 rounded border border-white/5 flex gap-4">
                         <input type="text" value={m.label} onChange={(e) => updateMetric('cs2', i, 'label', e.target.value)} className="w-1/3 bg-black p-2 text-[9px] font-black uppercase text-zinc-500" />
                         <input type="text" value={m.value} onChange={(e) => updateMetric('cs2', i, 'value', e.target.value)} className="flex-1 bg-black p-2 text-xs font-bold text-white" />
                      </div>
                    ))}
                 </div>
                 <div className="space-y-6">
                    <h4 className="text-red-600 font-black text-xs uppercase tracking-widest border-b border-white/5 pb-2">VALORANT HUB METRICS</h4>
                    {config.valorantMetrics.map((m, i) => (
                      <div key={m.id} className="p-4 bg-zinc-900 rounded border border-white/5 flex gap-4">
                         <input type="text" value={m.label} onChange={(e) => updateMetric('valorant', i, 'label', e.target.value)} className="w-1/3 bg-black p-2 text-[9px] font-black uppercase text-zinc-500" />
                         <input type="text" value={m.value} onChange={(e) => updateMetric('valorant', i, 'value', e.target.value)} className="flex-1 bg-black p-2 text-xs font-bold text-white" />
                      </div>
                    ))}
                 </div>
               </div>
               <button onClick={handleSaveAll} className="px-10 py-5 bg-orange-600 hover:bg-orange-700 rounded font-black text-[10px] uppercase transition-all mt-10">Push Engine Updates</button>
            </div>
          )}

          {activeTab === 'content' && (
            <div className="max-w-3xl space-y-12">
               <h3 className="text-2xl font-orbitron font-black mb-10 uppercase">Global Visual Content</h3>
               <div className="space-y-8">
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-zinc-600 uppercase">Hero Title</label>
                    <input 
                     type="text" 
                     value={banner.heroTitle}
                     onChange={(e) => setBanner({...banner, heroTitle: e.target.value})}
                     className="w-full bg-black/50 border border-white/10 p-5 rounded font-orbitron font-bold" 
                    />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-zinc-600 uppercase">Vision Subtitle</label>
                    <textarea 
                     value={banner.heroSubtitle}
                     onChange={(e) => setBanner({...banner, heroSubtitle: e.target.value})}
                     className="w-full bg-black/50 border border-white/10 p-5 rounded font-bold min-h-[120px]" 
                    ></textarea>
                 </div>
                 <button onClick={handleSaveAll} className="px-10 py-5 bg-orange-600 hover:bg-orange-700 rounded font-black text-[10px] uppercase transition-all">Synchronize Landing View</button>
               </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Admin;
