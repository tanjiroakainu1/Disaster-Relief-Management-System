interface PageHeaderProps {
  title: string;
  description?: string;
  actions?: React.ReactNode;
}

export default function PageHeader({ title, description, actions }: PageHeaderProps) {
  return (
    <div className="page-header-card mb-5 flex flex-col gap-4 rounded-2xl border border-slate-200/70 bg-white/80 p-4 shadow-card backdrop-blur-sm sm:mb-6 sm:flex-row sm:items-start sm:justify-between sm:gap-5 sm:p-5 lg:mb-8 lg:p-6">
      <div className="min-w-0 flex-1">
        <div className="page-header-accent" />
        <h1 className="text-balance text-lg font-bold tracking-tight text-slate-900 xs:text-xl sm:text-2xl lg:text-3xl">
          {title}
        </h1>
        {description && (
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-500 sm:mt-2 sm:text-base">
            {description}
          </p>
        )}
      </div>
      {actions && (
        <div className="btn-group w-full shrink-0 sm:max-w-md sm:justify-end lg:max-w-none [&_.btn-primary]:shadow-button [&_.btn-secondary]:shadow-sm">
          {actions}
        </div>
      )}
    </div>
  );
}
