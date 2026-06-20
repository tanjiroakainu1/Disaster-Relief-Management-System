import { useState, useEffect } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import type { NavItem } from '../../types';
import RoleSidebar from './RoleSidebar';
import LogoutButton from './LogoutButton';

interface RoleLayoutProps {
  navItems: NavItem[];
  roleColor: string;
  roleTitle: string;
  navAccent: string;
}

export default function RoleLayout({ navItems, roleColor, roleTitle, navAccent }: RoleLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!sidebarOpen) {
      document.body.style.overflow = '';
      return;
    }
    const mq = window.matchMedia('(max-width: 1023px)');
    const updateScroll = () => {
      document.body.style.overflow = mq.matches ? 'hidden' : '';
    };
    updateScroll();
    mq.addEventListener('change', updateScroll);
    return () => {
      mq.removeEventListener('change', updateScroll);
      document.body.style.overflow = '';
    };
  }, [sidebarOpen]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="role-shell">
      {sidebarOpen && (
        <button
          type="button"
          className="sidebar-overlay lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close menu overlay"
        />
      )}

      <RoleSidebar
        navItems={navItems}
        roleColor={roleColor}
        roleTitle={roleTitle}
        navAccent={navAccent}
        userName={user?.name}
        sidebarOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onLogout={handleLogout}
      />

      <div className="role-main">
        <header className="role-topbar">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen((open) => !open)}
              className="btn-hamburger lg:hidden"
              aria-label={sidebarOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={sidebarOpen}
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {sidebarOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
            <div className="min-w-0 lg:hidden">
              <p className="truncate text-sm font-bold text-slate-900">DRMS</p>
              <p className="truncate text-xs text-slate-500">{roleTitle}</p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <div className="hidden items-center gap-2 rounded-xl border border-slate-200/80 bg-white px-3 py-2 shadow-sm sm:flex">
              <div className={`h-2 w-2 rounded-full ${roleColor}`} />
              <span className="max-w-[140px] truncate text-sm font-medium text-slate-700 md:max-w-[180px]">
                {user?.name}
              </span>
            </div>
            <LogoutButton onClick={handleLogout} />
          </div>
        </header>

        <main className="role-content">
          <div className="pointer-events-none absolute inset-0 bg-dot-pattern opacity-30" aria-hidden="true" />
          <div className="relative mx-auto max-w-7xl animate-fade-in">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
