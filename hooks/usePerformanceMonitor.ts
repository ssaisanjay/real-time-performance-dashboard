import { useState, useEffect } from 'react';

export const usePerformanceMonitor = () => {
  const [fps, setFps] = useState(0);
  const [memory, setMemory] = useState<number | null>(null);

  useEffect(() => {
    let frameCount = 0;
    let lastTime = performance.now();

    const update = (now: number) => {
      frameCount++;
      const delta = now - lastTime;
      if (delta >= 1000) {
        setFps(frameCount);
        frameCount = 0;
        lastTime = now;

        if ((performance as any).memory) {
          const used = (performance as any).memory.usedJSHeapSize / 1048576; // MB
          setMemory(parseFloat(used.toFixed(2)));
        }
      }
      requestAnimationFrame(update);
    };

    const id = requestAnimationFrame(update);
    return () => cancelAnimationFrame(id);
  }, []);

  return { fps, memory };
};
