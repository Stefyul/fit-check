import type { WeatherDay } from '@/lib/trips';

export function WeatherIcon({ condition }: { condition: WeatherDay['condition'] }) {
  if (condition === 'sun') {
    return (
      <svg width="18" height="18" viewBox="0 0 20 20">
        <circle cx="10" cy="10" r="4" fill="#D9A84F" />
        <g stroke="#D9A84F" strokeWidth="1.2" strokeLinecap="round">
          <line x1="10" y1="2" x2="10" y2="4" />
          <line x1="10" y1="16" x2="10" y2="18" />
          <line x1="2" y1="10" x2="4" y2="10" />
          <line x1="16" y1="10" x2="18" y2="10" />
        </g>
      </svg>
    );
  }
  if (condition === 'partial') {
    return (
      <svg width="20" height="18" viewBox="0 0 22 20">
        <circle cx="8" cy="10" r="3.5" fill="#D9A84F" />
        <ellipse cx="14" cy="11" rx="6" ry="4" fill="#EADFCD" />
      </svg>
    );
  }
  if (condition === 'rain') {
    return (
      <svg width="20" height="18" viewBox="0 0 22 20">
        <ellipse cx="11" cy="8" rx="7" ry="4" fill="#9B7C8F" />
        <line x1="7" y1="14" x2="6" y2="18" stroke="#6B3A55" strokeWidth="1.2" strokeLinecap="round" />
        <line x1="11" y1="14" x2="10" y2="18" stroke="#6B3A55" strokeWidth="1.2" strokeLinecap="round" />
        <line x1="15" y1="14" x2="14" y2="18" stroke="#6B3A55" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    );
  }
  if (condition === 'snow') {
    return (
      <svg width="20" height="18" viewBox="0 0 22 20">
        <ellipse cx="11" cy="8" rx="7" ry="4" fill="#C9BAA2" />
        <circle cx="7" cy="16" r="1.2" fill="#6B7A5A" />
        <circle cx="11" cy="17" r="1.2" fill="#6B7A5A" />
        <circle cx="15" cy="16" r="1.2" fill="#6B7A5A" />
      </svg>
    );
  }
  // cloud
  return (
    <svg width="20" height="18" viewBox="0 0 22 20">
      <ellipse cx="11" cy="11" rx="7" ry="4" fill="#C9BAA2" />
    </svg>
  );
}
