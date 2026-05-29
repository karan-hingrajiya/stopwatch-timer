import React from 'react';
import './Controls.css';

export default function Controls({ children, layout = 'row' }) {
  return (
    <div className={`controls controls--${layout}`}>
      {children}
    </div>
  );
}

export function CtrlBtn({ label, icon, variant = 'default', onClick, disabled = false, size = 'md' }) {
  return (
    <button
      className={[
        'ctrl-btn',
        `ctrl-btn--${variant}`,
        `ctrl-btn--${size}`,
      ].filter(Boolean).join(' ')}
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
    >
      <span className="ctrl-btn__icon">{icon}</span>
      <span className="ctrl-btn__label">{label}</span>
    </button>
  );
}
