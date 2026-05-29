import React from 'react';
import { useStopwatch } from '../hooks/useStopwatch';
import TimeDisplay from './TimeDisplay';
import Controls, { CtrlBtn } from './Controls';
import LapList from './LapList';
import './Panel.css';

export default function StopwatchPanel() {
  const { elapsed, running, laps, start, pause, reset, lap } = useStopwatch();

  return (
    <div className="panel">
      {/* Clock face area */}
      <div className="panel__face">
        <TimeDisplay ms={elapsed} running={running} />
        {/* Elapsed bar */}
        <div className="panel__bar-track">
          <div
            className={`panel__bar-fill ${running ? 'panel__bar-fill--running' : ''}`}
            style={{ width: `${Math.min(100, (elapsed / 3600000) * 100)}%` }}
          />
        </div>
      </div>

      {/* Controls */}
      <Controls>
        {running ? (
          <CtrlBtn
            label="Pause"
            icon="⏸"
            variant="default"
            onClick={pause}
            size="md"
          />
        ) : (
          <CtrlBtn
            label={elapsed > 0 ? 'Resume' : 'Start'}
            icon="▶"
            variant="primary"
            onClick={start}
            size="md"
          />
        )}
        <CtrlBtn
          label="Lap"
          icon="◎"
          variant="ghost"
          onClick={lap}
          disabled={!running && elapsed === 0}
          size="md"
        />
        <CtrlBtn
          label="Reset"
          icon="↺"
          variant="danger"
          onClick={reset}
          disabled={elapsed === 0}
          size="md"
        />
      </Controls>

      {/* Status tag */}
      <div className={`panel__status ${running ? 'panel__status--running' : elapsed > 0 ? 'panel__status--paused' : ''}`}>
        {running ? '● Running' : elapsed > 0 ? '⏸ Paused' : '○ Stopped'}
        {laps.length > 0 && <span className="panel__lap-count">{laps.length} lap{laps.length !== 1 ? 's' : ''}</span>}
      </div>

      {/* Lap list */}
      <LapList laps={laps} />
    </div>
  );
}
