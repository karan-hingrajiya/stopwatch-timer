/**
 * Format milliseconds into hh:mm:ss.cc display parts
 */
export function formatTime(ms, showHours = false) {
  const totalSeconds = Math.floor(ms / 10) / 100;
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = Math.floor(totalSeconds % 60);
  const cs = Math.floor((ms % 1000) / 10); // centiseconds

  return {
    h:  String(h).padStart(2, '0'),
    m:  String(m).padStart(2, '0'),
    s:  String(s).padStart(2, '0'),
    cs: String(cs).padStart(2, '0'),
    showHours: showHours || h > 0,
  };
}

/**
 * Format milliseconds into a compact h:mm:ss.cs string
 */
export function formatCompact(ms) {
  const { h, m, s, cs, showHours } = formatTime(ms);
  return showHours ? `${h}:${m}:${s}.${cs}` : `${m}:${s}.${cs}`;
}
