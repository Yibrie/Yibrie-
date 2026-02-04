
import React, { useState, useEffect, useCallback } from 'react';
import { ConnectionStatus, Server, Protocol, NetworkStats } from './types';
import { SERVERS, PROTOCOLS } from './constants';
import Header from './components/Header';
import Button from './components/Button';
import ServerSelector from './components/ServerSelector';
import ProtocolSelector from './components/ProtocolSelector';
import NetworkChart from './components/NetworkChart';
import AssistantDrawer from './components/AssistantDrawer';

const App: React.FC = () => {
  const [status, setStatus] = useState<ConnectionStatus>('disconnected');
  const [selectedServer, setSelectedServer] = useState<Server>(SERVERS[0]);
  const [selectedProtocol, setSelectedProtocol] = useState<Protocol>(PROTOCOLS[0]);
  const [stats, setStats] = useState<NetworkStats[]>([]);
  const [sessionDuration, setSessionDuration] = useState(0);

  // Simulate network stats
  useEffect(() => {
    const generateStats = () => {
      const now = new Date();
      const timestamp = `${now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
      
      const download = status === 'connected' ? 20 + Math.random() * 80 : 0;
      const upload = status === 'connected' ? 5 + Math.random() * 25 : 0;

      setStats(prev => {
        const newData = [...prev, { timestamp, download, upload }];
        return newData.slice(-20); // Keep last 20 points
      });
    };

    const interval = setInterval(generateStats, 1000);
    return () => clearInterval(interval);
  }, [status]);

  // Session timer
  useEffect(() => {
    let timer: any;
    if (status === 'connected') {
      timer = setInterval(() => {
        setSessionDuration(prev => prev + 1);
      }, 1000);
    } else {
      setSessionDuration(0);
    }
    return () => clearInterval(timer);
  }, [status]);

  const toggleConnection = useCallback(() => {
    if (status === 'disconnected') {
      setStatus('connecting');
      // Simulate connection lag
      setTimeout(() => {
        setStatus('connected');
      }, 2000);
    } else if (status === 'connected') {
      setStatus('disconnected');
    }
  }, [status]);

  const formatDuration = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Server Selection & Protocol */}
        <div className="lg:col-span-4 space-y-6">
          <div className="glass-morphism p-6 rounded-3xl">
            <ServerSelector 
              selectedServer={selectedServer} 
              onSelect={(s) => status === 'disconnected' && setSelectedServer(s)} 
            />
          </div>

          <div className="glass-morphism p-6 rounded-3xl">
            <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4 px-2">Protocol Mode</h3>
            <ProtocolSelector 
              selectedProtocol={selectedProtocol} 
              onSelect={(p) => status === 'disconnected' && setSelectedProtocol(p)}
              disabled={status !== 'disconnected'}
            />
          </div>
        </div>

        {/* Center: Main Control */}
        <div className="lg:col-span-8 space-y-8">
          <div className={`glass-morphism p-8 rounded-[2.5rem] relative overflow-hidden transition-all duration-700 ${
            status === 'connected' ? 'connected-glow' : status === 'connecting' ? 'animate-pulse' : 'disconnected-glow'
          }`}>
            
            {/* Background Decorations */}
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl"></div>

            <div className="relative z-10 flex flex-col items-center justify-center space-y-10">
              
              <div className="text-center">
                <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest ${
                  status === 'connected' ? 'bg-emerald-500/20 text-emerald-400' : 
                  status === 'connecting' ? 'bg-amber-500/20 text-amber-400' : 'bg-slate-700/50 text-slate-400'
                }`}>
                  <span className={`h-2 w-2 rounded-full ${
                    status === 'connected' ? 'bg-emerald-400 animate-pulse' : 
                    status === 'connecting' ? 'bg-amber-400' : 'bg-slate-500'
                  }`}></span>
                  {status}
                </div>
                <h1 className="mt-4 text-4xl font-extrabold text-white tracking-tight">
                  {status === 'connected' ? 'Secure Connection Active' : status === 'connecting' ? 'Establishing Tunnel...' : 'Protect Your Traffic'}
                </h1>
                <p className="text-slate-400 mt-2 max-w-sm mx-auto">
                  {status === 'connected' 
                    ? `Your data is now encrypted via ${selectedProtocol} through ${selectedServer.name}.`
                    : 'Select a server and protocol to begin browsing privately and without restrictions.'}
                </p>
              </div>

              {/* Big Connect Button */}
              <div className="relative group">
                <div className={`absolute -inset-4 bg-gradient-to-r ${
                  status === 'connected' ? 'from-green-500 to-emerald-600' : 'from-blue-600 to-indigo-600'
                } rounded-full opacity-30 blur-2xl group-hover:opacity-50 transition-opacity duration-500`}></div>
                
                <button
                  onClick={toggleConnection}
                  disabled={status === 'connecting'}
                  className={`relative h-48 w-48 rounded-full flex flex-col items-center justify-center border-8 transition-all duration-500 ${
                    status === 'connected' 
                      ? 'bg-slate-900 border-emerald-500 text-emerald-500 hover:scale-105' 
                      : status === 'connecting'
                      ? 'bg-slate-900 border-amber-500 text-amber-500'
                      : 'bg-blue-600 border-blue-500/30 text-white hover:scale-105 shadow-2xl shadow-blue-500/20'
                  }`}
                >
                  <i className={`fas ${status === 'connected' ? 'fa-power-off' : 'fa-shield-halved'} text-5xl mb-3`}></i>
                  <span className="text-sm font-black uppercase tracking-widest">
                    {status === 'connected' ? 'Disconnect' : status === 'connecting' ? 'Waiting' : 'Connect'}
                  </span>
                </button>
              </div>

              {/* Connected Details Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
                <div className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700/50 text-center">
                  <p className="text-[10px] uppercase text-slate-500 font-bold mb-1">Time Active</p>
                  <p className="text-lg font-mono font-bold text-white">{formatDuration(sessionDuration)}</p>
                </div>
                <div className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700/50 text-center">
                  <p className="text-[10px] uppercase text-slate-500 font-bold mb-1">Down (Avg)</p>
                  <p className="text-lg font-mono font-bold text-blue-400">
                    {status === 'connected' ? (stats.length > 0 ? stats[stats.length-1].download.toFixed(1) : '0.0') : '0.0'} <span className="text-xs">Mb/s</span>
                  </p>
                </div>
                <div className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700/50 text-center">
                  <p className="text-[10px] uppercase text-slate-500 font-bold mb-1">Up (Avg)</p>
                  <p className="text-lg font-mono font-bold text-emerald-400">
                    {status === 'connected' ? (stats.length > 0 ? stats[stats.length-1].upload.toFixed(1) : '0.0') : '0.0'} <span className="text-xs">Mb/s</span>
                  </p>
                </div>
                <div className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700/50 text-center">
                  <p className="text-[10px] uppercase text-slate-500 font-bold mb-1">Tunnel IP</p>
                  <p className="text-lg font-mono font-bold text-slate-200">
                    {status === 'connected' ? '45.12.89.201' : '---.---.---'}
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Network Analytics Chart */}
          <div className="glass-morphism p-6 rounded-3xl">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-lg font-bold text-white">Live Traffic Analyzer</h3>
                <p className="text-xs text-slate-400">Monitoring real-time data throughput</p>
              </div>
              <div className="flex gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-sm"></div>
                  <span className="text-xs text-slate-400">Download</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-emerald-500 rounded-sm"></div>
                  <span className="text-xs text-slate-400">Upload</span>
                </div>
              </div>
            </div>
            <NetworkChart data={stats} />
          </div>

          {/* Feature List */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-20">
            <div className="glass-morphism p-6 rounded-2xl border-l-4 border-l-blue-500">
              <i className="fas fa-bolt text-blue-500 text-2xl mb-4"></i>
              <h4 className="font-bold text-white mb-2">Turbo Speed</h4>
              <p className="text-sm text-slate-400">Proprietary compression algorithms reduce packet size for up to 30% faster browsing.</p>
            </div>
            <div className="glass-morphism p-6 rounded-2xl border-l-4 border-l-indigo-500">
              <i className="fas fa-unlock-alt text-indigo-500 text-2xl mb-4"></i>
              <h4 className="font-bold text-white mb-2">Unrestricted</h4>
              <p className="text-sm text-slate-400">Bypass deep packet inspection (DPI) and local firewall rules with stealth obfuscation.</p>
            </div>
            <div className="glass-morphism p-6 rounded-2xl border-l-4 border-l-emerald-500">
              <i className="fas fa-shield-virus text-emerald-500 text-2xl mb-4"></i>
              <h4 className="font-bold text-white mb-2">Zero Logging</h4>
              <p className="text-sm text-slate-400">We do not store session data or IP addresses. Your privacy is our core mission.</p>
            </div>
          </div>
        </div>
      </main>

      {/* AI Assistant Drawer */}
      <AssistantDrawer />

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 bg-slate-900/50 backdrop-blur-md">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 bg-blue-600 rounded-lg flex items-center justify-center font-black italic">KU</div>
            <span className="text-slate-400 text-sm">© 2024 KU Tunnel VPN. All rights reserved.</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">Terms of Service</a>
            <a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">Documentation</a>
          </div>
          <div className="flex gap-4">
            <button className="h-8 w-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white transition-all"><i className="fab fa-twitter"></i></button>
            <button className="h-8 w-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white transition-all"><i className="fab fa-github"></i></button>
            <button className="h-8 w-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white transition-all"><i className="fab fa-telegram"></i></button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
