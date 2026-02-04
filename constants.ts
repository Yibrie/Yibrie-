
import { Server, Protocol } from './types';

export const SERVERS: Server[] = [
  { id: 'us-east', name: 'New York, USA', country: 'US', flag: '🇺🇸', load: 45, latency: 24 },
  { id: 'uk-lon', name: 'London, UK', country: 'UK', flag: '🇬🇧', load: 62, latency: 110 },
  { id: 'de-fra', name: 'Frankfurt, Germany', country: 'DE', flag: '🇩🇪', load: 30, latency: 95 },
  { id: 'jp-tok', name: 'Tokyo, Japan', country: 'JP', flag: '🇯🇵', load: 88, latency: 180 },
  { id: 'sg-sin', name: 'Singapore', country: 'SG', flag: '🇸🇬', load: 15, latency: 220 },
  { id: 'nl-ams', name: 'Amsterdam, NL', country: 'NL', flag: '🇳🇱', load: 50, latency: 102 },
];

export const PROTOCOLS: Protocol[] = ['SSH', 'SSL/TLS', 'WS', 'UDP', 'V2Ray'];

export const SYSTEM_INSTRUCTION = `You are the KU Tunnel VPN Network Assistant. 
You provide expert advice on internet privacy, VPN protocols (SSH, V2Ray, etc.), and network troubleshooting.
Keep responses concise, professional, and technically accurate.
Suggest protocols based on user needs: 
- SSH for secure tunneling.
- V2Ray for heavy censorship.
- UDP for gaming/streaming.
- SSL/TLS for standard web traffic stealth.`;
