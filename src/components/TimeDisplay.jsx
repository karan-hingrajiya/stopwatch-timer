import React from 'react';
import { formatTime } from '../utils/time';
import './TimeDisplay.css';

export default function TimeDisplay({ ms, running, pulse = false, danger = false, size = 'large' }) {
  const { h, m, s, cs, showHours } = formatTime(ms);

  return (
    <div className={[
      'time-display',
      `time-display--${size}`,
      running  ? 'time-display--running'  : '',
      danger   ? 'time-display--danger'   : '',
      pulse    ? 'time-display--pulse'    : '',
    ].filter(Boolean).join(' ')}>
      <div className="time-display__digits">
        {showHours && (
          <>
            <span className="digit-group">{h}</span>
            <span className="digit-sep">:</span>
          </>
        )}
        <span className="digit-group">{m}</span>
        <span className="digit-sep">:</span>
        <span className="digit-group">{s}</span>
        <span className="digit-sep digit-sep--small">.</span>
        <span className="digit-group digit-group--cs">{cs}</span>
      </div>
    </div>
  );
}
