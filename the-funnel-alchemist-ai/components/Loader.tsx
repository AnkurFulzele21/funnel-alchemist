
import React from 'react';

const Loader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 bg-gray-800 rounded-lg shadow-2xl">
      <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-indigo-500 mb-4"></div>
      <h2 className="text-xl font-semibold text-gray-200 mb-2">The Alchemist is at Work...</h2>
      <p className="text-gray-400">Decoding 7-figure strategies to forge your marketing assets.</p>
    </div>
  );
};

export default Loader;
