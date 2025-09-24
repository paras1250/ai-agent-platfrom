import React, { useState } from 'react';
import { User, Agent } from '../types';
import { ArrowLeftIcon } from './icons/ArrowLeftIcon';
import { BanIcon } from './icons/BanIcon';
import { RestoreIcon } from './icons/RestoreIcon';
import { TrashIcon } from './icons/TrashIcon';
import { KeyIcon } from './icons/KeyIcon';
import { EyeIcon } from './icons/EyeIcon';
import { EyeOffIcon } from './icons/EyeOffIcon';
import { AlertIcon } from './icons/AlertIcon';
import { ConfirmationModal } from './ConfirmationModal';
import { ResetPasswordModal } from './ResetPasswordModal';

interface UserDetailViewProps {
    user: User;
    agents: Agent[];
    onUpdateUserStatus: (userId: string, status: 'active' | 'suspended') => void;
    onUpdateAgentStatus: (agentId: string, status: 'active' | 'disabled') => void;
    onAdminDeleteAgent: (agentId: string) => void;
    onAdminDeleteUser: (userId: string) => void;
    onResetUserPassword: (userId: string, newPassword: string) => void;
    onBack: () => void;
}

export const UserDetailView: React.FC<UserDetailViewProps> = ({ user, agents, onUpdateUserStatus, onUpdateAgentStatus, onAdminDeleteAgent, onAdminDeleteUser, onResetUserPassword, onBack }) => {

    const userAgents = agents.filter(agent => agent.ownerId === user.id);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [isResetModalOpen, setIsResetModalOpen] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handleDeleteConfirm = () => {
        onAdminDeleteUser(user.id);
        setIsDeleteModalOpen(false);
        onBack(); // Go back to the list after deletion
    };
    
    const handleResetPasswordConfirm = (newPassword: string) => {
        onResetUserPassword(user.id, newPassword);
        setIsResetModalOpen(false);
    };

    return (
        <>
            <div>
                <button onClick={onBack} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-6 transition-colors">
                    <ArrowLeftIcon className="w-4 h-4" />
                    Back to All Users
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* User Profile Card */}
                    <div className="lg:col-span-1">
                        <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md">
                            <div className="text-center">
                                <img className="w-24 h-24 rounded-full mx-auto mb-4" src={`https://ui-avatars.com/api/?name=${user.name}&background=random&size=128`} alt={user.name} />
                                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{user.name}</h2>
                                <p className="text-gray-600 dark:text-gray-400">{user.email}</p>
                                <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">{user.organization.name}</p>
                                <span className={`mt-4 inline-block px-3 py-1 text-sm font-semibold leading-tight rounded-full ${user.status === 'active' ? 'bg-green-200 text-green-900' : 'bg-red-200 text-red-900'}`}>{user.status}</span>
                            </div>
                            
                            <div className="text-left mt-6 text-sm text-gray-600 dark:text-gray-400 space-y-4 border-t border-gray-200 dark:border-slate-700 pt-6">
                                <p><strong>Joined:</strong> {new Date(user.joinedAt).toLocaleDateString()}</p>
                                <p><strong>Last Login:</strong> {new Date(user.lastLoginAt).toLocaleString()}</p>
                                <div>
                                    <p className="font-bold text-gray-700 dark:text-gray-300">Password</p>
                                    <div className="flex items-center gap-2 mt-1">
                                        <p className="font-mono text-sm text-gray-600 dark:text-gray-400">
                                            {showPassword ? user.password : '••••••••'}
                                        </p>
                                        <button onClick={() => setShowPassword(!showPassword)} title={showPassword ? "Hide password" : "Show password"} className="text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 p-1 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
                                            {showPassword ? <EyeOffIcon className="w-5 h-5" /> : <EyeIcon className="w-5 h-5" />}
                                        </button>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3 p-3 text-xs bg-yellow-50 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-200 rounded-lg border border-yellow-200 dark:border-yellow-800/50">
                                    <AlertIcon className="w-5 h-5 flex-shrink-0 mt-0.5" />
                                    <p><strong>Security Warning:</strong> Displaying plain text passwords is a major security risk and should never be done in a production application.</p>
                                </div>
                            </div>
                            
                            <div className="mt-6 border-t border-gray-200 dark:border-slate-700 pt-6 space-y-3">
                                {user.status === 'active' ? (
                                    <button onClick={() => onUpdateUserStatus(user.id, 'suspended')} className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-yellow-600 text-white font-semibold rounded-lg hover:bg-yellow-700 transition-colors">
                                        <BanIcon className="w-5 h-5" /> Suspend User
                                    </button>
                                ) : (
                                    <button onClick={() => onUpdateUserStatus(user.id, 'active')} className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors">
                                        <RestoreIcon className="w-5 h-5" /> Reactivate User
                                    </button>
                                )}
                                <button onClick={() => setIsResetModalOpen(true)} className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-200 font-semibold rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors">
                                    <KeyIcon className="w-5 h-5"/> Reset Password
                                </button>
                                <button onClick={() => setIsDeleteModalOpen(true)} className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-colors">
                                    <TrashIcon className="w-5 h-5" /> Delete User
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Agents Table */}
                    <div className="lg:col-span-2">
                        <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md">
                            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">Agents created by {user.name.split(' ')[0]} ({userAgents.length})</h3>
                            <div className="overflow-x-auto">
                                <table className="min-w-full leading-normal">
                                    <thead>
                                        <tr>
                                            <th className="px-5 py-3 border-b-2 border-gray-200 dark:border-slate-700 bg-gray-100 dark:bg-slate-900 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Agent</th>
                                            <th className="px-5 py-3 border-b-2 border-gray-200 dark:border-slate-700 bg-gray-100 dark:bg-slate-900 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Status & Type</th>
                                            <th className="px-5 py-3 border-b-2 border-gray-200 dark:border-slate-700 bg-gray-100 dark:bg-slate-900 text-center text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {userAgents.map(agent => (
                                            <tr key={agent.id} className="hover:bg-gray-50 dark:hover:bg-slate-700/50">
                                                <td className="px-5 py-4 border-b border-gray-200 dark:border-slate-700 text-sm"><p className="text-gray-900 dark:text-white whitespace-no-wrap font-semibold">{agent.name}</p><p className="text-gray-600 dark:text-gray-400 whitespace-no-wrap text-xs">{agent.id}</p></td>
                                                <td className="px-5 py-4 border-b border-gray-200 dark:border-slate-700 text-sm"><span className={`relative inline-block px-3 py-1 font-semibold leading-tight rounded-full text-xs mr-2 ${agent.status === 'active' ? 'bg-green-200 text-green-900' : 'bg-yellow-200 text-yellow-900'}`}>{agent.status}</span><span className="bg-blue-200 text-blue-900 text-xs font-semibold px-2.5 py-0.5 rounded-full">{agent.type}</span></td>
                                                <td className="px-5 py-4 border-b border-gray-200 dark:border-slate-700 text-sm text-center">
                                                    {agent.status === 'active' ? 
                                                    <button onClick={() => onUpdateAgentStatus(agent.id, 'disabled')} className="text-yellow-600 hover:text-yellow-800 p-2 rounded-full hover:bg-yellow-100 dark:hover:bg-yellow-900/20" title="Disable Agent"><BanIcon className="w-5 h-5"/></button> :
                                                    <button onClick={() => onUpdateAgentStatus(agent.id, 'active')} className="text-green-500 hover:text-green-700 p-2 rounded-full hover:bg-green-100 dark:hover:bg-green-900/20" title="Enable Agent"><RestoreIcon className="w-5 h-5"/></button>}
                                                    <button onClick={() => onAdminDeleteAgent(agent.id)} className="text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-100 dark:hover:bg-red-900/20" title="Delete Agent"><TrashIcon className="w-5 h-5"/></button>
                                                </td>
                                            </tr>
                                        ))}
                                        {userAgents.length === 0 && (
                                            <tr>
                                                <td colSpan={3} className="text-center py-10 border-b border-gray-200 dark:border-slate-700">
                                                    <p className="text-gray-500 dark:text-gray-400">This user has not created any agents.</p>
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <ConfirmationModal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                onConfirm={handleDeleteConfirm}
                title="Delete User"
                confirmText="Delete"
                confirmButtonColor="red"
            >
                Are you sure you want to delete the user "<strong>{user.name}</strong>"? This will also delete all of their agents. This action cannot be undone.
            </ConfirmationModal>
            <ResetPasswordModal
                isOpen={isResetModalOpen}
                onClose={() => setIsResetModalOpen(false)}
                onConfirm={handleResetPasswordConfirm}
                userName={user.name}
            />
        </>
    );
};