import { Link } from 'react-router-dom';
import HomeRoleCards from '../../components/auth/HomeRoleCards';
import DeveloperCredit from '../../components/common/DeveloperCredit';

export default function Home() {
  return (
    <div className="min-h-screen min-h-[100dvh] overflow-x-hidden bg-slate-950 text-white">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-red-600/20 blur-3xl" />
        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-orange-600/15 blur-3xl" />
        <div className="absolute inset-0 bg-dot-pattern opacity-[0.04]" />
      </div>

      <header className="relative border-b border-white/10 bg-slate-950/80 backdrop-blur-md safe-top safe-x">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-3 py-3 xs:flex-row xs:items-center xs:justify-between xs:gap-4 sm:px-6 sm:py-4">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-red-500 via-orange-500 to-amber-500 text-sm font-bold shadow-glow sm:h-11 sm:w-11">DR</div>
            <div className="min-w-0">
              <p className="truncate font-bold tracking-tight">DRMS</p>
              <p className="truncate text-xs text-slate-400">Disaster Relief Management</p>
            </div>
          </div>
          <div className="btn-group xs:shrink-0">
            <Link to="/login" className="btn-cta-glass">Sign In</Link>
            <Link to="/register" className="btn-cta-light">Register</Link>
          </div>
        </div>
      </header>

      <main className="relative mx-auto max-w-6xl px-3 py-8 safe-x sm:px-6 sm:py-12 lg:py-20">
        <div className="text-center">
          <span className="landing-badge-dark">Government & NGO Platform</span>
          <h1 className="mt-4 text-2xl font-bold tracking-tight xs:mt-5 xs:text-3xl sm:text-4xl lg:text-5xl">
            <span className="bg-gradient-to-r from-red-300 via-orange-200 to-amber-200 bg-clip-text text-transparent">
              Disaster Relief Management System
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-400 sm:mt-5 sm:text-base lg:text-lg">
            Coordinate disaster response, manage evacuation centers, track relief distribution, and support affected communities.
          </p>
          <div className="mt-5 flex justify-center">
            <DeveloperCredit variant="badge" className="!mb-0 border-orange-500/30 bg-orange-500/10 !text-orange-200" />
          </div>
        </div>

        <HomeRoleCards />

        <section className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 sm:gap-5 lg:mt-20 lg:grid-cols-3">
          {[
            { title: 'Incident Management', desc: 'Report, track, and resolve disaster incidents with real-time status updates.' },
            { title: 'Evacuation Centers', desc: 'Monitor capacity, assign residents, and manage shelter operations.' },
            { title: 'Relief Distribution', desc: 'Track inventory, schedule distributions, and verify beneficiaries.' },
            { title: 'Beneficiary Support', desc: 'Register assistance requests and track relief delivery status.' },
            { title: 'Emergency Alerts', desc: 'Send disaster warnings, evacuation notices, and distribution announcements.' },
            { title: 'Reports & Analytics', desc: 'Generate operational reports and system-wide analytics.' },
          ].map((feature) => (
            <div key={feature.title} className="feature-card !border-white/10 !bg-white/5 !p-5 !text-white hover:!border-orange-500/30 hover:!bg-white/10 sm:!p-6">
              <h4 className="font-semibold text-white">{feature.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{feature.desc}</p>
            </div>
          ))}
        </section>

        <DeveloperCredit variant="hero-dark" />

        <section className="mt-12 sm:mt-16">
          <div className="landing-cta">
            <h2 className="text-xl font-bold text-white sm:text-2xl lg:text-3xl">Ready to coordinate disaster relief?</h2>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-orange-100/90 sm:text-base">
              Sign in with demo credentials or register a new account. Relief AI is on every page to guide you through the system.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 xs:flex-row">
              <Link to="/login" className="btn-cta-light">Sign In Now</Link>
              <Link to="/register" className="btn-cta-glass">Register Free</Link>
            </div>
          </div>
        </section>

        <footer className="mt-12 border-t border-white/10 pt-8 sm:mt-16">
          <div className="developer-footer-card !border-white/10 !bg-white/5 !from-red-950/30 !via-slate-900/50 !to-orange-950/20">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-red-500 via-orange-500 to-amber-500 text-xs font-bold text-white shadow-glow">
              RJ
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold uppercase tracking-wider text-orange-400">Lead Developer</p>
              <p className="truncate text-sm font-bold text-white">Raminder Jangao</p>
              <p className="truncate text-xs text-slate-400">Disaster Response Edition · © 2026</p>
            </div>
            <p className="hidden text-right text-[10px] text-slate-500 sm:block">
              DRMS · Relief AI · 36 Modules
            </p>
          </div>
          <p className="mt-4 text-center text-xs text-slate-600">
            Built with precision for communities when it matters most.
          </p>
        </footer>
      </main>
    </div>
  );
}
