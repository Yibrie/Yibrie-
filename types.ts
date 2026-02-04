
export type ConnectionStatus = 'disconnected' | 'connecting' | 'connected';

export interface Server {
  id: string;
  name: string;
  country: string;
  flag: string;
  load: number;
  latency: number;
}

export type Protocol = 'SSH' | 'SSL/TLS' | 'WS' | 'UDP' | 'V2Ray';

export interface NetworkStats {
  timestamp: string;
  download: number;
  upload: number;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}
