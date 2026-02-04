
import React from 'react';
import { Server } from '../types';
import { SERVERS } from '../constants';

interface ServerSelectorProps {
  selectedServer: Server;
  onSelect: (server: Server) => void;
}

const ServerSelector: React.FC<ServerSelectorProps> = ({ selectedServer, onSelect }) => {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider px-2">Fixed Servers</h3>
      <div className="max-h-[300px] overflow-y-auto space-y-2 pr-1 custom-scrollbar">
        {SERVERS.map((server) => (
          <button
            key={server.id}
            onClick={() => onSelect(server)}
            className={`w-full flex items-center justify-between p-3 rounded-xl transition-all border ${
              selectedServer.id === server.id 
                ? 'bg-blue-600/20 border-blue-500' 
                : 'bg-slate-800/50 border-transparent hover:border-slate-700'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">{server.flag}</span>
              <div className="text-left">
                <p className="font-medium text-slate-100">{server.name}</p>
                <p className="text-xs text-slate-400">{server.latency}ms • {server.load}% Load</p>
              </div>
            </div>
            {selectedServer.id === server.id && (
              <div className="h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.8)]"></div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ServerSelector;
