
import React from 'react';
import { HashRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Portal from './pages/Portal';
import Sponsor from './pages/Sponsor';
import Admin from './pages/Admin';

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen bg-[#050505]">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/portal" element={<Portal />} />
            <Route path="/sponsor" element={<Sponsor />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        
        <footer className="py-20 border-t border-white/5 mt-20 relative overflow-hidden">
          <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-orange-600/5 blur-[150px] rounded-full pointer-events-none"></div>
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12 relative z-10">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 mb-6">
                <span className="font-orbitron text-2xl font-black tracking-tighter text-orange-600">FDZ</span>
                <span className="font-orbitron text-2xl font-black tracking-tighter text-white">ELITE</span>
              </div>
              <p className="text-zinc-500 max-w-sm mb-8">
                Algeria's premiere esports organization. Powering the competitive landscape with high-stakes leagues and advanced player analytics.
              </p>
              <div className="flex items-center space-x-6">
                {['twitter', 'discord', 'instagram', 'twitch'].map(s => (
                  <a key={s} href="#" className="w-10 h-10 glass rounded-lg flex items-center justify-center text-zinc-400 hover:text-orange-500 hover:border-orange-600/50 transition-all">
                    <i className={`fa-brands fa-${s}`}></i>
                  </a>
                ))}
              </div>
            </div>
            
            <div>
              <h5 className="font-orbitron font-black text-xs uppercase tracking-[0.2em] mb-8 text-white">QUICK LINKS</h5>
              <ul className="space-y-4 text-sm font-bold text-zinc-500">
                {/* Added Link import to resolve "Cannot find name 'Link'" errors */}
                <li><Link to="/portal" className="hover:text-orange-500 transition-colors uppercase tracking-widest text-[10px]">Leaderboards</Link></li>
                <li><Link to="/admin" className="hover:text-orange-500 transition-colors uppercase tracking-widest text-[10px]">Admin Console</Link></li>
                <li><Link to="/sponsor" className="hover:text-orange-500 transition-colors uppercase tracking-widest text-[10px]">Partner with us</Link></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors uppercase tracking-widest text-[10px]">Portal API</a></li>
              </ul>
            </div>

            <div>
               <h5 className="font-orbitron font-black text-xs uppercase tracking-[0.2em] mb-8 text-white">CONTACT</h5>
               <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest mb-2">General Inquiries</p>
               <p className="font-bold text-white text-sm mb-6">contact@fdz.gg</p>
               <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest mb-2">Partnerships</p>
               <p className="font-bold text-orange-600 text-sm underline">partnership@fdz.gg</p>
            </div>
          </div>
          
          <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-bold text-zinc-700">
            <p>© 2024 FDZ ESPORTS ORGANIZATION. ALL RIGHTS RESERVED.</p>
            <div className="flex space-x-8">
              <a href="#" className="hover:text-zinc-400">PRIVACY POLICY</a>
              <a href="#" className="hover:text-zinc-400">TERMS OF SERVICE</a>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
};

export default App;
