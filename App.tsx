import React, { useState, useCallback, useMemo } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { AgentManager } from './components/AgentManager';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { Settings } from './components/Settings';
import { Login } from './components/Login';
import { Register } from './components/Register';
import { AddAgentModal } from './components/AddAgentModal';
import { DeleteConfirmationModal } from './components/DeleteConfirmationModal';
import { View, Agent, User } from './types';

// --- MOCK DATABASE ---
const mockUsers: User[] = [
    { id: 'user-1', username: 'admin', password: 'admin123', name: 'Admin User', email: 'admin@conversio.ai', role: 'admin', organization: { name: 'Conversio AI HQ' }, status: 'active', joinedAt: '2023-01-15', lastLoginAt: new Date().toISOString() },
    { id: 'user-2', username: 'user', password: 'user123', name: 'Alex Doe', email: 'alex.doe@acme.inc', role: 'user', organization: { name: 'Acme Inc.' }, status: 'active', joinedAt: '2023-08-20', lastLoginAt: '2023-10-26T10:00:00Z' },
    { id: 'user-3', username: 'emily', password: 'password', name: 'Emily Carter', email: 'emily.carter@innovate.llc', role: 'user', organization: { name: 'Innovate LLC' }, status: 'suspended', joinedAt: '2023-09-01', lastLoginAt: '2023-10-25T14:30:00Z' },
];

const mockAgents: Agent[] = [
    { id: 'agent-1', ownerId: 'user-2', name: 'SupportBot Pro', description: 'Handles customer support queries for SaaS products.', dataSourceContext: 'Our pricing plans are Starter ($10/mo), Pro ($50/mo), and Enterprise ($200/mo). To reset your password, go to the account settings page.', apiKey: 'af_sk_1a2b3c4d5e6f7g8h9i0j', createdAt: '2023-10-26', type: 'Support', status: 'active' },
    { id: 'agent-2', ownerId: 'user-2', name: 'E-commerce Helper', description: 'Answers questions about products, shipping, and returns.', dataSourceContext: 'We offer free 3-5 day shipping on all orders. Returns are accepted within 30 days of purchase for a full refund. Our most popular product is the "Quantum Widget".', apiKey: 'af_sk_k1l2m3n4o5p6q7r8s9t0', createdAt: '2023-10-25', type: 'E-commerce', status: 'active' },
    { id: 'agent-3', ownerId: 'user-3', name: 'Internal HR Assistant', description: 'Provides information on company policies and benefits.', dataSourceContext: 'Employees get 20 days of paid time off per year. Our health insurance provider is HealthFirst. The next company holiday is on December 25th.', apiKey: 'af_sk_u1v2w3x4y5z6a7b8c9d0', createdAt: '2023-10-24', type: 'HR', status: 'disabled' },
    { id: 'agent-4', ownerId: 'user-2', name: 'Lead Gen Bot', description: 'Qualifies website leads for sales team.', dataSourceContext: 'To qualify for a demo, please provide your company size and primary use case.', apiKey: 'af_sk_e1f2g3h4i5j6k7l8m9n0', createdAt: '2023-10-22', type: 'Other', status: 'active' },

];
// --- END MOCK DATABASE ---


const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>(View.Dashboard);
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [agents, setAgents] = useState<Agent[]>(mockAgents);
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [agentToDelete, setAgentToDelete] = useState<Agent | null>(null);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [authView, setAuthView] = useState<'login' | 'register'>('login');

  const handleLogin = (username: string, password: string): { success: boolean, message: string } => {
    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
        if (user.status === 'suspended') {
            return { success: false, message: 'Your account has been suspended.' };
        }
        setCurrentUser(user);
        setActiveView(View.Dashboard); // Reset to dashboard on login
        setSelectedAgent(null); // Clear selected agent
        
        // Update last login time
        setUsers(prevUsers => prevUsers.map(u => u.id === user.id ? { ...u, lastLoginAt: new Date().toISOString() } : u));
        
        return { success: true, message: '' };
    }
    return { success: false, message: 'Invalid username or password.' };
  };

  const handleRegister = (name: string, username: string, email: string, password: string): { success: boolean, message: string } => {
    if (users.some(u => u.username === username)) {
        return { success: false, message: 'Username is already taken.' };
    }
    const newUser: User = {
        id: `user-${Date.now()}`,
        username,
        password,
        name,
        email,
        role: 'user',
        organization: { name: `${name}'s Company` },
        status: 'active',
        joinedAt: new Date().toISOString(),
        lastLoginAt: new Date().toISOString(),
    };
    setUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    setActiveView(View.Dashboard);
    setSelectedAgent(null);
    return { success: true, message: 'Registration successful!' };
  };


  const handleLogout = () => {
    setCurrentUser(null);
    setAuthView('login');
  };

  const openAddModal = () => setIsAddModalOpen(true);
  const closeAddModal = () => setIsAddModalOpen(false);

  const confirmAddAgent = (name: string, description: string) => {
    if (name.trim() && currentUser) {
      const newAgent: Agent = {
        id: `agent-${Date.now()}`,
        ownerId: currentUser.id,
        name: name,
        description: description || 'A newly created agent.',
        dataSourceContext: '',
        apiKey: `af_sk_${Math.random().toString(36).substring(2)}`,
        createdAt: new Date().toISOString().split('T')[0],
        type: 'Other',
        status: 'active',
      };
      setAgents(prev => [newAgent, ...prev]);
      setSelectedAgent(newAgent);
      if(activeView !== View.Agents) setActiveView(View.Agents);
      closeAddModal();
    }
  };

  const openDeleteModal = (agent: Agent) => {
    setAgentToDelete(agent);
    setIsDeleteModalOpen(true);
  };
  
  const closeDeleteModal = () => {
    setAgentToDelete(null);
    setIsDeleteModalOpen(false);
  };

  const confirmDeleteAgent = () => {
    if (agentToDelete) {
      setAgents(prev => prev.filter(a => a.id !== agentToDelete.id));
      if (selectedAgent?.id === agentToDelete.id) {
        setSelectedAgent(null);
      }
      closeDeleteModal();
    }
  };
  
  const handleAdminDeleteAgent = (agentId: string) => {
      setAgents(prev => prev.filter(a => a.id !== agentId));
      if (selectedAgent?.id === agentId) {
        setSelectedAgent(null);
      }
  };

  const handleAdminDeleteUser = (userId: string) => {
    // Cascade delete: remove user and all their agents
    setAgents(prev => prev.filter(a => a.ownerId !== userId));
    setUsers(prev => prev.filter(u => u.id !== userId));
  };

  const updateAgentContext = (agentId: string, context: string) => {
    const updatedAgents = agents.map(agent => 
      agent.id === agentId ? { ...agent, dataSourceContext: context } : agent
    );
    setAgents(updatedAgents);
    
    if (selectedAgent && selectedAgent.id === agentId) {
        setSelectedAgent(prev => prev ? {...prev, dataSourceContext: context} : null);
    }
  };
  
  const handleUpdateUser = (updatedUser: User) => {
      setCurrentUser(updatedUser);
      setUsers(prevUsers => prevUsers.map(u => u.id === updatedUser.id ? updatedUser : u));
  };

  const handleUpdateUserStatus = (userId: string, status: 'active' | 'suspended') => {
      setUsers(prevUsers => prevUsers.map(u => u.id === userId ? { ...u, status } : u));
  };
  
  const handleUpdateAgentStatus = (agentId: string, status: 'active' | 'disabled') => {
      setAgents(prevAgents => prevAgents.map(a => a.id === agentId ? { ...a, status } : a));
  };

  const handleResetUserPassword = (userId: string, newPassword: string) => {
    setUsers(prevUsers => prevUsers.map(u => u.id === userId ? { ...u, password: newPassword } : u));
  };

  const userAgents = useMemo(() => {
    if (!currentUser) return [];
    if (currentUser.role === 'admin') return agents;
    // Regular users should only see their own active agents
    return agents.filter(agent => agent.ownerId === currentUser.id && agent.status === 'active');
  }, [currentUser, agents]);


  const renderContent = useCallback(() => {
    if (!currentUser) return null; // Should not happen if this component is rendered

    switch (activeView) {
      case View.Admin:
        return currentUser.role === 'admin' ? 
            <AdminDashboard 
                users={users} 
                agents={agents}
                onUpdateUserStatus={handleUpdateUserStatus}
                onUpdateAgentStatus={handleUpdateAgentStatus}
                onAdminDeleteAgent={handleAdminDeleteAgent}
                onAdminDeleteUser={handleAdminDeleteUser}
                onResetUserPassword={handleResetUserPassword}
            /> : 
            <Dashboard user={currentUser} setActiveView={setActiveView} onNewAgentClick={openAddModal} />;
      case View.Agents:
        return <AgentManager 
                  agents={userAgents} 
                  selectedAgent={selectedAgent} 
                  setSelectedAgent={setSelectedAgent} 
                  updateAgentContext={updateAgentContext}
                  onAddAgent={openAddModal}
                  onDeleteAgent={openDeleteModal}
                />;
      case View.Analytics:
        return <AnalyticsDashboard />;
      case View.Settings:
        return <Settings currentUser={currentUser} onUpdateUser={handleUpdateUser} />;
      case View.Dashboard:
      default:
        return <Dashboard user={currentUser} setActiveView={setActiveView} onNewAgentClick={openAddModal} />;
    }
  }, [activeView, agents, users, selectedAgent, currentUser, userAgents]);

  if (!currentUser) {
    if (authView === 'register') {
        return <Register onRegister={handleRegister} onSwitchToLogin={() => setAuthView('login')} />;
    }
    return <Login onLogin={handleLogin} onSwitchToRegister={() => setAuthView('register')} />;
  }

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-900 text-gray-800 dark:text-gray-200 font-sans">
      <Sidebar user={currentUser} activeView={activeView} setActiveView={setActiveView} isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} currentUser={currentUser} onLogout={handleLogout} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-50 dark:bg-slate-900">
          <div className="container mx-auto px-6 py-8 h-full">
            {renderContent()}
          </div>
        </main>
      </div>
       <AddAgentModal
        isOpen={isAddModalOpen}
        onClose={closeAddModal}
        onConfirm={confirmAddAgent}
       />
       <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={closeDeleteModal}
        onConfirm={confirmDeleteAgent}
        agentName={agentToDelete?.name || ''}
      />
    </div>
  );
};

export default App;