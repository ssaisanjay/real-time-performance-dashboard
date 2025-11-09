import React from 'react';
import { PerformanceMonitor } from './PerformanceMonitor';

interface HeaderProps {
  isPaused: boolean;
  onTogglePause: () => void;
  updateInterval: number;
  onIntervalChange: (interval: number) => void;
  timeRange: string;
  onTimeRangeChange: (range: string) => void;
}

const PlayIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path fillRule="evenodd" d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.647c1.295.742 1.295 2.545 0 3.286L7.279 20.99c-1.25.717-2.779-.217-2.779-1.643V5.653z" clipRule="evenodd" />
  </svg>
);

const PauseIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path fillRule="evenodd" d="M6.75 5.25a.75.75 0 00-.75.75v12a.75.75 0 00.75.75h3a.75.75 0 00.75-.75v-12a.75.75 0 00-.75-.75h-3zm7.5 0a.75.75 0 00-.75.75v12a.75.75 0 00.75.75h3a.75.75 0 00.75-.75v-12a.75.75 0 00-.75-.75h-3z" clipRule="evenodd" />
  </svg>
);

export const Header: React.FC<HeaderProps> = ({ isPaused, onTogglePause, updateInterval, onIntervalChange, timeRange, onTimeRangeChange }) => {
  const timeRanges = [
    { key: 'live', label: 'Live' },
    { key: '1m', label: '1m' },
    { key: '5m', label: '5m' },
    { key: '1h', label: '1h' },
  ];

  return (
    <header className="bg-gray-800/80 backdrop-blur-sm border-b border-gray-700 shadow-lg p-4 flex justify-between items-center sticky top-0 z-10 flex-wrap gap-4">
      <h1 className="text-xl md:text-2xl font-bold text-cyan-400">Real-Time Performance Dashboard</h1>
      <div className="flex items-center gap-4">
        <div className="flex items-center bg-gray-700 rounded-md p-1">
          {timeRanges.map(range => (
            <button
              key={range.key}
              onClick={() => onTimeRangeChange(range.key)}
              className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
                timeRange === range.key
                  ? 'bg-cyan-500 text-white shadow'
                  : 'text-gray-300 hover:bg-gray-600'
              }`}
            >
              {range.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
           <label htmlFor="speed-slider" className="text-sm font-medium text-gray-400">Speed</label>
           <input
             id="speed-slider"
             type="range"
             min="10"
             max="1000"
             step="10"
             value={updateInterval}
             onChange={(e) => onIntervalChange(Number(e.target.value))}
             className="w-24 h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer"
           />
           <span className="text-sm font-mono w-12 text-right">{updateInterval}ms</span>
        </div>
        <button
          onClick={onTogglePause}
          className="p-2 rounded-full bg-gray-700 hover:bg-cyan-500 text-white transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-400"
          aria-label={isPaused ? "Play" : "Pause"}
        >
          {isPaused ? <PlayIcon className="h-5 w-5" /> : <PauseIcon className="h-5 w-5" />}
        </button>
        <PerformanceMonitor />
      </div>
    </header>
  );
};
