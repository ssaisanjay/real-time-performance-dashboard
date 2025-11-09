
import React from 'react';
import { usePerformanceMonitor } from '../hooks/usePerformanceMonitor';

export const PerformanceMonitor: React.FC = () => {
  const { fps } = usePerformanceMonitor();
  const fpsColor = fps >= 55 ? 'text-green-400' : fps >= 40 ? 'text-yellow-400' : 'text-red-400';

  return (
    <div className="flex items-center gap-2 bg-gray-700/50 px-3 py-1.5 rounded-md text-sm">
      <span className="font-medium text-gray-400">FPS</span>
      <span className={`font-mono font-bold text-lg w-8 text-right ${fpsColor}`}>{fps}</span>
    </div>
  );
};
