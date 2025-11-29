
import React from 'react';
import { Remarkable } from 'remarkable';

interface OutputDisplayProps {
  content: string;
  onReset: () => void;
}

const md = new Remarkable({
  html: true,
  breaks: true,
  linkify: true,
});

const OutputDisplay: React.FC<OutputDisplayProps> = ({ content, onReset }) => {
  const renderedHtml = md.render(content);
  
  return (
    <div className="w-full max-w-4xl mx-auto p-4 sm:p-8 bg-gray-800 rounded-xl shadow-2xl border border-gray-700">
      <h2 className="text-3xl font-bold text-center mb-6 text-indigo-400">Your Actionable Marketing Asset</h2>
      <div 
        className="prose prose-invert max-w-none prose-h3:text-indigo-400 prose-h4:text-gray-300 prose-strong:text-white"
        dangerouslySetInnerHTML={{ __html: renderedHtml }}
      />
      <div className="mt-8 text-center">
        <button
          onClick={onReset}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-lg transition duration-300 ease-in-out transform hover:scale-105 shadow-lg"
        >
          Create Another Asset
        </button>
      </div>
    </div>
  );
};

export default OutputDisplay;
