import React, { useState } from 'react';
import { useDataStream } from '../hooks/useDataStream';
import { Header } from './Header';
import { LineChartCard } from './LineChartCard';
import { BarChartCard } from './BarChartCard';
import { ScatterPlotCard } from './ScatterPlotCard';
import { DataTable } from './DataTable';

export const Dashboard: React.FC = () => {
  const [isPaused, setIsPaused] = useState(false);
  const [updateInterval, setUpdateInterval] = useState(100);
  const [timeRange, setTimeRange] = useState('live');
  const { data } = useDataStream(updateInterval, isPaused, timeRange);

  return (
    <div className="flex flex-col h-screen">
      <Header
        isPaused={isPaused}
        onTogglePause={() => setIsPaused(!isPaused)}
        updateInterval={updateInterval}
        onIntervalChange={(interval) => setUpdateInterval(interval)}
        timeRange={timeRange}
        onTimeRangeChange={setTimeRange}
      />
      <div className="flex-grow p-4 overflow-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-6">
          <div className="lg:col-span-2 2xl:col-span-2">
            <LineChartCard data={data} />
          </div>
          <DataTable data={data} />
          <BarChartCard data={data} />
          <ScatterPlotCard data={data} />
        </div>
      </div>
    </div>
  );
};
