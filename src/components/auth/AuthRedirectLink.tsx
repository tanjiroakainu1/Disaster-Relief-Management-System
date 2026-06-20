import { Link } from 'react-router-dom';
import Button from '../common/Button';

interface AuthRedirectLinkProps {
  message: string;
  linkText: string;
  to: '/login' | '/register';
}

export default function AuthRedirectLink({ message, linkText, to }: AuthRedirectLinkProps) {
  return (
    <div className="mt-6 space-y-3 border-t border-slate-100 pt-6">
      <p className="text-center text-sm text-slate-500">{message}</p>
      <Link to={to} className="block">
        <Button variant="secondary" size="lg" fullWidth>
          {linkText}
        </Button>
      </Link>
    </div>
  );
}
