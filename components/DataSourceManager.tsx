
import React, { useState } from 'react';

interface DataSourceManagerProps {
  context: string;
  setContext: (context: string) => void;
}

export const DataSourceManager: React.FC<DataSourceManagerProps> = ({ context, setContext }) => {
  const [text, setText] = useState(context);
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    setContext(text);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">Data Sources</h1>
      <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-200 mb-4">
          Document Content
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          To simulate uploading a document, paste its content here. The chatbot will use this text as its knowledge base.
        </p>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste your document content here (e.g., from a PDF, DOCX, or TXT file)..."
          className="w-full h-80 p-4 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
        <div className="mt-6 flex items-center justify-end">
          {isSaved && (
            <p className="text-green-500 mr-4 transition-opacity duration-300">
              Context saved successfully!
            </p>
          )}
          <button
            onClick={handleSave}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-blue-300"
          >
            Update Context
          </button>
        </div>
      </div>
    </div>
  );
};
