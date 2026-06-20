import { NavLink } from 'react-router-dom';
import type { NavItem } from '../../types';
import NavIcon from './NavIcon';
import DeveloperCredit from './DeveloperCredit';
import LogoutButton from './LogoutButton';

interface RoleSidebarProps {
  navItems: NavItem[];
  roleColor: string;
  roleTitle: string;
  navAccent: string;
  userName?: string;
  sidebarOpen: boolean;
  onClose: () => void;
  onLogout?: () => void;
}

export default function RoleSidebar({
  navItems,
  roleColor,
  roleTitle,
  navAccent,
  userName,
  sidebarOpen,
  onClose,
  onLogout,
}: RoleSidebarProps) {
  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `sidebar-link ${isActive ? `sidebar-link-active ${navAccent}` : 'sidebar-link-inactive'}`;

  return (
    <aside
      className={`role-sidebar ${sidebarOpen ? 'role-sidebar-open' : ''}`}
      aria-label="Main navigation"
    >
      <div className="sidebar-brand">
        <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${roleColor} text-sm font-bold text-white shadow-button`}>
          DR
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold tracking-tight text-slate-900">DRMS</p>
          <p className="truncate text-xs font-medium text-slate-500">{roleTitle}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="btn-sidebar-close lg:hidden"
          aria-label="Close menu"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <nav className="sidebar-nav scrollbar-thin">
        {navItems.map((item) => (
          <NavLink
            key={item.id}
            to={item.path}
            end={item.path.split('/').filter(Boolean).length === 1}
            className={navLinkClass}
            onClick={onClose}
          >
            <span className="sidebar-link-icon">
              <NavIcon id={item.id} />
            </span>
            <span className="truncate">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {userName && (
        <div className="sidebar-footer space-y-3">
          <div className="flex items-center gap-3">
            <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${roleColor} text-xs font-bold text-white`}>
              {userName.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-slate-800">{userName}</p>
              <p className="text-xs text-slate-400">Signed in</p>
            </div>
          </div>
          {onLogout && <LogoutButton onClick={onLogout} fullWidth />}
          <DeveloperCredit variant="sidebar" />
        </div>
      )}
    </aside>
  );
}
