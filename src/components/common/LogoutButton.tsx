interface LogoutIconProps {
  className?: string;
}

export function LogoutIcon({ className = 'h-4 w-4' }: LogoutIconProps) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
      />
    </svg>
  );
}

interface LogoutButtonProps {
  onClick: () => void;
  className?: string;
  fullWidth?: boolean;
}

export default function LogoutButton({ onClick, className = '', fullWidth }: LogoutButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`btn-logout btn-sm ${fullWidth ? 'w-full' : ''} ${className}`.trim()}
      aria-label="Logout from DRMS"
    >
      <LogoutIcon />
      <span>Logout</span>
    </button>
  );
}
