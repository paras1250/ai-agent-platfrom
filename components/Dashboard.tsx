import React from 'react';
import { View, User } from '../types';

interface DashboardProps {
  user: User;
  setActiveView: (view: View) => void;
  onNewAgentClick: () => void;
}

const StatCard: React.FC<{ title: string; value: string | number; description: string }> = ({ title, value, description }) => (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md">
        <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</h3>
        <p className="mt-2 text-3xl font-semibold text-gray-900 dark:text-white">{value}</p>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{description}</p>
    </div>
);

export const Dashboard: React.FC<DashboardProps> = ({ user, setActiveView, onNewAgentClick }) => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">Welcome back, {user.name.split(' ')[0]}!</h1>
      <p className="text-gray-600 dark:text-gray-400 mb-8">Here's a quick overview of your Conversio AI platform.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard title="Active Agents" value={3} description="Total agents created" />
        <StatCard title="Total Messages (24h)" value={"1,284"} description="+5% from yesterday" />
        <StatCard title="Avg. Response Time" value={"1.2s"} description="Across all agents" />
      </div>

      <div className="bg-white dark:bg-slate-800 p-8 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-200 mb-4">
          Get Started
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Create a new agent to start building your custom chatbot. Upload documents, configure its personality, and deploy it to your website in minutes.
        </p>
        <button
            onClick={() => {
              onNewAgentClick();
            }}
            className="px-6 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-800 transition-colors"
        >
            Create New Agent
        </button>
      </div>
    </div>
  );
};