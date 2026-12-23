

// Theme button: a round window showing a sunset (light) or a night lake (dark)
export default function ThemeToggle({ dark, onToggle }) {
  return (
    <button className="theme" onClick={onToggle} aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}>
      <span className="orb" aria-hidden="true">
        <span className="flip">
          <span className="side">
            <svg viewBox="0 0 100 100">
              <defs><linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7d9b5" /><stop offset="1" stopColor="#ee7f5e" /></linearGradient></defs>
              <rect width="100" height="100" fill="url(#sky1)" />
              <circle cx="50" cy="58" r="13" fill="#ffd27a" />
              <path d="M0 100V72l24-18 18 16 20-20 38 26v24z" fill="#5a4560" />
              <path d="M0 100V84l30-10 30 8 40-10v28z" fill="#2f5d50" />
            </svg>
          </span>
          <span className="side back">
            <svg viewBox="0 0 100 100">
              <defs><linearGradient id="sky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b2a44" /><stop offset="1" stopColor="#3b8bb0" /></linearGradient></defs>
              <rect width="100" height="100" fill="url(#sky2)" />
              <circle cx="72" cy="26" r="7" fill="#eaf4f8" />
              <path d="M0 58l22-20 16 14 22-26 40 32z" fill="#0c1f2e" />
              <rect y="58" width="100" height="42" fill="#1f6f94" />
              <path d="M0 58l22 20 16-14 22 26 40-32z" fill="#0c1f2e" opacity=".55" />
            </svg>
          </span>
        </span>
      </span>
      <span>{dark ? "Dark" : "Light"}</span>
    </button>
  );
}
