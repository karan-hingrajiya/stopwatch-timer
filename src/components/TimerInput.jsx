import React, { useState } from 'react';
import './TimerInput.css';

const PRESETS = [
  { label: '1m',  ms: 60_000 },
  { label: '3m',  ms: 180_000 },
  { label: '5m',  ms: 300_000 },
  { label: '10m', ms: 600_000 },
  { label: '15m', ms: 900_000 },
  { label: '25m', ms: 1_500_000 },
];

export default function TimerInput({ onSet, disabled }) {
  const [h, setH] = useState('00');
  const [m, setM] = useState('05');
  const [s, setS] = useState('00');

  const clamp = (val, max) => Math.min(max, Math.max(0, parseInt(val) || 0));

  const buildMs = (hh, mm, ss) =>
    (clamp(hh, 99) * 3600 + clamp(mm, 59) * 60 + clamp(ss, 59)) * 1000;

  const handleSet = () => {
    const ms = buildMs(h, m, s);
    if (ms > 0) onSet(ms);
  };

  const handlePreset = (ms) => {
    const totalSec = ms / 1000;
    setH(String(Math.floor(totalSec / 3600)).padStart(2, '0'));
    setM(String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0'));
    setS(String(totalSec % 60).padStart(2, '0'));
    onSet(ms);
  };

  const fmt = (v, max) => String(clamp(v, max)).padStart(2, '0');

  return (
    <div className="timer-input">
      {/* Presets */}
      <div className="timer-input__presets">
        {PRESETS.map(p => (
          <button
            key={p.label}
            className="preset-btn"
            onClick={() => handlePreset(p.ms)}
            disabled={disabled}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Manual input */}
      <div className="timer-input__manual">
        <label className="timer-input__label">Set Custom Time</label>
        <div className="timer-input__fields">
          <SegmentInput
            value={h}
            onChange={v => setH(fmt(v, 99))}
            max={99}
            label="HH"
            disabled={disabled}
          />
          <span className="timer-input__sep">:</span>
          <SegmentInput
            value={m}
            onChange={v => setM(fmt(v, 59))}
            max={59}
            label="MM"
            disabled={disabled}
          />
          <span className="timer-input__sep">:</span>
          <SegmentInput
            value={s}
            onChange={v => setS(fmt(v, 59))}
            max={59}
            label="SS"
            disabled={disabled}
          />
          <button
            className="timer-input__set-btn"
            onClick={handleSet}
            disabled={disabled || buildMs(h, m, s) === 0}
          >
            Set
          </button>
        </div>
      </div>
    </div>
  );
}

function SegmentInput({ value, onChange, max, label, disabled }) {
  return (
    <div className="seg-wrap">
      <input
        className="seg-input"
        type="number"
        value={value}
        min={0}
        max={max}
        disabled={disabled}
        onChange={e => onChange(e.target.value)}
        onFocus={e => e.target.select()}
      />
      <span className="seg-label">{label}</span>
    </div>
  );
}
