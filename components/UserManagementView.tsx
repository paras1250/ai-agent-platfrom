import React, { useState, useMemo } from 'react';
import { User, Agent } from '../types';
import { UserDetailView } from './UserDetailView';
import { BanIcon } from './icons/BanIcon';
import { RestoreIcon } from './icons/RestoreIcon';

interface UserManagementViewProps {
    users: User[];
    agents: Agent[];
    onUpdateUserStatus: (userId: string, status: 'active' | 'suspended') => void;
    onUpdateAgentStatus: (agentId: string, status: 'active' | 'disabled') => void;
    onAdminDeleteAgent: (agentId: string) => void;
    onAdminDeleteUser: (userId: string) => void;
    // FIX: Add onResetUserPassword to the props interface to satisfy UserDetailView's requirements.
    onResetUserPassword: (userId: string, newPassword: string) => void;
}

const UserList: React.FC<{
    users: User[],
    agents: Agent[],
    onUpdateUserStatus: UserManagementViewProps['onUpdateUserStatus'],
    onViewUser: (user: User) => void
}> = ({ users, agents, onUpdateUserStatus, onViewUser }) => {
    const agentCounts = useMemo(() => {
        const counts = new Map<string, number>();
        agents.forEach(agent => {
            counts.set(agent.ownerId, (counts.get(agent.ownerId) || 0) + 1);
        });
        return counts;
    }, [agents]);

    return (
        <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md overflow-x-auto">
            <table className="min-w-full leading-normal">
                <thead>
                    <tr>
                        <th className="px-5 py-3 border-b-2 border-gray-200 dark:border-slate-700 bg-gray-100 dark:bg-slate-900 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">User</th>
                        <th className="px-5 py-3 border-b-2 border-gray-200 dark:border-slate-700 bg-gray-100 dark:bg-slate-900 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Status</th>
                        <th className="px-5 py-3 border-b-2 border-gray-200 dark:border-slate-700 bg-gray-100 dark:bg-slate-900 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Joined / Last Login</th>
                        <th className="px-5 py-3 border-b-2 border-gray-200 dark:border-slate-700 bg-gray-100 dark:bg-slate-900 text-center text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Agents</th>
                        <th className="px-5 py-3 border-b-2 border-gray-200 dark:border-slate-700 bg-gray-100 dark:bg-slate-900 text-center text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map(user => (
                        <tr key={user.id} className="hover:bg-gray-50 dark:hover:bg-slate-700/50">
                            <td className="px-5 py-4 border-b border-gray-200 dark:border-slate-700 text-sm">
                                <div className="flex items-center">
                                    <div className="flex-shrink-0 w-10 h-10">
                                        <img className="w-full h-full rounded-full" src={`https://ui-avatars.com/api/?name=${user.name}&background=random`} alt={user.name} />
                                    </div>
                                    <div className="ml-3">
                                        <a href="#" onClick={(e) => { e.preventDefault(); onViewUser(user); }} className="text-gray-900 dark:text-white whitespace-no-wrap font-semibold hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                                            {user.name}
                                        </a>
                                        <p className="text-gray-600 dark:text-gray-400 whitespace-no-wrap">{user.email}</p>
                                    </div>
                                </div>
                            </td>
                            <td className="px-5 py-4 border-b border-gray-200 dark:border-slate-700 text-sm"><span className={`relative inline-block px-3 py-1 font-semibold leading-tight rounded-full ${user.status === 'active' ? 'bg-green-200 text-green-900' : 'bg-red-200 text-red-900'}`}>{user.status}</span></td>
                            <td className="px-5 py-4 border-b border-gray-200 dark:border-slate-700 text-sm"><p className="text-gray-900 dark:text-white whitespace-no-wrap">Joined: {new Date(user.joinedAt).toLocaleDateString()}</p><p className="text-gray-600 dark:text-gray-400 whitespace-no-wrap">Last seen: {new Date(user.lastLoginAt).toLocaleString()}</p></td>
                            <td className="px-5 py-4 border-b border-gray-200 dark:border-slate-700 text-sm text-center"><p className="text-gray-900 dark:text-white whitespace-no-wrap font-bold">{agentCounts.get(user.id) || 0}</p></td>
                            <td className="px-5 py-4 border-b border-gray-200 dark:border-slate-700 text-sm text-center">
                                {user.role !== 'admin' && (
                                    user.status === 'active' ?
                                        <button onClick={() => onUpdateUserStatus(user.id, 'suspended')} className="text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-100 dark:hover:bg-red-900/20" title="Suspend User"><BanIcon className="w-5 h-5" /></button> :
                                        <button onClick={() => onUpdateUserStatus(user.id, 'active')} className="text-green-500 hover:text-green-700 p-2 rounded-full hover:bg-green-100 dark:hover:bg-green-900/20" title="Reactivate User"><RestoreIcon className="w-5 h-5" /></button>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export const UserManagementView: React.FC<UserManagementViewProps> = (props) => {
    const [selectedUser, setSelectedUser] = useState<User | null>(null);

    if (selectedUser) {
        return (
            <UserDetailView
                user={selectedUser}
                agents={props.agents}
                onUpdateUserStatus={props.onUpdateUserStatus}
                onUpdateAgentStatus={props.onUpdateAgentStatus}
                onAdminDeleteAgent={props.onAdminDeleteAgent}
                onAdminDeleteUser={props.onAdminDeleteUser}
                // FIX: Pass the onResetUserPassword prop down to the UserDetailView component.
                onResetUserPassword={props.onResetUserPassword}
                onBack={() => setSelectedUser(null)}
            />
        );
    }

    return (
        <UserList
            users={props.users}
            agents={props.agents}
            onUpdateUserStatus={props.onUpdateUserStatus}
            onViewUser={setSelectedUser}
        />
    );
};
