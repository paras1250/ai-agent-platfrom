import React, { useState, useEffect } from 'react';
import { User } from '../types';
import { UserIcon } from './icons/UserIcon';
import { BuildingOfficeIcon } from './icons/BuildingOfficeIcon';


interface SettingsProps {
    currentUser: User;
    onUpdateUser: (user: User) => void;
}

const SettingsCard: React.FC<{ title: string; description: string; icon: React.ReactNode; children: React.ReactNode }> = ({ title, description, icon, children }) => (
    <div className="bg-white dark:bg-slate-800 p-8 rounded-lg shadow-md">
        <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center bg-blue-100 dark:bg-blue-900/40 rounded-lg text-blue-600 dark:text-blue-400">
                {icon}
            </div>
            <div>
                <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100">{title}</h2>
                <p className="text-gray-600 dark:text-gray-400 mt-1">{description}</p>
            </div>
        </div>
        <div className="mt-6">
            {children}
        </div>
    </div>
);

const FormField: React.FC<{ label: string; id: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; type?: string; readOnly?: boolean }> = ({ label, id, value, onChange, type = "text", readOnly = false }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            {label}
        </label>
        <input
            type={type}
            id={id}
            value={value}
            onChange={onChange}
            readOnly={readOnly}
            className={`mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm ${readOnly ? 'opacity-70 cursor-not-allowed' : ''}`}
        />
    </div>
);

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const Settings: React.FC<SettingsProps> = ({ currentUser, onUpdateUser }) => {
    const [profile, setProfile] = useState({ name: currentUser.name, email: currentUser.email });
    const [organization, setOrganization] = useState({ name: currentUser.organization.name });
    const [showSuccess, setShowSuccess] = useState(false);
    const [emailError, setEmailError] = useState('');

    useEffect(() => {
        setProfile({ name: currentUser.name, email: currentUser.email });
        setOrganization({ name: currentUser.organization.name });
    }, [currentUser]);

    const handleProfileSave = (e: React.FormEvent) => {
        e.preventDefault();
        if (!emailRegex.test(profile.email)) {
            setEmailError('Please enter a valid email address.');
            return;
        }
        
        setEmailError('');
        onUpdateUser({
            ...currentUser,
            name: profile.name,
            email: profile.email,
        });
        triggerSuccessMessage();
    };

    const handleOrgSave = (e: React.FormEvent) => {
        e.preventDefault();
        onUpdateUser({
            ...currentUser,
            organization: {
                name: organization.name,
            }
        });
        triggerSuccessMessage();
    };
    
    const triggerSuccessMessage = () => {
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
    }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">Settings</h1>

      <div className="space-y-8">
        <SettingsCard 
            title="Profile" 
            description="Manage your personal information."
            icon={<UserIcon className="w-6 h-6"/>}
        >
            <form onSubmit={handleProfileSave} className="space-y-4">
                <FormField
                    label="Full Name"
                    id="fullName"
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                />
                <div>
                    <FormField
                        label="Email Address"
                        id="email"
                        value={profile.email}
                        onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                    />
                    {emailError && <p className="mt-1 text-sm text-red-500">{emailError}</p>}
                </div>
                <div className="flex justify-end pt-2">
                    <button type="submit" className="px-5 py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-800 transition-colors">
                        Save Profile
                    </button>
                </div>
            </form>
        </SettingsCard>

        <SettingsCard 
            title="Organization" 
            description="Manage your organization's settings."
            icon={<BuildingOfficeIcon className="w-6 h-6" />}
        >
             <form onSubmit={handleOrgSave} className="space-y-4">
                <FormField
                    label="Organization Name"
                    id="orgName"
                    value={organization.name}
                    onChange={(e) => setOrganization({ name: e.target.value })}
                />
                <div className="flex justify-end pt-2">
                    <button type="submit" className="px-5 py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-800 transition-colors">
                        Save Organization
                    </button>
                </div>
            </form>
        </SettingsCard>
        
        {/* Success Toast */}
        <div
            aria-live="assertive"
            className="fixed inset-0 flex items-end justify-center px-4 py-6 pointer-events-none sm:p-6 sm:items-start sm:justify-end z-50"
          >
            <div className={`transform transition-all duration-300 ease-in-out ${showSuccess ? 'translate-y-0 opacity-100 sm:translate-x-0' : 'translate-y-2 opacity-0 sm:translate-y-0 sm:translate-x-2'}`}>
              <div className="p-4 bg-green-500 dark:bg-green-600 border border-green-600 dark:border-green-700 rounded-lg shadow-lg">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <svg className="h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-white">
                      Saved successfully!
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

      </div>
    </div>
  );
};