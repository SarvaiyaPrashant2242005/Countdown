/**
 * Computes exact countdown values against Indian Standard Time (Asia/Kolkata).
 * Uses explicit +05:30 ISO offset or Intl Asia/Kolkata fallback so calculations
 * remain exact regardless of the visitor's local system timezone.
 */

export function parseISTTimestamp(targetDateIST) {
  if (!targetDateIST) return Date.now();
  // If string already includes timezone offset (+05:30 or Z), Date.parse is exact.
  if (/[+-]\d{2}:\d{2}$|Z$/.test(targetDateIST)) {
    return Date.parse(targetDateIST);
  }
  // Otherwise treat as Asia/Kolkata (+05:30).
  return Date.parse(`${targetDateIST}+05:30`);
}

export function getTimeRemainingIST(targetDateIST) {
  const targetMs = parseISTTimestamp(targetDateIST);
  const nowMs = Date.now();
  const diff = targetMs - nowMs;

  if (Number.isNaN(targetMs) || diff <= 0) {
    return {
      totalMs: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isCompleted: true,
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    totalMs: diff,
    days,
    hours,
    minutes,
    seconds,
    isCompleted: false,
  };
}

export function formatISTClock(date = new Date()) {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }).format(date);
  } catch {
    return date.toUTCString();
  }
}

export function padTwo(num) {
  return String(num).padStart(2, '0');
}
