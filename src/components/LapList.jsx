import React from 'react';
import { formatCompact } from '../utils/time';
import './LapList.css';

export default function LapList({ laps }) {
  if (laps.length === 0) return null;

  const fastest = laps.reduce((f, l) => l.split < f.split ? l : f, laps[0]);
  const slowest = laps.length > 1 ? laps.reduce((s, l) => l.split > s.split ? l : s, laps[0]) : null;

  return (
    <div className="lap-list">
      <div className="lap-list__header">
        <span className="lap-list__col">Lap</span>
        <span className="lap-list__col">Split</span>
        <span className="lap-list__col">Total</span>
      </div>
      <div className="lap-list__rows">
        {[...laps].reverse().map(lap => {
          const isFast = lap.num === fastest.num;
          const isSlow = slowest && lap.num === slowest.num && laps.length > 1;
          return (
            <div
              key={lap.num}
              className={[
                'lap-row',
                isFast ? 'lap-row--fast' : '',
                isSlow ? 'lap-row--slow' : '',
              ].filter(Boolean).join(' ')}
            >
              <span className="lap-row__num">
                {isFast && <span className="lap-badge lap-badge--fast">●</span>}
                {isSlow && <span className="lap-badge lap-badge--slow">●</span>}
                {lap.num}
              </span>
              <span className="lap-row__split">{formatCompact(lap.split)}</span>
              <span className="lap-row__total">{formatCompact(lap.total)}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
