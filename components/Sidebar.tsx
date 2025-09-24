import React from 'react';
import { View, User } from '../types';
import { DashboardIcon } from './icons/DashboardIcon';
import { AgentsIcon } from './icons/AgentsIcon';
import { AnalyticsIcon } from './icons/AnalyticsIcon';
import { SettingsIcon } from './icons/SettingsIcon';
import { AdminIcon } from './icons/AdminIcon';

interface SidebarProps {
  user: User;
  activeView: View;
  setActiveView: (view: View) => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const navItems = [
  { view: View.Dashboard, icon: DashboardIcon, adminOnly: false },
  { view: View.Agents, icon: AgentsIcon, adminOnly: false },
  { view: View.Analytics, icon: AnalyticsIcon, adminOnly: false },
  { view: View.Settings, icon: SettingsIcon, adminOnly: false },
  { view: View.Admin, icon: AdminIcon, adminOnly: true },
];

const NavItem: React.FC<{
  view: View;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  isActive: boolean;
  onClick: () => void;
}> = ({ view, icon: Icon, isActive, onClick }) => (
  <a
    href="#"
    onClick={(e) => {
      e.preventDefault();
      onClick();
    }}
    className={`flex items-center px-4 py-3 transition-colors duration-200 transform rounded-lg ${
      isActive
        ? 'bg-blue-600 text-white'
        : 'text-gray-600 dark:text-gray-300 hover:bg-slate-200 dark:hover:bg-slate-700'
    }`}
  >
    <Icon className="w-5 h-5" />
    <span className="mx-4 font-medium">{view}</span>
  </a>
);

export const Sidebar: React.FC<SidebarProps> = ({ user, activeView, setActiveView, isOpen, setIsOpen }) => {
  const handleNavClick = (view: View) => {
    setActiveView(view);
    if (window.innerWidth < 768) {
        setIsOpen(false);
    }
  }
  
  const availableNavItems = navItems.filter(item => !item.adminOnly || user.role === 'admin');

  return (
    <>
        <div className={`fixed inset-y-0 left-0 z-30 w-64 px-4 py-5 overflow-y-auto bg-white dark:bg-slate-800 border-r dark:border-slate-700 transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out md:relative md:translate-x-0`}>
          <div className="flex items-center justify-between mb-10">
            <div className="text-2xl font-bold text-gray-800 dark:text-white flex items-center">
                <svg className="w-8 h-8 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 16v-2m8-8h2M4 12H2m15.364 6.364l1.414 1.414M4.222 4.222l1.414 1.414m12.728 0l-1.414 1.414M5.636 18.364l-1.414 1.414M12 16a4 4 0 110-8 4 4 0 010 8z"></path></svg>
                <span>AgentForge</span>
            </div>
          </div>
          <nav className="space-y-2">
            {availableNavItems.map((item) => (
              <NavItem
                key={item.view}
                view={item.view}
                icon={item.icon}
                isActive={activeView === item.view}
                onClick={() => handleNavClick(item.view)}
              />
            ))}
          </nav>
        </div>
        {isOpen && <div className="fixed inset-0 z-20 bg-black opacity-50 md:hidden" onClick={() => setIsOpen(false)}></div>}
    </>
  );
};