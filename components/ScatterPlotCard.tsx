
import React from 'react';
import { DataPoint } from '../types';
import { ChartCard } from './ChartCard';

interface ScatterPlotCardProps {
  data: DataPoint[];
}

const ScatterPlotComponent: React.FC<ScatterPlotCardProps> = ({ data }) => {
  return (
    <ChartCard title="Value Correlation">
       <div className="flex items-center justify-center h-full text-gray-400">
            <p>Custom canvas chart implementation pending.</p>
        </div>
    </ChartCard>
  );
};

export const ScatterPlotCard = React.memo(ScatterPlotComponent);