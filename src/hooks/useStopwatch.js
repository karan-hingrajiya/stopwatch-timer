import { useState, useEffect, useRef, useCallback } from 'react';

export function useStopwatch() {
  const [elapsed, setElapsed] = useState(0);       // ms
  const [running, setRunning] = useState(false);
  const [laps, setLaps] = useState([]);
  const startTimeRef = useRef(null);
  const accumulatedRef = useRef(0);
  const rafRef = useRef(null);

  const tick = useCallback(() => {
    if (startTimeRef.current !== null) {
      setElapsed(accumulatedRef.current + (Date.now() - startTimeRef.current));
      rafRef.current = requestAnimationFrame(tick);
    }
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const start = useCallback(() => {
    if (running) return;
    startTimeRef.current = Date.now();
    setRunning(true);
    rafRef.current = requestAnimationFrame(tick);
  }, [running, tick]);

  const pause = useCallback(() => {
    if (!running) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    accumulatedRef.current += Date.now() - startTimeRef.current;
    startTimeRef.current = null;
    setRunning(false);
  }, [running]);

  const reset = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    startTimeRef.current = null;
    accumulatedRef.current = 0;
    setElapsed(0);
    setRunning(false);
    setLaps([]);
  }, []);

  const lap = useCallback(() => {
    if (!running && elapsed === 0) return;
    setLaps(prev => {
      const prevTotal = prev.reduce((s, l) => s + l.split, 0);
      return [...prev, { total: elapsed, split: elapsed - prevTotal, num: prev.length + 1 }];
    });
  }, [running, elapsed]);

  return { elapsed, running, laps, start, pause, reset, lap };
}
