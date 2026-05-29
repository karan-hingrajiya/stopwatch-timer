import React, { useState } from 'react';
import StopwatchPanel from './components/StopwatchPanel';
import TimerPanel from './components/TimerPanel';
import './styles/global.css';
import './App.css';

const TABS = [
  { id: 'stopwatch', label: 'Stopwatch', glyph: '◷' },
  { id: 'timer',     label: 'Timer',     glyph: '◶' },
];

export default function App() {
  const [active, setActive] = useState('stopwatch');

  return (
    <main className="app">
      {/* Decorative corner marks */}
      <span className="app__corner app__corner--tl" />
      <span className="app__corner app__corner--tr" />
      <span className="app__corner app__corner--bl" />
      <span className="app__corner app__corner--br" />

      <div className="app__inner">
        {/* Masthead */}
        <header className="app__header">
          <div className="app__brand">
            <span className="app__brand-glyph">⊙</span>
            <h1 className="app__title">Chronos</h1>
          </div>
          <p className="app__subtitle">Precision Time Instruments</p>
        </header>

        {/* Tab bar */}
        <div className="tab-bar" role="tablist">
          {TABS.map(tab => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={active === tab.id}
              className={`tab-btn ${active === tab.id ? 'tab-btn--active' : ''}`}
              onClick={() => setActive(tab.id)}
            >
              <span className="tab-btn__glyph">{tab.glyph}</span>
              <span className="tab-btn__label">{tab.label}</span>
            </button>
          ))}
          <span
            className="tab-bar__indicator"
            style={{ transform: `translateX(${active === 'timer' ? '100%' : '0%'})` }}
          />
        </div>

        {/* Panel */}
        <div className="app__panel">
          {active === 'stopwatch' && <StopwatchPanel key="sw" />}
          {active === 'timer'     && <TimerPanel     key="tm" />}
        </div>

        {/* Footer rule */}
        <footer className="app__footer">
          <span className="app__footer-line" />
          <span className="app__footer-text">Local Time · No Data Sent</span>
          <span className="app__footer-line" />
        </footer>
      </div>
    </main>
  );
}
