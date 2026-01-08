
import React, { useState, useEffect } from 'react';
import { PARTNERS as INITIAL_PARTNERS, ROADMAP as INITIAL_ROADMAP, MOCK_RECENT_TOURNAMENTS as INITIAL_RECENT, DEFAULT_BANNER, SITE_CONFIG } from '../constants';
import { Link } from 'react-router-dom';
import { RoadmapItem, Partner, Tournament, BannerConfig, SiteConfig } from '../types';

const Home: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [roadmap, setRoadmap] = useState<RoadmapItem[]>(INITIAL_ROADMAP);
  const [partners, setPartners] = useState<Partner[]>(INITIAL_PARTNERS.map((p, i) => ({ ...p, id: `p${i}` })));
  const [recent, setRecent] = useState<Tournament[]>(INITIAL_RECENT);
  const [banner, setBanner] = useState<BannerConfig>(DEFAULT_BANNER);
  const [config, setConfig] = useState<SiteConfig>(SITE_CONFIG);

  useEffect(() => {
    const savedRoadmap = localStorage.getItem('fdz_roadmap');
    const savedPartners = localStorage.getItem('fdz_partners');
    const savedRecent = localStorage.getItem('fdz_recent');
    const savedBanner = localStorage.getItem('fdz_banner');
    const savedConfig = localStorage.getItem('fdz_site_config');

    if (savedRoadmap) setRoadmap(JSON.parse(savedRoadmap));
    if (savedPartners) setPartners(JSON.parse(savedPartners));
    if (savedRecent) setRecent(JSON.parse(savedRecent));
    if (savedBanner) setBanner(JSON.parse(savedBanner));
    if (savedConfig) setConfig(JSON.parse(savedConfig));
  }, []);

  const nextStep = (e: React.MouseEvent) => {
    e.preventDefault();
    if (activeStep < roadmap.length - 1) setActiveStep(activeStep + 1);
  };

  const prevStep = (e: React.MouseEvent) => {
    e.preventDefault();
    if (activeStep > 0) setActiveStep(activeStep - 1);
  };

  return (
    <div className="relative">
      <div className="fixed inset-0 pointer-events-none opacity-20 z-0">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-orange-600/10 blur-[150px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col justify-center items-center px-6 pt-32 pb-20 z-10">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex justify-center mb-10">
            <div className="px-6 py-2 glass border border-orange-600/30 text-orange-500 text-[11px] font-black uppercase tracking-[0.4em] skew-x-[-12deg] flex items-center space-x-3">
              <span className="w-2 h-2 bg-orange-600 rounded-full animate-pulse shadow-[0_0_10px_#ff6600]"></span>
              <span>EST. 2024 • THE ALGERIAN ALPHA</span>
            </div>
          </div>
          
          <h1 className="text-6xl md:text-[115px] font-orbitron font-black leading-[0.8] mb-12 tracking-tighter uppercase">
            {banner.heroTitle.split('.').map((part, i) => (
              <React.Fragment key={i}>
                {part}{i === 0 && banner.heroTitle.includes('.') ? <br /> : ''}
              </React.Fragment>
            ))}
          </h1>
          
          <p className="max-w-3xl mx-auto text-zinc-400 text-lg md:text-xl mb-16 leading-relaxed font-medium">
            {banner.heroSubtitle}
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-10 mb-20">
            <Link to="/portal" className="group relative w-full sm:w-auto">
              <div className="absolute -inset-1 bg-orange-600 rounded-sm blur opacity-40 group-hover:opacity-100 transition duration-1000"></div>
              <div className="relative px-14 py-6 bg-orange-600 rounded-sm font-black text-xs tracking-widest flex items-center justify-center space-x-4 text-white uppercase transform group-hover:-translate-y-1 transition-all">
                <span>Access Portal</span>
                <i className="fa-solid fa-bolt-lightning"></i>
              </div>
            </Link>
            <Link to="/sponsor" className="px-14 py-6 glass border border-white/10 rounded-sm font-black text-xs tracking-widest hover:border-orange-600/50 transition-all uppercase hover:text-orange-500">
              Partnership Inquiry
            </Link>
          </div>
        </div>

        {/* Partner Ribbon */}
        <div className="w-full mt-auto py-10 glass-heavy border-y border-white/5 overflow-hidden">
           <div className="flex animate-marquee whitespace-nowrap items-center">
             {[...partners, ...partners].map((p, i) => (
               <div key={i} className="flex items-center space-x-12 px-12 group">
                 <img src={p.logo} alt={p.name} className="h-8 md:h-10 opacity-30 group-hover:opacity-100 transition-opacity filter invert grayscale hover:grayscale-0 brightness-200" />
                 <span className="text-zinc-800 font-black text-2xl">•</span>
               </div>
             ))}
           </div>
        </div>
      </section>

      {/* DZPL SYSTEMS (Dual Section) */}
      <section className="py-40 relative z-10 bg-black/60 overflow-hidden border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-24">
            <h2 className="text-5xl md:text-8xl font-orbitron font-black leading-none uppercase tracking-tighter mb-6">
              DZPL <span className="text-orange-600 italic">SYSTEMS</span>
            </h2>
            <p className="text-zinc-500 font-bold uppercase tracking-[0.4em] text-xs">The ultimate tier-1 competitive environment</p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12">
            {/* CS2 Column - FACEIT Focus */}
            <div className="group relative glass-heavy p-12 border-t-2 border-t-orange-600 overflow-hidden transition-all hover:bg-white/5">
               <div className="absolute -top-10 -right-10 opacity-5 text-[200px] font-black italic select-none pointer-events-none">CS2</div>
               <div className="relative z-10">
                 <div className="flex items-center space-x-4 mb-12">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/e/e9/Faceit_logo.png" className="w-16 h-16 object-contain grayscale group-hover:grayscale-0 transition-all" alt="Faceit" />
                    <h3 className="text-4xl font-orbitron font-black leading-tight">CS2 PRO <br/><span className="text-orange-600">HUB (INVITE)</span></h3>
                 </div>
                 <div className="grid sm:grid-cols-2 gap-8">
                    {config.cs2Metrics.map(m => (
                      <div key={m.id} className="p-6 bg-black/40 border border-white/5 group hover:border-orange-600/30 transition-all">
                         <i className={`fa-solid ${m.icon} text-orange-600 mb-4 block text-2xl`}></i>
                         <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">{m.label}</h4>
                         <p className="text-sm font-orbitron font-black text-white tracking-tight">{m.value}</p>
                      </div>
                    ))}
                 </div>
               </div>
            </div>

            {/* Valorant Column - IMMORTAL Focus */}
            <div className="group relative glass-heavy p-12 border-t-2 border-t-red-600 overflow-hidden transition-all hover:bg-white/5">
               <div className="absolute -top-10 -right-10 opacity-5 text-[200px] font-black italic select-none pointer-events-none">VAL</div>
               <div className="relative z-10">
                 <div className="flex items-center space-x-4 mb-12">
                    <img src="https://vgraphs.com/images/valorant-logo.png" className="w-16 h-16 object-contain grayscale group-hover:grayscale-0 transition-all" alt="Val" />
                    <h3 className="text-4xl font-orbitron font-black leading-tight">VALORANT <br/><span className="text-red-600">DZPL (BETA)</span></h3>
                 </div>
                 <div className="grid sm:grid-cols-2 gap-8">
                    {config.valorantMetrics.map(m => (
                      <div key={m.id} className="p-6 bg-black/40 border border-white/5 group hover:border-red-600/30 transition-all">
                         <i className={`fa-solid ${m.icon} text-red-600 mb-4 block text-2xl`}></i>
                         <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">{m.label}</h4>
                         <p className="text-sm font-orbitron font-black text-white tracking-tight">{m.value}</p>
                      </div>
                    ))}
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* FLYING EVOLUTION TIMELINE */}
      <section className="py-40 relative z-10 bg-black overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="flex flex-col md:flex-row items-end justify-between mb-24">
             <div>
                <h2 className="text-5xl md:text-8xl font-orbitron font-black uppercase tracking-tighter glow-text-orange leading-none">EVOLUTION</h2>
                <p className="text-zinc-600 text-sm font-black tracking-[0.6em] uppercase mt-4">The FDZ Path to Supremacy</p>
             </div>
             
             <div className="flex items-center space-x-8 mt-12 md:mt-0 relative z-[100]">
                <button onClick={prevStep} className="w-14 h-14 rounded-full border border-orange-600 flex items-center justify-center text-orange-600 hover:bg-orange-600 hover:text-black transition-all">
                   <i className="fa-solid fa-chevron-left text-xl"></i>
                </button>
                <button onClick={nextStep} className="w-14 h-14 rounded-full border border-orange-600 flex items-center justify-center text-orange-600 hover:bg-orange-600 hover:text-black transition-all">
                   <i className="fa-solid fa-chevron-right text-xl"></i>
                </button>
             </div>
          </div>

          <div className="relative h-[550px] flex items-center justify-center perspective-[2000px]">
             {roadmap.map((item, idx) => {
               const offset = idx - activeStep;
               if (Math.abs(offset) > 2) return null;
               return (
                 <div key={item.id} className="absolute w-full max-w-4xl transition-all duration-700 pointer-events-none"
                   style={{
                     transform: `translateX(${offset * 105}%) translateZ(${-Math.abs(offset) * 300}px) rotateY(${offset * -12}deg)`,
                     opacity: 1 - Math.abs(offset) * 0.4,
                     zIndex: 10 - Math.abs(offset),
                     pointerEvents: offset === 0 ? 'auto' : 'none',
                   }}>
                    <div className="w-full glass-heavy p-14 border-l-4 border-l-orange-600 relative overflow-hidden">
                       <div className="absolute -right-10 -top-10 text-[200px] font-orbitron font-black text-white/5">{item.year}</div>
                       <h3 className="text-4xl md:text-7xl font-orbitron font-black text-white mb-6 uppercase">{item.title}</h3>
                       <div className="grid md:grid-cols-2 gap-10">
                          <p className="text-zinc-400 text-sm leading-relaxed">{item.desc}</p>
                          <div className="bg-black/40 p-6 border border-white/5">
                             <h5 className="text-[9px] font-black text-zinc-500 uppercase mb-6 tracking-widest">INTELLIGENCE_RECORDS</h5>
                             {item.intelligenceRecords.map(r => (
                               <div key={r.id} className="flex justify-between py-2 border-b border-white/5 text-[9px]">
                                  <span className="font-mono text-zinc-500">{r.label}</span>
                                  <span className="font-black text-white">{r.value}</span>
                               </div>
                             ))}
                          </div>
                       </div>
                    </div>
                 </div>
               );
             })}
          </div>
        </div>
      </section>

      {/* RECENT BATTLEFIELD */}
      <section className="py-40 relative z-10 bg-poly border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-orbitron font-black uppercase tracking-tighter mb-20">RECENT <span className="text-orange-600">BATTLEFIELDS</span></h2>
          <div className="grid md:grid-cols-2 gap-10">
            {recent.map(t => (
              <div key={t.id} className="group relative glass-heavy overflow-hidden border-b-4 border-b-orange-600">
                <div className="aspect-[21/9] relative overflow-hidden">
                   <img src={t.image} className="w-full h-full object-cover grayscale transition-transform duration-1000 group-hover:scale-105" alt={t.title} />
                   <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
                </div>
                <div className="p-10">
                   <h3 className="text-3xl font-orbitron font-black uppercase tracking-tight group-hover:text-orange-600 transition-colors">{t.title}</h3>
                   <div className="flex justify-between items-center mt-6">
                      <span className="text-[10px] font-black text-zinc-600 uppercase tracking-widest">{t.date}</span>
                      <p className="text-xl font-orbitron font-black text-white">{t.prizePool}</p>
                   </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
