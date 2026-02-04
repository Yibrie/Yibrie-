
import React from 'react';
import { Protocol } from '../types';
import { PROTOCOLS } from '../constants';

interface ProtocolSelectorProps {
  selectedProtocol: Protocol;
  onSelect: (protocol: Protocol) => void;
  disabled?: boolean;
}

const ProtocolSelector: React.FC<ProtocolSelectorProps> = ({ selectedProtocol, onSelect, disabled }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
      {PROTOCOLS.map((proto) => (
        <button
          key={proto}
          disabled={disabled}
          onClick={() => onSelect(proto)}
          className={`py-2 px-3 text-xs font-bold rounded-lg border transition-all ${
            selectedProtocol === proto
              ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-900/20'
              : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200'
          } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {proto}
        </button>
      ))}
    </div>
  );
};

export default ProtocolSelector;
