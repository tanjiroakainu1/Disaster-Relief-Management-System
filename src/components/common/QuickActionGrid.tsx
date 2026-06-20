import { Link } from 'react-router-dom';

interface QuickAction {
  label: string;
  path: string;
  color: string;
}

interface QuickActionGridProps {
  actions: QuickAction[];
}

export default function QuickActionGrid({ actions }: QuickActionGridProps) {
  return (
    <div className="quick-action-grid">
      {actions.map((action) => (
        <Link
          key={action.path}
          to={action.path}
          className={`quick-action-link ${action.color}`}
        >
          {action.label}
        </Link>
      ))}
    </div>
  );
}
