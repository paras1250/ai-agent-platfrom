import React, { useState, useEffect } from 'react';
import { Agent } from '../types';
import { ChatInterface } from './ChatInterface';
import { TrashIcon } from './icons/TrashIcon';
import { ClipboardIcon } from './icons/ClipboardIcon';
import { CodeIcon } from './icons/CodeIcon';
import { PlusIcon } from './icons/PlusIcon';


const CodeBlock: React.FC<{ code: string }> = ({ code }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="bg-slate-900 rounded-lg p-4 relative font-mono text-sm">
            <pre className="text-slate-300 overflow-x-auto">
                <code>{code}</code>
            </pre>
            <button
                onClick={handleCopy}
                className="absolute top-2.5 right-2.5 bg-slate-700 hover:bg-slate-600 text-slate-200 text-xs font-bold py-1 px-2 rounded-md transition-colors flex items-center gap-1"
                aria-label="Copy code"
            >
                <ClipboardIcon className="w-3 h-3"/>
                {copied ? 'Copied!' : 'Copy'}
            </button>
        </div>
    );
};

const KnowledgeTab: React.FC<{agent: Agent; updateAgentContext: (agentId: string, context: string) => void;}> = ({ agent, updateAgentContext }) => {
    const [text, setText] = useState(agent.dataSourceContext);
    const [isSaved, setIsSaved] = useState(false);

    useEffect(() => {
        setText(agent.dataSourceContext);
    }, [agent]);

    const handleSave = () => {
        updateAgentContext(agent.id, text);
        setIsSaved(true);
        setTimeout(() => setIsSaved(false), 3000);
    };

    return (
        <div className="h-full flex flex-col">
            <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-200 mb-4">
                Knowledge Base
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
                Paste document content here. The agent will use this text as its knowledge to answer questions.
            </p>
            <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Paste your document content here..."
                className="w-full flex-1 p-4 border border-slate-300 dark:border-slate-600 rounded-lg bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors"
            />
            <div className="mt-4 flex items-center justify-end">
                {isSaved && <p className="text-green-500 mr-4 transition-opacity duration-300 text-sm">Context saved!</p>}
                <button onClick={handleSave} className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-800 transition-colors">
                    Update Context
                </button>
            </div>
        </div>
    );
};

const SettingsTab: React.FC<{ agent: Agent }> = ({ agent }) => {
    const embedScript = `<script>
  window.agentForgeConfig = {
    apiKey: "${agent.apiKey}",
    agentId: "${agent.id}"
  };
</script>
<script src="https://cdn.agentforge.com/widget.js" defer></script>`;

    return (
        <div className="space-y-8">
            <div>
                <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-200 mb-2 flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" /></svg>
                  API Key
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">Use this key for direct API integrations.</p>
                <CodeBlock code={agent.apiKey} />
            </div>
            <div>
                 <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-200 mb-2 flex items-center gap-2">
                  <CodeIcon className="w-5 h-5"/>
                  Embeddable Widget
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">Paste this script into your website's HTML to add the chat widget.</p>
                <CodeBlock code={embedScript} />
            </div>
        </div>
    );
};


interface AgentManagerProps {
  agents: Agent[];
  selectedAgent: Agent | null;
  setSelectedAgent: (agent: Agent | null) => void;
  updateAgentContext: (agentId: string, context: string) => void;
  onAddAgent: () => void;
  onDeleteAgent: (agent: Agent) => void;
}

export const AgentManager: React.FC<AgentManagerProps> = ({ agents, selectedAgent, setSelectedAgent, updateAgentContext, onAddAgent, onDeleteAgent }) => {
  const [activeTab, setActiveTab] = useState('Chat');

  useEffect(() => {
    // If the currently selected agent is not in the new list of agents, deselect it.
    if (selectedAgent && !agents.find(a => a.id === selectedAgent.id)) {
        setSelectedAgent(null);
    }
  }, [agents, selectedAgent, setSelectedAgent]);


  useEffect(() => {
    // Reset to chat tab when agent changes
    setActiveTab('Chat');
  }, [selectedAgent]);

  const renderTabContent = () => {
      if (!selectedAgent) return null;
      switch(activeTab) {
          case 'Knowledge':
              return <KnowledgeTab agent={selectedAgent} updateAgentContext={updateAgentContext} />;
          case 'Settings':
              return <SettingsTab agent={selectedAgent} />;
          case 'Chat':
          default:
              return <ChatInterface agent={selectedAgent} />;
      }
  };

  const TabButton: React.FC<{tabName: string}> = ({ tabName }) => (
    <button 
        onClick={() => setActiveTab(tabName)}
        className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === tabName ? 'border-blue-500 text-blue-500' : 'border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'}`}
    >
        {tabName}
    </button>
  );

  return (
    <div className="h-full">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">Agent Management</h1>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 h-[calc(100%-4.5rem)]">
            <div className="lg:col-span-1 h-full">
                <div className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-md h-full flex flex-col">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-semibold">Your Agents</h2>
                        <button 
                            onClick={onAddAgent} 
                            className="flex items-center gap-1 text-sm bg-blue-600 text-white py-1.5 px-3 rounded-lg hover:bg-blue-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-800"
                        >
                            <PlusIcon className="w-4 h-4" />
                            New
                        </button>
                    </div>
                    <ul className="space-y-2 overflow-y-auto pr-2 -mr-2">
                        {agents.map(agent => (
                            <li key={agent.id} className="relative group">
                                <button
                                    onClick={() => setSelectedAgent(agent)}
                                    className={`w-full text-left p-3 rounded-lg transition-all duration-200 transform ${
                                        selectedAgent?.id === agent.id 
                                        ? 'bg-blue-600 text-white shadow-lg' 
                                        : 'hover:bg-slate-100 dark:hover:bg-slate-700 hover:translate-x-1'
                                    }`}
                                >
                                    <h3 className="font-semibold">{agent.name}</h3>
                                    <p className={`text-sm truncate ${selectedAgent?.id === agent.id ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'}`}>{agent.description}</p>
                                </button>
                                 <button
                                    onClick={(e) => { e.stopPropagation(); onDeleteAgent(agent); }}
                                    className="absolute top-1/2 -translate-y-1/2 right-3 p-1.5 rounded-full text-slate-400 hover:bg-red-100 hover:text-red-500 dark:hover:bg-slate-600 dark:hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                                    aria-label={`Delete ${agent.name}`}
                                >
                                    <TrashIcon className="w-4 h-4" />
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="lg:col-span-3 h-full">
                <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md h-full flex flex-col">
                {selectedAgent ? (
                    <>
                        <div className="border-b border-slate-200 dark:border-slate-700 px-4">
                            <nav className="-mb-px flex space-x-4" aria-label="Tabs">
                                <TabButton tabName="Chat" />
                                <TabButton tabName="Knowledge" />
                                <TabButton tabName="Settings" />
                            </nav>
                        </div>
                        <div className="p-1 pt-0 flex-1 h-0">
                           {renderTabContent()}
                        </div>
                    </>
                ) : (
                    <div className="flex items-center justify-center h-full">
                        <div className="text-center">
                            <svg className="mx-auto h-12 w-12 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                <path vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 13h6m-3-3v6m-9 1V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                            </svg>
                            <h2 className="mt-2 text-xl font-semibold text-gray-700 dark:text-gray-200">Select an agent</h2>
                            <p className="text-gray-500 dark:text-gray-400 mt-1">Choose an agent from the list to start or create a new one.</p>
                        </div>
                    </div>
                )}
                </div>
            </div>
        </div>
    </div>
  );
};