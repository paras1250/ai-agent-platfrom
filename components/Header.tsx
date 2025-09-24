import React, { useState, useRef, useEffect } from 'react';
import { User } from '../types';
import { LogoutIcon } from './icons/LogoutIcon';

interface HeaderProps {
    sidebarOpen: boolean;
    setSidebarOpen: (open: boolean) => void;
    currentUser: User;
    onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({ setSidebarOpen, sidebarOpen, currentUser, onLogout }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [dropdownRef]);


  return (
    <header className="flex items-center justify-between px-6 py-4 bg-white dark:bg-slate-800 border-b dark:border-slate-700">
      <div className="flex items-center">
        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-gray-500 focus:outline-none md:hidden">
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 6H20M4 12H20M4 18H11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
      <div className="flex items-center">
        <div className="relative" ref={dropdownRef}>
            <button onClick={() => setDropdownOpen(prev => !prev)} className="flex items-center gap-3 focus:outline-none">
              <span className="text-gray-700 dark:text-gray-200 font-medium hidden sm:block">{currentUser.name}</span>
              <div className="relative z-10 block w-8 h-8 overflow-hidden rounded-full shadow">
                <img className="object-cover w-full h-full" src={`https://ui-avatars.com/api/?name=${currentUser.name}&background=0D8ABC&color=fff`} alt="Your avatar" />
              </div>
            </button>
            {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-700 rounded-md overflow-hidden shadow-xl z-10">
                    <a href="#" onClick={(e) => { e.preventDefault(); onLogout(); }} className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-slate-100 dark:hover:bg-slate-600">
                        <LogoutIcon className="w-5 h-5" />
                        <span>Logout</span>
                    </a>
                </div>
            )}
        </div>
      </div>
    </header>
  );
};