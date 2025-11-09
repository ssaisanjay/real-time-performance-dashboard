import { useState, useEffect, useRef } from 'react';
import { DataPoint } from '../types';

const DATA_WINDOW_SIZE = 500; // Number of points to display in charts and table
const MAX_HISTORY_DURATION_MS = 3600 * 1000; // 1 hour

export const useDataStream = (
  updateInterval: number,
  isPaused: boolean,
  timeRange: string
) => {
  const [data, setData] = useState<DataPoint[]>([]);
  const dataHistory = useRef<DataPoint[]>([]);
  const counter = useRef(0);
  const [tick, setTick] = useState(0);

  // Initial data generation
  useEffect(() => {
    const startTime = Date.now();
    const initialData: DataPoint[] = Array.from({ length: DATA_WINDOW_SIZE }, (_, i) => {
      const timestamp = startTime - (DATA_WINDOW_SIZE - i) * updateInterval;
      return {
        timestamp,
        value: 50 + Math.sin(i / 20) * 20 + (Math.random() - 0.5) * 10,
        value2: 20 + Math.cos(i / 20) * 15 + (Math.random() - 0.5) * 8,
        category: `Category ${String.fromCharCode(65 + (i % 5))}`,
      };
    });
    dataHistory.current = initialData;
    setData(initialData);
    counter.current = DATA_WINDOW_SIZE;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Real-time data generation (background)
  useEffect(() => {
    if (isPaused) {
      return;
    }

    const intervalId = setInterval(() => {
      const now = Date.now();
      const newDataPoint: DataPoint = {
        timestamp: now,
        value: 50 + Math.sin(counter.current / 20) * 20 + (Math.random() - 0.5) * 10,
        value2: 20 + Math.cos(counter.current / 20) * 15 + (Math.random() - 0.5) * 8,
        category: `Category ${String.fromCharCode(65 + (counter.current % 5))}`,
      };
      counter.current++;

      dataHistory.current.push(newDataPoint);

      // Trim history to max duration
      const history = dataHistory.current;
      const cutoffTime = now - MAX_HISTORY_DURATION_MS;
      const sliceIndex = history.findIndex(p => p.timestamp >= cutoffTime);
      if (sliceIndex > 0) {
        dataHistory.current = history.slice(sliceIndex);
      }

      if (timeRange === 'live') {
        setTick(t => t + 1);
      }
    }, updateInterval);

    return () => clearInterval(intervalId);
  }, [updateInterval, isPaused, timeRange]);

  // Data filtering and display update
  useEffect(() => {
    const now = Date.now();
    let filteredData: DataPoint[];

    if (timeRange === 'live') {
      filteredData = dataHistory.current.slice(-DATA_WINDOW_SIZE);
    } else {
      let cutoffTime: number;
      switch (timeRange) {
        case '1m':
          cutoffTime = now - 60 * 1000;
          break;
        case '5m':
          cutoffTime = now - 5 * 60 * 1000;
          break;
        case '1h':
          cutoffTime = now - 3600 * 1000;
          break;
        default:
          cutoffTime = 0;
      }
      filteredData = dataHistory.current.filter(p => p.timestamp >= cutoffTime);
    }
    setData(filteredData);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeRange, tick]);


  return { data };
};
