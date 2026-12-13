export function Monogram({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 56 56"
      fill="none"
      aria-hidden="true"
    >
      <rect x="1" y="1" width="54" height="54" rx="17" fill="currentColor" />
      <path
        d="M12 37V19L21 29L30 19V37M30 28H44M44 19V37"
        stroke="var(--logo-ink, #152015)"
        strokeWidth="3.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="43" cy="12" r="2" fill="var(--logo-ink, #152015)" />
    </svg>
  );
}
export default function Logo() {
  return (
    <span className="logo-lockup">
      <Monogram className="logo-symbol" />
      <span className="logo-type">
        MH SHUVO<span className="logo-caption">JR. SOFTWARE ENGINEER</span>
      </span>
    </span>
  );
}
