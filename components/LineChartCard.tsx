import React, { useRef, useEffect } from 'react';
import { DataPoint } from '../types';
import { ChartCard } from './ChartCard';

interface LineChartCardProps {
  data: DataPoint[];
}

const PADDING = { top: 20, right: 30, bottom: 40, left: 40 };
const GRID_COLOR = 'rgba(107, 114, 128, 0.2)';
const LINE1_COLOR = '#2DD4BF';
const LINE2_COLOR = '#60A5FA';

const useCanvasLineChart = (
  canvasRef: React.RefObject<HTMLCanvasElement | null>,
  data: DataPoint[]
) => {
  // ✅ give useRef an initial value (null)
  const animationFrameId = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx || data.length < 2) return;

    const render = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);

      ctx.clearRect(0, 0, rect.width, rect.height);

      const chartWidth = rect.width - PADDING.left - PADDING.right;
      const chartHeight = rect.height - PADDING.top - PADDING.bottom;

      const minTs = data[0].timestamp;
      const maxTs = data[data.length - 1].timestamp;
      const yMin = 0;
      const yMax = 80;

      const mapX = (ts: number) =>
        PADDING.left + ((ts - minTs) / (maxTs - minTs)) * chartWidth;
      const mapY = (val: number) =>
        rect.height - PADDING.bottom - ((val - yMin) / (yMax - yMin)) * chartHeight;

      // Draw grid lines
      ctx.strokeStyle = GRID_COLOR;
      ctx.lineWidth = 1;
      for (let i = 0; i <= 5; i++) {
        const y = PADDING.top + (chartHeight / 5) * i;
        ctx.beginPath();
        ctx.moveTo(PADDING.left, y);
        ctx.lineTo(rect.width - PADDING.right, y);
        ctx.stroke();
      }

      // Draw data lines
      const drawLine = (key: 'value' | 'value2', color: string) => {
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        data.forEach((point, i) => {
          const x = mapX(point.timestamp);
          const y = mapY(point[key]);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.stroke();
      };

      drawLine('value', LINE1_COLOR);
      drawLine('value2', LINE2_COLOR);

      animationFrameId.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
    };
  }, [canvasRef, data]);
};

const LineChartComponent: React.FC<LineChartCardProps> = ({ data }) => {
  // ✅ fix: include | null
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  useCanvasLineChart(canvasRef, data);

  return (
    <ChartCard title="Real-Time Value Trend (Canvas)">
      <div className="relative w-full h-[400px] md:h-[500px]">
        <canvas
          ref={canvasRef}
          className="w-full h-full rounded-md bg-gray-800"
        />
      </div>
    </ChartCard>
  );
};

export const LineChartCard = React.memo(LineChartComponent);
