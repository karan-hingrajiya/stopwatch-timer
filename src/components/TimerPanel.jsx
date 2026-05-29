import React, { useEffect } from 'react';
import { useTimer } from '../hooks/useTimer';
import TimeDisplay from './TimeDisplay';
import ProgressRing from './ProgressRing';
import TimerInput from './TimerInput';
import Controls, { CtrlBtn } from './Controls';
import './Panel.css';
import './TimerPanel.css';

export default function TimerPanel() {
  const { remaining, running, finished, totalMs, progress, setDuration, start, pause, reset } = useTimer();

  const danger = remaining > 0 && remaining <= 10_000 && (running || finished);
  const hasTime = totalMs > 0;

  // Play beep when finished
  useEffect(() => {
    if (!finished) return;
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      [0, 0.15, 0.3].forEach(offset => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.value = 880;
        osc.type = 'sine';
        gain.gain.setValueAtTime(0.4, ctx.currentTime + offset);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + offset + 0.25);
        osc.start(ctx.currentTime + offset);
        osc.stop(ctx.currentTime + offset + 0.25);
      });
    } catch (e) {
      // Audio context not available
    }
  }, [finished]);

  return (
    <div className="panel">
      {/* Ring + display */}
      <div className="panel__face timer-panel__face">
        <ProgressRing progress={progress} running={running} finished={finished} danger={danger} />
        <div className="timer-panel__display">
          <TimeDisplay
            ms={remaining}
            running={running}
            danger={danger}
            pulse={finished}
            size='medium'
          />
          {finished && (
            <div className="timer-panel__finished-label">Time's up!</div>
          )}
        </div>
      </div>

      {/* Controls */}
      <Controls>
        {running ? (
          <CtrlBtn label="Pause" icon="⏸" variant="default" onClick={pause} size="md" />
        ) : (
          <CtrlBtn
            label={remaining > 0 && remaining < totalMs ? 'Resume' : 'Start'}
            icon="▶"
            variant="primary"
            onClick={start}
            disabled={!hasTime || (remaining === 0 && !finished)}
            size="md"
          />
        )}
        <CtrlBtn
          label="Reset"
          icon="↺"
          variant="danger"
          onClick={reset}
          disabled={!hasTime}
          size="md"
        />
      </Controls>

      {/* Status tag */}
      <div className={[
        'panel__status',
        running  ? 'panel__status--running'  : '',
        finished ? 'panel__status--finished' : '',
        !hasTime ? '' : (!running && remaining < totalMs && !finished) ? 'panel__status--paused' : '',
      ].filter(Boolean).join(' ')}>
        {finished  ? '✓ Complete'
        : running  ? '● Running'
        : hasTime && remaining < totalMs ? '⏸ Paused'
        : hasTime  ? '○ Ready'
        : '○ Set a time'}
      </div>

      {/* Divider */}
      <div className="panel__divider" />

      {/* Time input */}
      <TimerInput onSet={setDuration} disabled={running} />
    </div>
  );
}
