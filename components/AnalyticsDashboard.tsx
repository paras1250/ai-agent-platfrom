import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { AnalyticsData } from '../types';

const mockAnalyticsData: AnalyticsData = {
  totalSessions: 1420,
  avgMessagesPerSession: 5.8,
  fallbackRate: 12.5,
  avgResponseTime: 1.2,
  topQueries: [
    { query: 'What are the pricing plans?', count: 254 },
    { query: 'How do I reset my password?', count: 189 },
    { query: 'Contact support', count: 152 },
    { query: 'What is the return policy?', count: 110 },
    { query: 'Shipping information', count: 98 },
  ],
};

const StatCard: React.FC<{ title: string; value: string | number; unit?: string }> = ({ title, value, unit }) => (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md">
        <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</h3>
        <p className="mt-2 text-3xl font-semibold text-gray-900 dark:text-white">
            {value}
            {unit && <span className="text-base font-normal text-gray-500 dark:text-gray-400 ml-1">{unit}</span>}
        </p>
    </div>
);


export const AnalyticsDashboard: React.FC = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">Analytics</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Sessions" value={mockAnalyticsData.totalSessions.toLocaleString()} />
        <StatCard title="Avg. Messages / Session" value={mockAnalyticsData.avgMessagesPerSession} />
        <StatCard title="Avg. Response Time" value={mockAnalyticsData.avgResponseTime} unit="s" />
        <StatCard title="Fallback Rate" value={mockAnalyticsData.fallbackRate} unit="%" />
      </div>

      <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-200 mb-4">
          Top Queries
        </h2>
        <div style={{ width: '100%', height: 400 }}>
            <ResponsiveContainer>
                <BarChart
                    data={mockAnalyticsData.topQueries}
                    margin={{
                        top: 5, right: 30, left: 20, bottom: 5,
                    }}
                    layout="vertical"
                >
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="rgba(128, 128, 128, 0.2)" />
                    <XAxis type="number" stroke="#94a3b8" />
                    <YAxis dataKey="query" type="category" width={150} stroke="#94a3b8" tickFormatter={(value: string) => value.length > 18 ? `${value.substring(0, 18)}...` : value }/>
                    <Tooltip 
                      cursor={{fill: 'rgba(230, 230, 230, 0.1)'}}
                      contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', color: '#e2e8f0' }}
                    />
                    <Legend />
                    <Bar dataKey="count" fill="#3b82f6" name="Query Count" />
                </BarChart>
            </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};