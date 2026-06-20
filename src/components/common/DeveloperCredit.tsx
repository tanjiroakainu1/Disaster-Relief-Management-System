import { developer } from '../../data/developer';

type DeveloperCreditVariant = 'hero' | 'hero-dark' | 'footer' | 'sidebar' | 'auth' | 'inline' | 'badge';

interface DeveloperCreditProps {
  variant?: DeveloperCreditVariant;
  className?: string;
}

export default function DeveloperCredit({ variant = 'inline', className = '' }: DeveloperCreditProps) {
  if (variant === 'hero') return <DeveloperHero className={className} />;
  if (variant === 'hero-dark') return <DeveloperHeroDark className={className} />;
  if (variant === 'footer') return <DeveloperFooter className={className} />;
  if (variant === 'sidebar') return <DeveloperSidebar className={className} />;
  if (variant === 'auth') return <DeveloperAuth className={className} />;
  if (variant === 'badge') return <DeveloperBadge className={className} />;
  return <DeveloperInline className={className} />;
}

function DeveloperAvatar({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const sizes = {
    sm: 'h-9 w-9 text-xs',
    md: 'h-14 w-14 text-base',
    lg: 'h-20 w-20 text-xl',
  };

  return (
    <div className={`developer-avatar ${sizes[size]}`}>
      <span className="developer-avatar-ring" />
      <span className="relative z-10 font-bold tracking-tight">{developer.initials}</span>
    </div>
  );
}

function DeveloperHero({ className }: { className?: string }) {
  return (
    <section className={`py-16 sm:py-20 ${className ?? ''}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="developer-hero-card">
          <div className="pointer-events-none absolute -left-20 top-0 h-56 w-56 rounded-full bg-red-400/20 blur-3xl" />
          <div className="pointer-events-none absolute -right-20 bottom-0 h-56 w-56 rounded-full bg-orange-400/15 blur-3xl" />
          <DeveloperHeroContent />
        </div>
      </div>
    </section>
  );
}

function DeveloperHeroDark({ className }: { className?: string }) {
  return (
    <section className={`relative py-14 sm:py-20 ${className ?? ''}`}>
      <div className="developer-hero-dark">
        <div className="developer-hero-dark-glow" aria-hidden="true" />
        <div className="developer-hero-dark-grid" aria-hidden="true" />
        <DeveloperHeroContent dark />
      </div>
    </section>
  );
}

function DeveloperHeroContent({ dark = false }: { dark?: boolean }) {
  const textMain = dark ? 'text-white' : 'text-slate-900';
  const textMuted = dark ? 'text-slate-400' : 'text-slate-600';
  const textAccent = dark ? 'text-orange-300/90' : 'text-red-700/80';

  return (
    <div className="relative grid items-center gap-10 lg:grid-cols-5 lg:gap-12">
      <div className="flex flex-col items-center text-center lg:col-span-2 lg:items-start lg:text-left">
        <span className={`developer-badge-pill ${dark ? 'developer-badge-pill-dark' : ''}`}>
          🆘 Crafted for disaster resilience
        </span>
        <DeveloperAvatar size="lg" />
        <h2 className={`mt-5 text-2xl font-extrabold tracking-tight sm:text-3xl ${textMain}`}>
          {developer.name}
        </h2>
        <p className="mt-1 bg-gradient-to-r from-red-500 via-orange-500 to-amber-500 bg-clip-text text-sm font-bold uppercase tracking-wider text-transparent sm:text-base">
          {developer.role}
        </p>
        <p className={`mt-3 max-w-xs text-sm leading-relaxed ${textMuted}`}>{developer.title}</p>
        <p className={`mt-2 text-sm italic ${textAccent}`}>&ldquo;{developer.tagline}&rdquo;</p>
      </div>

      <div className="lg:col-span-3">
        <h3 className={`text-lg font-bold ${textMain}`}>The architect behind DRMS</h3>
        <p className={`mt-2 text-sm leading-relaxed ${textMuted}`}>
          From the <strong className={dark ? 'text-orange-300' : 'text-red-700'}>Disaster Response</strong> design system
          to the floating <strong className={dark ? 'text-orange-300' : 'text-red-700'}>Relief AI</strong> chatbot with
          290+ quick questions — every portal, evacuation workflow, and live analytics dashboard was designed and
          built end-to-end by <strong className={dark ? 'text-white' : 'text-red-700'}>{developer.name}</strong>.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {developer.stack.map((tech) => (
            <span key={tech} className={`developer-tech-pill ${dark ? 'developer-tech-pill-dark' : ''}`}>
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {developer.highlights.map((item) => (
            <div key={item} className={`developer-stat-pill ${dark ? 'developer-stat-pill-dark' : ''}`}>
              <span className="text-[10px] font-bold uppercase tracking-wider text-orange-500">Built</span>
              <span className={`mt-0.5 text-xs font-semibold ${dark ? 'text-slate-200' : 'text-slate-800'}`}>{item}</span>
            </div>
          ))}
        </div>

        <p className={`mt-6 text-xs ${dark ? 'text-slate-500' : 'text-slate-500'}`}>
          {developer.edition} · © {developer.year} · {developer.name}
        </p>
      </div>
    </div>
  );
}

function DeveloperFooter({ className }: { className?: string }) {
  return (
    <div className={`developer-footer-card ${className ?? ''}`}>
      <DeveloperAvatar size="sm" />
      <div className="min-w-0 flex-1">
        <p className="text-xs font-bold uppercase tracking-wider text-red-600">Developer</p>
        <p className="truncate text-sm font-bold text-slate-900">{developer.name}</p>
        <p className="truncate text-xs text-slate-500">{developer.role} · {developer.edition}</p>
      </div>
      <div className="hidden shrink-0 flex-wrap justify-end gap-1.5 sm:flex">
        {developer.stack.slice(0, 3).map((tech) => (
          <span key={tech} className="rounded-full bg-red-50 px-2 py-0.5 text-[10px] font-semibold text-red-700">
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}

function DeveloperSidebar({ className }: { className?: string }) {
  return (
    <div className={`developer-sidebar-card ${className ?? ''}`}>
      <div className="flex items-center gap-2.5">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-red-500 via-orange-500 to-amber-500 text-[10px] font-bold text-white shadow-sm">
          {developer.initials}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[10px] font-bold uppercase tracking-wider text-red-600">Developer</p>
          <p className="truncate text-xs font-bold text-slate-800">{developer.name}</p>
        </div>
      </div>
      <p className="mt-2 text-[10px] leading-relaxed text-slate-500">
        {developer.edition} — crafted with 🆘
      </p>
    </div>
  );
}

function DeveloperAuth({ className }: { className?: string }) {
  return (
    <div className={`mt-8 text-center sm:mt-10 ${className ?? ''}`}>
      <div className="developer-auth-card">
        <div className="developer-auth-glow" aria-hidden="true" />
        <div className="relative flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-red-500 via-orange-500 to-amber-500 text-xs font-bold text-white shadow-glow">
            {developer.initials}
          </div>
          <div className="text-left">
            <p className="text-[10px] font-bold uppercase tracking-widest text-orange-400/90">Developed by</p>
            <p className="text-sm font-bold text-white">{developer.name}</p>
            <p className="text-xs text-slate-400">{developer.role} · {developer.edition}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function DeveloperBadge({ className }: { className?: string }) {
  return (
    <span className={`developer-badge-pill ${className ?? ''}`}>
      <span className="mr-1">🆘</span>
      {developer.name}
    </span>
  );
}

function DeveloperInline({ className }: { className?: string }) {
  return (
    <p className={`text-xs text-slate-500 ${className ?? ''}`}>
      Developed by{' '}
      <span className="font-semibold text-red-700">{developer.name}</span>
      {' '}· {developer.edition}
    </p>
  );
}
