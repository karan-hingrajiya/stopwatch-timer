import { useState, useEffect, useRef, useCallback } from 'react';

export function useTimer() {
  const [totalMs, setTotalMs] = useState(0);         // set duration in ms
  const [remaining, setRemaining] = useState(0);     // ms left
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const startTimeRef = useRef(null);
  const accumulatedRef = useRef(0);  // ms already counted down
  const rafRef = useRef(null);

  const tick = useCallback(() => {
    if (startTimeRef.current !== null) {
      const elapsed = Date.now() - startTimeRef.current;
      const rem = Math.max(0, accumulatedRef.current - elapsed);
      setRemaining(rem);
      if (rem <= 0) {
        setRunning(false);
        setFinished(true);
        startTimeRef.current = null;
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    }
  }, []);

  useEffect(() => {
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, []);

  const setDuration = useCallback((ms) => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    startTimeRef.current = null;
    accumulatedRef.current = ms;
    setTotalMs(ms);
    setRemaining(ms);
    setRunning(false);
    setFinished(false);
  }, []);

  const start = useCallback(() => {
    if (running || remaining <= 0) return;
    startTimeRef.current = Date.now();
    setRunning(true);
    setFinished(false);
    rafRef.current = requestAnimationFrame(tick);
  }, [running, remaining, tick]);

  const pause = useCallback(() => {
    if (!running) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    accumulatedRef.current = remaining;
    startTimeRef.current = null;
    setRunning(false);
  }, [running, remaining]);

  const reset = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    startTimeRef.current = null;
    accumulatedRef.current = totalMs;
    setRemaining(totalMs);
    setRunning(false);
    setFinished(false);
  }, [totalMs]);

  const progress = totalMs > 0 ? (remaining / totalMs) : 1;

  return { remaining, running, finished, totalMs, progress, setDuration, start, pause, reset };
}
