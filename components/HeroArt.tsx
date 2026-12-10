export function HeroArt() {
  return (
    <div className="hero-art" aria-hidden="true">
      <svg className="hero-monogram" viewBox="0 0 64 64">
        <rect width="64" height="64" fill="#FF7900" />
        <path
          fill="#FFFFFF"
          d="M12 52V12h8.4l11.6 19.2L43.6 12H52v40h-7.4V27.2L34.2 43.6h-4.4L19.4 27.2V52H12z"
        />
      </svg>
      <svg className="cornice" viewBox="0 0 360 280">
        <rect x="24" y="24" width="312" height="232" fill="none" stroke="rgba(255,255,255,0.28)" />
        <path d="M24 78H336" fill="none" stroke="rgba(255,255,255,0.28)" />
        <path d="M48 24V256" fill="none" stroke="rgba(255,255,255,0.18)" />
        <path
          d="M48 78h288"
          fill="none"
          stroke="#FF7900"
          strokeWidth="3"
        />
        <path
          d="M48 62c18 10 18 16 36 16h24c16 0 16-8 32-8h180"
          fill="none"
          stroke="#FF7900"
          strokeWidth="1.5"
        />
        <path d="M48 92h288" fill="none" stroke="rgba(255,255,255,0.45)" />
        <path d="M72 92v140" fill="none" stroke="rgba(255,255,255,0.18)" />
        <path d="M72 206h220" fill="none" stroke="rgba(255,255,255,0.28)" />
      </svg>
    </div>
  );
}

export function CornicePanel() {
  return (
    <div className="cornice-panel" aria-hidden="true">
      <svg viewBox="0 0 640 420">
        <rect width="640" height="420" fill="#171717" />
        <path d="M48 72H592" stroke="rgba(255,255,255,0.35)" />
        <path d="M48 118H592" stroke="#FF7900" strokeWidth="4" />
        <path d="M48 146H592" stroke="rgba(255,255,255,0.55)" />
        <path
          d="M80 96c28 14 28 22 56 22h40c22 0 22-12 48-12H560"
          fill="none"
          stroke="#FF7900"
          strokeWidth="2"
        />
        <path d="M96 146V360" stroke="rgba(255,255,255,0.22)" />
        <path d="M544 146V360" stroke="rgba(255,255,255,0.22)" />
        <path d="M96 332H544" stroke="rgba(255,255,255,0.45)" />
        <path d="M96 352H544" stroke="#FF7900" strokeWidth="3" />
        <path d="M160 146v186" stroke="rgba(255,255,255,0.12)" />
        <path d="M480 146v186" stroke="rgba(255,255,255,0.12)" />
      </svg>
    </div>
  );
}
