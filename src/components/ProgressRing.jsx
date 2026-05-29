import React from 'react';
import './ProgressRing.css';

const R = 110;
const CIRC = 2 * Math.PI * R;

export default function ProgressRing({ progress, running, finished, danger }) {
  const offset = CIRC * (1 - Math.max(0, Math.min(1, progress)));

  return (
    <div className="progress-ring-wrap">
      <svg
        className="progress-ring"
        viewBox="0 0 260 260"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Track */}
        <circle
          className="progress-ring__track"
          cx="130" cy="130" r={R}
          fill="none"
          strokeWidth="6"
        />
        {/* Tick marks */}
        {Array.from({ length: 60 }, (_, i) => {
          const angle = (i / 60) * 2 * Math.PI - Math.PI / 2;
          const isMajor = i % 5 === 0;
          const inner = isMajor ? 96 : 100;
          const outer = 106;
          return (
            <line
              key={i}
              className={`progress-ring__tick ${isMajor ? 'progress-ring__tick--major' : ''}`}
              x1={130 + inner * Math.cos(angle)}
              y1={130 + inner * Math.sin(angle)}
              x2={130 + outer * Math.cos(angle)}
              y2={130 + outer * Math.sin(angle)}
            />
          );
        })}
        {/* Progress arc */}
        <circle
          className={[
            'progress-ring__arc',
            running  ? 'progress-ring__arc--running' : '',
            danger   ? 'progress-ring__arc--danger'  : '',
            finished ? 'progress-ring__arc--finished': '',
          ].filter(Boolean).join(' ')}
          cx="130" cy="130" r={R}
          fill="none"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={CIRC}
          strokeDashoffset={offset}
          transform="rotate(-90 130 130)"
          style={{ transition: running ? 'stroke-dashoffset 0.1s linear' : 'stroke-dashoffset 0.3s ease' }}
        />
        {/* Center dot */}
        <circle
          className={`progress-ring__dot ${finished ? 'progress-ring__dot--finished' : ''}`}
          cx="130" cy="130" r="4"
        />
      </svg>
    </div>
  );
}
