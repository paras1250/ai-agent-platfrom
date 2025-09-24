import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, Agent } from '../types';
import { getChatResponse } from '../services/geminiService';
import { SendIcon } from './icons/SendIcon';

const UserAvatar = () => (
    <div className="flex items-center justify-center h-8 w-8 rounded-full bg-blue-500 text-white font-bold flex-shrink-0">
      U
    </div>
);

const AIAvatar = () => (
    <div className="flex items-center justify-center h-8 w-8 rounded-full bg-slate-600 text-white font-bold flex-shrink-0">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 16v-2m8-8h2M4 12H2m15.364 6.364l1.414 1.414M4.222 4.222l1.414 1.414m12.728 0l-1.414 1.414M5.636 18.364l-1.414 1.414M12 16a4 4 0 110-8 4 4 0 010 8z"></path></svg>
    </div>
);


const MessageBubble: React.FC<{ message: ChatMessage }> = ({ message }) => {
  const isUser = message.sender === 'user';
  return (
    <div className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : ''}`}>
      {isUser ? <UserAvatar/> : <AIAvatar/>}
      <div className={`p-3 rounded-lg max-w-xl shadow-sm ${isUser ? 'bg-blue-500 text-white' : 'bg-white dark:bg-slate-700'}`}>
        <p className="text-sm" style={{ whiteSpace: 'pre-wrap' }}>{message.text}</p>
      </div>
    </div>
  );
};

const LoadingBubble: React.FC = () => (
    <div className="flex items-start gap-3">
        <AIAvatar/>
        <div className="p-3 rounded-lg bg-white dark:bg-slate-700 flex items-center space-x-2 shadow-sm">
            <span className="block w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></span>
            <span className="block w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
            <span className="block w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
        </div>
    </div>
);

export const ChatInterface: React.FC<{ agent: Agent }> = ({ agent }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { sender: 'ai', text: `Hello! I am ${agent.name}. How can I help you today?` }
  ]);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatContainerRef.current?.scrollTo(0, chatContainerRef.current.scrollHeight);
  }, [messages, isLoading]);
  
  useEffect(() => {
    // Reset chat when agent changes
    setMessages([
      { sender: 'ai', text: `Hello! I am ${agent.name}. How can I help you today based on my knowledge?` }
    ]);
  }, [agent]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim() || isLoading) return;

    const newMessages: ChatMessage[] = [...messages, { sender: 'user', text: userInput }];
    setMessages(newMessages);
    const currentInput = userInput;
    setUserInput('');
    setIsLoading(true);

    try {
      const aiResponse = await getChatResponse(currentInput, agent);
      setMessages(prev => [...prev, { sender: 'ai', text: aiResponse }]);
    } catch (error) {
      setMessages(prev => [...prev, { sender: 'ai', text: 'Sorry, I encountered an error. Please try again.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-100 dark:bg-slate-900 rounded-b-lg">
        <div ref={chatContainerRef} className="flex-1 space-y-6 overflow-y-auto p-6">
            {messages.map((msg, index) => (
                <MessageBubble key={index} message={msg} />
            ))}
            {isLoading && <LoadingBubble />}
        </div>
        <div className="p-4 bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700">
            <form onSubmit={handleSendMessage} className="flex items-center space-x-3">
                <input
                    type="text"
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    placeholder={`Ask ${agent.name} a question...`}
                    className="flex-1 p-3 bg-slate-100 dark:bg-slate-700 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
                    disabled={isLoading}
                />
                <button
                    type="submit"
                    className="p-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-blue-400 disabled:cursor-not-allowed transition-colors"
                    disabled={isLoading || !userInput.trim()}
                    aria-label="Send message"
                >
                    <SendIcon className="w-6 h-6"/>
                </button>
            </form>
        </div>
    </div>
  );
};