interface ButtonArrowProps {
  className?: string;
}

export function ButtonArrow({ className = 'h-4 w-4' }: ButtonArrowProps) {
  return (
    <svg className={`btn-arrow-icon ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
    </svg>
  );
}
