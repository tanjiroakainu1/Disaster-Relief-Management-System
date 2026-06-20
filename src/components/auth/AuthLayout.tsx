import type { ReactNode } from 'react';
import DeveloperCredit from '../common/DeveloperCredit';
import BackToHomeButton from '../common/BackToHomeButton';

interface AuthLayoutProps {
  children: ReactNode;
  sidebar?: ReactNode;
}

export default function AuthLayout({ children, sidebar }: AuthLayoutProps) {
  return (
    <div className="relative min-h-screen min-h-[100dvh] overflow-x-hidden bg-slate-950">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-0 h-[28rem] w-[28rem] animate-float rounded-full bg-red-600/25 blur-3xl" />
        <div className="absolute -right-32 bottom-0 h-[28rem] w-[28rem] animate-float rounded-full bg-orange-600/20 blur-3xl" style={{ animationDelay: '1.5s' }} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-red-950/60 via-slate-950 to-slate-950" />
        <div className="absolute inset-0 bg-dot-pattern opacity-[0.07]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-3 py-5 safe-top safe-bottom safe-x sm:px-6 sm:py-10">
        <BackToHomeButton className="mb-5 animate-fade-in sm:mb-7" />

        <header className="mb-6 animate-fade-in text-center sm:mb-8 lg:mb-10">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-red-500 via-orange-500 to-amber-500 text-xl font-bold text-white shadow-glow sm:mb-4 sm:h-16 sm:w-16 sm:text-2xl lg:h-20 lg:w-20 lg:text-3xl">
            DR
          </div>
          <h1 className="bg-gradient-to-r from-red-200 via-orange-100 to-amber-200 bg-clip-text text-xl font-bold tracking-tight text-transparent sm:text-3xl lg:text-4xl">
            DRMS
          </h1>
          <p className="mx-auto mt-2 max-w-md px-2 text-sm text-slate-400 sm:text-base">
            Disaster Relief Management System
          </p>
        </header>

        <div className="grid animate-slide-up gap-5 lg:grid-cols-5 lg:gap-8">
          <div className={sidebar ? 'order-2 lg:order-1 lg:col-span-2' : 'hidden'}>
            {sidebar}
          </div>
          <div className={sidebar ? 'order-1 lg:order-2 lg:col-span-3' : 'lg:col-span-5 lg:mx-auto lg:w-full lg:max-w-xl'}>
            {children}
          </div>
        </div>

        <DeveloperCredit variant="auth" />
      </div>
    </div>
  );
}
