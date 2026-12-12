export function Brush() {
  return (
    <svg className="brush" aria-hidden="true" viewBox="0 0 320 24" fill="currentColor" preserveAspectRatio="none">
      <path d="M2.9 18.8C62 2.4 195.8-4.3 284 7.5c15.5 2.1 32.7 7 32.4 9.8-.4 2.1-4.5 1.1-8.6.4 4.9 1.1 9 2 10.4 3.9-32.1-5.9-60-8.6-94.9-9.9C154.1 9.1 77 13 6.2 22c-5.7.8-8.8-1.7-3.3-3.2Z" />
      <path opacity=".94" d="M11 22.6C110 9 202 9.7 263 16.5c-54-3.1-142-6.2-252 6.1Zm231-17.9c16.3.2 41.2 2.1 56.8 6.5-15.9-3.3-46.4-5.8-56.8-6.5Z" />
    </svg>
  );
}

export function Rays() {
  return (
    <svg className="rays" aria-hidden="true" viewBox="0 0 40 38" fill="none" stroke="currentColor" strokeWidth="4.8" strokeLinecap="round">
      <path d="m5 20 4-16M17 24 29 10M22 34l15-4" />
    </svg>
  );
}

export function EuroCoins() {
  return (
    <svg className="coin-icon" aria-hidden="true" viewBox="0 0 44 42" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <g stroke="#0a3549" strokeWidth="2.1">
        <path fill="#ffbb36" d="M3.2 27.5v6.9c0 5.8 18.6 5.8 18.6 0v-6.9Z" />
        <path fill="#ffd45e" d="M3.2 20.7v6.9c0 5.8 18.6 5.8 18.6 0v-6.9Z" />
        <ellipse cx="12.5" cy="20.7" rx="9.3" ry="4.15" fill="#ffe594" />
        <circle cx="26.5" cy="24.8" r="13.4" fill="#ffcb42" />
        <path d="M30 18.8c-8.9-4-11.7 14.4-.5 11.9m-9-7.7h7.4m-7.4 3.5h6.3" strokeWidth="2.3" />
      </g>
      <path fill="#009986" d="M15.5.7c1.4 5.8 2.1 6.1 6.7 7.1-4.8 1-5.7 1.9-6.7 7-1.1-5.1-1.7-5.9-6.6-7 5-1 5.4-1.6 6.6-7.1ZM36 1.2c.9 3.9 1.6 4.7 5 5.4-3.5.7-4.3 1.4-5 5.2-.9-3.9-1.6-4.6-5.1-5.2 3.6-.7 4.3-1.4 5.1-5.4Z" />
    </svg>
  );
}

export function Shoreline() {
  return (
    <svg className="shoreline" aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 1440 80" fill="#fff">
      <path d="M0 41C279 15 456 85 778 64 1020 48 1232 6 1440 29V80H0Z" />
    </svg>
  );
}

export function StepArrow() {
  return (
    <svg aria-hidden="true" className="step-arrow" viewBox="0 0 200 36" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 28Q96 -15 193 26" strokeDasharray="5 8" />
      <path d="m184 10 10 17-20 4" />
    </svg>
  );
}
