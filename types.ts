export enum View {
  Dashboard = 'Dashboard',
  Agents = 'Agents',
  Analytics = 'Analytics',
  Settings = 'Settings',
  Admin = 'Admin',
}

export interface Agent {
  id: string;
  ownerId: string;
  name: string;
  description: string;
  dataSourceContext: string;
  apiKey: string;
  createdAt: string;
  type: 'Support' | 'E-commerce' | 'HR' | 'Other';
  status: 'active' | 'disabled';
}

export interface ChatMessage {
  sender: 'user' | 'ai';
  text: string;
}

export interface AnalyticsData {
  totalSessions: number;
  avgMessagesPerSession: number;
  fallbackRate: number;
  avgResponseTime: number;
  topQueries: { query: string; count: number }[];
}

export interface User {
    id: string;
    username: string;
    password?: string; // Should not be stored in client state in a real app
    name: string;
    email: string;
    role: 'admin' | 'user';
    organization: {
        name: string;
    };
    status: 'active' | 'suspended';
    joinedAt: string;
    lastLoginAt: string;
}
