
import React, { useMemo } from 'react';
import { DataPoint } from '../types';
import { ChartCard } from './ChartCard';

interface DataTableProps {
    data: DataPoint[];
}

const DataTableComponent: React.FC<DataTableProps> = ({ data }) => {
    const reversedData = useMemo(() => [...data].reverse().slice(0, 100), [data]);

    return (
        <ChartCard title="Live Data Feed (Last 100 points)">
            <div className="overflow-y-auto h-full pr-2">
                <table className="w-full text-sm text-left text-gray-400">
                    <thead className="text-xs text-cyan-300 uppercase bg-gray-700/50 sticky top-0">
                        <tr>
                            <th scope="col" className="px-4 py-2">Timestamp</th>
                            <th scope="col" className="px-4 py-2">Value</th>
                            <th scope="col" className="px-4 py-2">Value2</th>
                            <th scope="col" className="px-4 py-2">Category</th>
                        </tr>
                    </thead>
                    <tbody className="font-mono">
                        {reversedData.map((point) => (
                            <tr key={point.timestamp} className="border-b border-gray-700 hover:bg-gray-700/50">
                                <td className="px-4 py-1">{new Date(point.timestamp).toLocaleTimeString()}</td>
                                <td className="px-4 py-1">{point.value.toFixed(2)}</td>
                                <td className="px-4 py-1">{point.value2.toFixed(2)}</td>
                                <td className="px-4 py-1">{point.category}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </ChartCard>
    );
};

export const DataTable = React.memo(DataTableComponent);
