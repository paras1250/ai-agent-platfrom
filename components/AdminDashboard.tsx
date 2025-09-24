import React, { useState, useMemo } from 'react';
import { User, Agent } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { PieChartIcon } from './icons/PieChartIcon';
import { UsersIcon } from './icons/UsersIcon';
import { AgentsIcon } from './icons/AgentsIcon';
import { FileTextIcon } from './icons/FileTextIcon';
import { BanIcon } from './icons/BanIcon';
import { RestoreIcon } from './icons/RestoreIcon';
import { TrashIcon } from './icons/TrashIcon';
import { UserList } from './UserList';
import { UserDetailView } from './UserDetailView';

interface AdminDashboardProps {
    users: User[];
    agents: Agent[];
    onUpdateUserStatus: (userId: string, status: 'active' | 'suspended') => void;
    onUpdateAgentStatus: (agentId: string, status: 'active' | 'disabled') => void;
    onAdminDeleteAgent: (agentId: string) => void;
    onAdminDeleteUser: (userId: string) => void;
    onResetUserPassword: (userId: string, newPassword: string) => void;
}

const StatCard: React.FC<{ title: string; value: string | number; description: string }> = ({ title, value, description }) => (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md">
        <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</h3>
        <p className="mt-2 text-3xl font-semibold text-gray-900 dark:text-white">{value}</p>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{description}</p>
    </div>
);

const TabButton: React.FC<{tabName: string; icon: React.FC<React.SVGProps<SVGSVGElement>>; isActive: boolean; onClick: () => void;}> = ({ tabName, icon: Icon, isActive, onClick }) => (
    <button 
        onClick={onClick}
        className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${isActive ? 'border-blue-500 text-blue-500' : 'border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'}`}
    >
        <Icon className="w-5 h-5" />
        {tabName}
    </button>
);

const OverviewTab: React.FC<{users: User[], agents: Agent[]}> = ({ users, agents }) => {
    const activeUsers = users.filter(u => u.status === 'active').length;
    
    const agentTypeData = useMemo(() => {
        const counts = agents.reduce((acc, agent) => {
            acc[agent.type] = (acc[agent.type] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);
        return Object.entries(counts).map(([name, value]) => ({ name, value }));
    }, [agents]);

    const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f97316'];

    return (
        <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Total Users" value={users.length} description="All registered users" />
                <StatCard title="Active Users" value={activeUsers} description={`${users.length > 0 ? Math.round((activeUsers / users.length) * 100) : 0}% of total`} />
                <StatCard title="Total Agents" value={agents.length} description="Agents across the platform" />
                <StatCard title="Disabled Agents" value={agents.filter(a => a.status === 'disabled').length} description="Currently inactive agents" />
            </div>
            <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-200 mb-4">Agent Type Breakdown</h2>
                <div style={{ width: '100%', height: 300 }}>
                    <ResponsiveContainer>
                        <PieChart>
                            <Pie data={agentTypeData} cx="50%" cy="50%" outerRadius={100} dataKey="value" nameKey="name" labelLine={false} label={({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
                                const numCx = Number(cx);
                                const radius = Number(innerRadius) + (Number(outerRadius) - Number(innerRadius)) * 0.5;
                                const x = numCx + radius * Math.cos(-Number(midAngle) * (Math.PI / 180));
                                const y = Number(cy) + radius * Math.sin(-Number(midAngle) * (Math.PI / 180));
                                return ( <text x={x} y={y} fill="white" textAnchor={x > numCx ? 'start' : 'end'} dominantBaseline="central"> {`${(Number(percent) * 100).toFixed(0)}%`} </text> );
                            }}>
                                {agentTypeData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }} />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

const AgentManagementTab: React.FC<{agents: Agent[], users: User[], onUpdateAgentStatus: AdminDashboardProps['onUpdateAgentStatus'], onAdminDeleteAgent: AdminDashboardProps['onAdminDeleteAgent']}> = ({ agents, users, onUpdateAgentStatus, onAdminDeleteAgent }) => {
    const userMap = useMemo(() => new Map(users.map(u => [u.id, u.name])), [users]);
    return (
        <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md overflow-x-auto">
            <table className="min-w-full leading-normal">
                <thead>
                    <tr>
                        <th className="px-5 py-3 border-b-2 border-gray-200 dark:border-slate-700 bg-gray-100 dark:bg-slate-900 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Agent</th>
                        <th className="px-5 py-3 border-b-2 border-gray-200 dark:border-slate-700 bg-gray-100 dark:bg-slate-900 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Status & Type</th>
                        <th className="px-5 py-3 border-b-2 border-gray-200 dark:border-slate-700 bg-gray-100 dark:bg-slate-900 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Owner</th>
                        <th className="px-5 py-3 border-b-2 border-gray-200 dark:border-slate-700 bg-gray-100 dark:bg-slate-900 text-center text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Actions</th>
                    </tr>
                </thead>
                <tbody>
                     {agents.map(agent => (
                        <tr key={agent.id} className="hover:bg-gray-50 dark:hover:bg-slate-700/50">
                            <td className="px-5 py-4 border-b border-gray-200 dark:border-slate-700 text-sm"><p className="text-gray-900 dark:text-white whitespace-no-wrap font-semibold">{agent.name}</p><p className="text-gray-600 dark:text-gray-400 whitespace-no-wrap text-xs">{agent.id}</p></td>
                            <td className="px-5 py-4 border-b border-gray-200 dark:border-slate-700 text-sm"><span className={`relative inline-block px-3 py-1 font-semibold leading-tight rounded-full text-xs mr-2 ${agent.status === 'active' ? 'bg-green-200 text-green-900' : 'bg-yellow-200 text-yellow-900'}`}>{agent.status}</span><span className="bg-blue-200 text-blue-900 text-xs font-semibold px-2.5 py-0.5 rounded-full">{agent.type}</span></td>
                            <td className="px-5 py-4 border-b border-gray-200 dark:border-slate-700 text-sm"><p className="text-gray-900 dark:text-white whitespace-no-wrap">{userMap.get(agent.ownerId) || 'Unknown User'}</p></td>
                            <td className="px-5 py-4 border-b border-gray-200 dark:border-slate-700 text-sm text-center">
                                {agent.status === 'active' ? 
                                <button onClick={() => onUpdateAgentStatus(agent.id, 'disabled')} className="text-yellow-600 hover:text-yellow-800 p-2 rounded-full hover:bg-yellow-100 dark:hover:bg-yellow-900/20" title="Disable Agent"><BanIcon className="w-5 h-5"/></button> :
                                <button onClick={() => onUpdateAgentStatus(agent.id, 'active')} className="text-green-500 hover:text-green-700 p-2 rounded-full hover:bg-green-100 dark:hover:bg-green-900/20" title="Enable Agent"><RestoreIcon className="w-5 h-5"/></button>}
                                <button onClick={() => onAdminDeleteAgent(agent.id)} className="text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-100 dark:hover:bg-red-900/20" title="Delete Agent"><TrashIcon className="w-5 h-5"/></button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

const SystemLogsTab: React.FC = () => {
    const mockLogs = [
        { id: 1, timestamp: new Date().toISOString(), user: 'admin', action: 'SUSPEND_USER', details: 'Suspended user emily' },
        { id: 2, timestamp: '2023-10-26T10:00:00Z', user: 'user', action: 'LOGIN_SUCCESS', details: 'User logged in successfully' },
        { id: 3, timestamp: '2023-10-26T09:59:50Z', user: 'hacker', action: 'LOGIN_FAIL', details: 'Failed login attempt' },
        { id: 4, timestamp: '2023-10-25T18:00:00Z', user: 'admin', action: 'DISABLE_AGENT', details: 'Disabled agent Internal HR Assistant' },
    ];
    return (
        <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md">
             <ul className="space-y-4">
                {mockLogs.map(log => (
                    <li key={log.id} className="flex items-start space-x-4">
                        <div className="flex-shrink-0"><span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${log.action.includes('SUCCESS') || log.action.includes('ENABLE') ? 'bg-green-100 text-green-800' : log.action.includes('FAIL') || log.action.includes('SUSPEND') || log.action.includes('DISABLE') ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'}`}>{log.action}</span></div>
                        <div className="flex-1"><p className="text-sm text-gray-700 dark:text-gray-300">{log.details} by <span className="font-semibold">{log.user}</span></p><p className="text-xs text-gray-500 dark:text-gray-400">{new Date(log.timestamp).toLocaleString()}</p></div>
                    </li>
                ))}
             </ul>
        </div>
    );
};


export const AdminDashboard: React.FC<AdminDashboardProps> = (props) => {
    const [activeTab, setActiveTab] = useState('Overview');
    const [selectedUser, setSelectedUser] = useState<User | null>(null);

    const handleTabClick = (tabName: string) => {
        setActiveTab(tabName);
        setSelectedUser(null); // Reset selection when changing tabs
    };

    return (
        <div className="h-full">
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">Admin Dashboard</h1>
            <div className="bg-white dark:bg-slate-800 rounded-t-lg shadow-md">
                 <div className="border-b border-slate-200 dark:border-slate-700 px-4">
                    <nav className="-mb-px flex space-x-4" aria-label="Tabs">
                        <TabButton tabName="Overview" icon={PieChartIcon} isActive={activeTab === 'Overview'} onClick={() => handleTabClick('Overview')} />
                        <TabButton tabName="User Management" icon={UsersIcon} isActive={activeTab === 'User Management'} onClick={() => handleTabClick('User Management')} />
                        <TabButton tabName="Agent Management" icon={AgentsIcon} isActive={activeTab === 'Agent Management'} onClick={() => handleTabClick('Agent Management')} />
                        <TabButton tabName="System Logs" icon={FileTextIcon} isActive={activeTab === 'System Logs'} onClick={() => handleTabClick('System Logs')} />
                    </nav>
                </div>
            </div>
            <div className="pt-8">
                {activeTab === 'Overview' && <OverviewTab users={props.users} agents={props.agents} />}
                
                {activeTab === 'User Management' && (
                    selectedUser ? (
                        <UserDetailView
                            user={selectedUser}
                            agents={props.agents}
                            onUpdateUserStatus={props.onUpdateUserStatus}
                            onUpdateAgentStatus={props.onUpdateAgentStatus}
                            onAdminDeleteAgent={props.onAdminDeleteAgent}
                            onAdminDeleteUser={props.onAdminDeleteUser}
                            onResetUserPassword={props.onResetUserPassword}
                            onBack={() => setSelectedUser(null)}
                        />
                    ) : (
                        <UserList
                            users={props.users}
                            agents={props.agents}
                            onUpdateUserStatus={props.onUpdateUserStatus}
                            onViewUser={setSelectedUser}
                        />
                    )
                )}

                {activeTab === 'Agent Management' && <AgentManagementTab users={props.users} agents={props.agents} onUpdateAgentStatus={props.onUpdateAgentStatus} onAdminDeleteAgent={props.onAdminDeleteAgent}/>}
                
                {activeTab === 'System Logs' && <SystemLogsTab />}
            </div>
        </div>
    );
};