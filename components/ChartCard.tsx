
import React from 'react';

export const ChartCard: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => {
  return (
    <div className="bg-gray-800/50 backdrop-blur-md border border-gray-700 rounded-lg shadow-xl p-4 h-full flex flex-col">
      <h2 className="text-lg font-semibold text-cyan-300 mb-4">{title}</h2>
      <div className="flex-grow w-full h-full">
        {children}
      </div>
    </div>
  );
};
