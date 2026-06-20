interface SectionTitleProps {
  title: string;
  className?: string;
}

export default function SectionTitle({ title, className = '' }: SectionTitleProps) {
  return (
    <div className={`mb-4 flex items-center justify-between gap-3 sm:mb-5 ${className}`}>
      <h3 className="section-title mb-0">{title}</h3>
    </div>
  );
}
