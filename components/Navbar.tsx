
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SITE_CONFIG } from '../constants';

const Navbar: React.FC = () => {
  const location = useLocation();
  const path = location.pathname;
  const [config, setConfig] = useState(SITE_CONFIG);

  useEffect(() => {
    const saved = localStorage.getItem('fdz_site_config');
    if (saved) setConfig(JSON.parse(saved));
  }, []);

  const isActive = (p: string) => path === p;

  return (
    <nav className="fixed top-0 left-0 w-full z-[100] glass border-b border-white/5">
      <div className="max-w-[1600px] mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-3 group cursor-pointer">
          <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center transform group-hover:rotate-12 transition-transform shadow-lg shadow-orange-600/30 overflow-hidden">
             <img src={config.mainLogo} alt="Logo" className="w-8 h-8 object-contain brightness-0 invert" />
          </div>
          <span className="font-orbitron text-2xl font-black tracking-tighter hidden sm:inline">
            {config.brandName}
          </span>
        </Link>
        
        <div className="flex items-center space-x-4 md:space-x-10">
          <Link to="/" className={`text-[10px] font-black tracking-[0.2em] hover:text-orange-500 transition-colors ${isActive('/') ? 'text-orange-500 border-b-2 border-orange-600 pb-1' : 'text-zinc-400'}`}>HOME</Link>
          <Link to="/portal" className={`text-[10px] font-black tracking-[0.2em] hover:text-orange-500 transition-colors ${isActive('/portal') ? 'text-orange-500 border-b-2 border-orange-600 pb-1' : 'text-zinc-400'}`}>PORTAL</Link>
          <Link to="/admin" className={`text-[10px] font-black tracking-[0.2em] hover:text-orange-500 transition-colors ${isActive('/admin') ? 'text-orange-500 border-b-2 border-orange-600 pb-1' : 'text-zinc-400'}`}>ADMIN <span className="text-[8px] bg-orange-600/20 px-1 rounded ml-1">BETA</span></Link>
          <Link to="/sponsor" className="px-5 py-2 md:px-6 md:py-2.5 bg-orange-600 hover:bg-orange-700 rounded-sm text-[10px] font-black tracking-[0.2em] transition-all transform hover:scale-105 shadow-lg shadow-orange-600/20">PARTNER</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
