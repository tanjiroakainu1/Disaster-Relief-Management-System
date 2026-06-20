import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { ButtonArrow } from './ButtonArrow';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'danger'
  | 'success'
  | 'warning'
  | 'info'
  | 'ghost'
  | 'link-primary'
  | 'link-success'
  | 'link-danger'
  | 'link-info'
  | 'role-primary'
  | 'role-secondary'
  | 'portal';

export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg';
export type ButtonIcon = 'plus' | 'download' | 'save' | 'check' | 'arrow' | 'none';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: ButtonIcon;
  gradientClass?: string;
  fullWidth?: boolean;
  children: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'btn-primary btn-shine',
  secondary: 'btn-secondary',
  danger: 'btn-danger btn-shine',
  success: 'btn-success btn-shine',
  warning: 'btn-warning btn-shine',
  info: 'btn-info btn-shine',
  ghost: 'btn-ghost',
  'link-primary': 'btn-link-primary',
  'link-success': 'btn-link-success',
  'link-danger': 'btn-link-danger',
  'link-info': 'btn-link-info',
  'role-primary': 'btn-role-primary btn-shine',
  'role-secondary': 'btn-role-secondary',
  portal: 'btn-portal btn-shine group',
};

const sizeClasses: Record<ButtonSize, string> = {
  xs: 'btn-xs',
  sm: 'btn-sm',
  md: '',
  lg: 'btn-lg',
};

function ButtonIconSvg({ icon }: { icon: Exclude<ButtonIcon, 'none' | 'arrow'> }) {
  const paths = {
    plus: 'M12 4v16m8-8H4',
    download: 'M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4',
    save: 'M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4',
    check: 'M5 13l4 4L19 7',
  };

  return (
    <svg className="btn-icon-svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.25} d={paths[icon]} />
    </svg>
  );
}

export default function Button({
  variant = 'primary',
  size = 'md',
  icon = 'none',
  gradientClass,
  fullWidth,
  className = '',
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  const classes = [
    variantClasses[variant],
    sizeClasses[size],
    gradientClass,
    fullWidth ? 'w-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button type={type} className={classes} {...props}>
      {icon !== 'none' && icon !== 'arrow' && <ButtonIconSvg icon={icon} />}
      <span className="btn-label">{children}</span>
      {icon === 'arrow' && <ButtonArrow className="h-4 w-4" />}
    </button>
  );
}
