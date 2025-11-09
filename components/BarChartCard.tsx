
import React from 'react';
import { DataPoint } from '../types';
import { ChartCard } from './ChartCard';

interface BarChartCardProps {
  data: DataPoint[];
}

const BarChartComponent: React.FC<BarChartCardProps> = ({ data }) => {
  return (
    <ChartCard title="Average Value by Category">
      <div className="flex items-center justify-center h-full text-gray-400">
        <p>Custom canvas chart implementation pending.</p>
      </div>
    </ChartCard>
  );
};

export const BarChartCard = React.memo(BarChartComponent);