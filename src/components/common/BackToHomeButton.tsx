import { Link } from 'react-router-dom';

interface BackToHomeButtonProps {
  className?: string;
}

export default function BackToHomeButton({ className = '' }: BackToHomeButtonProps) {
  return (
    <Link
      to="/"
      className={`btn-back-home group ${className}`.trim()}
      aria-label="Back to DRMS home page"
    >
      <span className="btn-back-home-icon" aria-hidden="true">
        <svg className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.25} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
      </span>
      <span className="btn-back-home-copy">
        <span className="btn-back-home-label">Back to Home</span>
        <span className="btn-back-home-sub">Return to DRMS landing</span>
      </span>
      <span className="btn-back-home-glow" aria-hidden="true" />
    </Link>
  );
}
