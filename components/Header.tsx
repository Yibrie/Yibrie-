
import React from 'react';

const Header: React.FC = () => {
  return (
    <nav className="sticky top-0 z-40 w-full border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="h-10 w-10 bg-gradient-to-br from-blue-500 to-indigo-700 rounded-xl flex items-center justify-center shadow-lg shadow-blue-900/40 group-hover:scale-110 transition-transform">
              <i className="fas fa-cube text-white text-xl"></i>
            </div>
            <div>
              <h1 className="text-xl font-black text-white tracking-tight leading-none">KU TUNNEL</h1>
              <p className="text-[10px] text-blue-400 font-bold tracking-[0.2em] uppercase">Private & Secure</p>
            </div>
          </div>
          
          <div className="hidden md:flex ml-10 space-x-8">
            <a href="#" className="text-sm font-medium text-white hover:text-blue-400 transition-colors">Dashboard</a>
            <a href="#" className="text-sm font-medium text-slate-400 hover:text-blue-400 transition-colors">Servers</a>
            <a href="#" className="text-sm font-medium text-slate-400 hover:text-blue-400 transition-colors">Security Audit</a>
            <a href="#" className="text-sm font-medium text-slate-400 hover:text-blue-400 transition-colors">Support</a>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
            <span className="h-2 w-2 rounded-full bg-emerald-500 mr-2 animate-pulse"></span>
            <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">Network Healthy</span>
          </div>
          
          <button className="h-10 w-10 bg-slate-800 hover:bg-slate-700 rounded-full flex items-center justify-center transition-colors">
            <i className="fas fa-bell text-slate-400"></i>
          </button>
          
          <div className="flex items-center gap-3 pl-4 border-l border-slate-800">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-bold text-white">Guest User</p>
              <p className="text-[10px] text-slate-500">Free Tier</p>
            </div>
            <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-slate-700 to-slate-600 border border-slate-600 flex items-center justify-center">
              <i className="fas fa-user text-slate-400 text-sm"></i>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;
