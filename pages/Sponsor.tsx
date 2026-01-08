
import React, { useState } from 'react';
import { generateSponsorPitch } from '../services/geminiService';

const Sponsor: React.FC = () => {
  const [company, setCompany] = useState('');
  const [welcomeMsg, setWelcomeMsg] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCompanyBlur = async () => {
    if (company.length > 2) {
      setIsGenerating(true);
      const msg = await generateSponsorPitch(company);
      setWelcomeMsg(msg);
      setIsGenerating(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-32 pb-24 bg-poly min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid lg:grid-cols-2 gap-20 items-center mb-32">
          <div>
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-orange-600/10 border border-orange-600/20 text-orange-500 text-[10px] font-black uppercase tracking-[0.2em] mb-8">
              <span>B2B PARTNERSHIPS</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-orbitron font-black leading-[0.9] mb-8 tracking-tighter">
              DRIVE THE <br />
              <span className="text-orange-600">FUTURE</span> OF <br />
              ALGERIAN GAMING
            </h1>
            <p className="text-xl text-zinc-400 leading-relaxed mb-12 max-w-lg">
              Partner with FDZ and reach thousands of high-engagement competitive gamers in the MENA region.
            </p>
            
            <div className="grid grid-cols-2 gap-8 pt-10 border-t border-white/5">
              <div>
                <p className="text-5xl font-black text-white">50K+</p>
                <p className="text-xs font-black text-zinc-600 uppercase tracking-widest mt-2">Monthly Impressions</p>
              </div>
              <div>
                <p className="text-5xl font-black text-orange-600">12K+</p>
                <p className="text-xs font-black text-zinc-600 uppercase tracking-widest mt-2">Verified Players</p>
              </div>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute inset-0 bg-orange-600/20 blur-[100px] rounded-full group-hover:bg-orange-600/30 transition-all"></div>
            <div className="relative glass p-10 rounded-[50px] border-white/10 shadow-2xl">
              <h3 className="text-3xl font-orbitron font-black mb-10 text-center">PARTNERSHIP <span className="text-orange-600">INQUIRY</span></h3>
              
              {submitted ? (
                <div className="text-center py-20">
                  <div className="w-24 h-24 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-8 text-4xl shadow-2xl shadow-orange-600/30">
                    <i className="fa-solid fa-paper-plane text-white"></i>
                  </div>
                  <h4 className="text-2xl font-orbitron font-black mb-4">REQUEST SENT</h4>
                  <p className="text-zinc-500">Our partnership director will be in touch within 48 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-6">
                    <input 
                      type="text" 
                      placeholder="Company Name"
                      className="w-full bg-black/50 border border-white/10 rounded-2xl px-8 py-5 focus:border-orange-600 outline-none transition-all font-bold text-white placeholder:text-zinc-700 orange-border-glow"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      onBlur={handleCompanyBlur}
                      required
                    />
                    
                    {welcomeMsg && (
                      <div className="p-4 bg-orange-600/5 border border-orange-600/10 rounded-2xl text-sm italic text-orange-500">
                        {isGenerating ? 'Drafting bespoke greeting...' : `Scout AI: "${welcomeMsg}"`}
                      </div>
                    )}

                    <input 
                      type="email" 
                      placeholder="Business Email"
                      className="w-full bg-black/50 border border-white/10 rounded-2xl px-8 py-5 focus:border-orange-600 outline-none transition-all font-bold text-white placeholder:text-zinc-700 orange-border-glow"
                      required
                    />
                    
                    <select className="w-full bg-black/50 border border-white/10 rounded-2xl px-8 py-5 focus:border-orange-600 outline-none transition-all font-bold text-white appearance-none cursor-pointer orange-border-glow">
                      <option>Main League Sponsor</option>
                      <option>Prize Pool Partner</option>
                      <option>Hub Naming Rights</option>
                      <option>Apparel & Merch</option>
                    </select>

                    <textarea 
                      placeholder="Brief partnership overview"
                      className="w-full bg-black/50 border border-white/10 rounded-2xl px-8 py-5 focus:border-orange-600 outline-none transition-all font-bold text-white placeholder:text-zinc-700 min-h-[120px] orange-border-glow"
                    ></textarea>
                  </div>

                  <button type="submit" className="w-full py-5 bg-orange-600 hover:bg-orange-700 rounded-2xl font-black text-sm tracking-widest text-white transition-all transform hover:scale-[1.02] shadow-xl shadow-orange-600/20 uppercase">
                    INITIATE CONTACT
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: 'Brand Visibility', icon: 'fa-eye', desc: 'Placement on live broadcasts reaching thousands of viewers.' },
            { title: 'Data Insights', icon: 'fa-microchip', desc: 'Direct feedback and engagement data from our private FDZ hub.' },
            { title: 'Community Trust', icon: 'fa-heart', desc: 'Deep integration into the most respected esports community in Algeria.' }
          ].map((item, i) => (
            <div key={i} className="glass p-10 rounded-[40px] hover:bg-zinc-900 transition-colors border-t-2 border-t-orange-600">
               <div className="w-16 h-16 bg-orange-600/10 rounded-2xl flex items-center justify-center text-orange-600 mb-8">
                  <i className={`fa-solid ${item.icon} text-2xl`}></i>
               </div>
               <h4 className="font-orbitron font-black text-xl mb-4">{item.title}</h4>
               <p className="text-zinc-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sponsor;
