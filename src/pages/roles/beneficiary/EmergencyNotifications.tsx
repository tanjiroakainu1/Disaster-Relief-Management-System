import { useState } from 'react';
import PageHeader from '../../../components/common/PageHeader';
import AlertMessage from '../../../components/common/AlertMessage';
import StatusBadge from '../../../components/common/StatusBadge';
import EmptyState from '../../../components/common/EmptyState';
import { useAuth } from '../../../context/AuthContext';
import { getNotificationsForUser, markNotificationRead } from '../../../data';
import { useLiveData } from '../../../hooks/useLiveData';
import Button from '../../../components/common/Button';

export default function EmergencyNotifications() {
  const { user } = useAuth();
  const [notifications, refresh] = useLiveData(
    () => (user ? getNotificationsForUser(user.email, user.role) : []),
    [user?.email, user?.role]
  );
  const [alert, setAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const handleMarkRead = (id: string) => {
    markNotificationRead(id);
    refresh();
    setAlert({ type: 'success', message: 'Notification marked as read' });
  };

  const unread = notifications.filter((n) => !n.read);

  return (
    <div className="page-shell">
      <PageHeader
        title="Emergency Notifications"
        description="View disaster warnings and emergency alerts"
        actions={unread.length > 0 ? (
          <span className="inline-flex items-center rounded-full bg-red-100 px-3 py-1.5 text-xs font-bold text-red-700 ring-1 ring-red-200/80">
            {unread.length} unread
          </span>
        ) : undefined}
      />
      {alert && <AlertMessage type={alert.type} message={alert.message} onClose={() => setAlert(null)} />}
      <div className="space-y-3">
        {notifications.length === 0 ? (
          <EmptyState message="No notifications at this time" />
        ) : notifications.map((n) => (
          <div key={n.id} className={`notification-card ${!n.read ? 'notification-card-unread' : ''}`}>
            <div className="notification-card-inner">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-semibold text-slate-900">{n.title}</h3>
                  <StatusBadge status={n.type === 'emergency' ? 'active' : n.type} />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{n.message}</p>
                <p className="mt-3 text-xs font-medium text-slate-400">{new Date(n.createdAt).toLocaleString()}</p>
              </div>
              {!n.read && (
                <Button variant="link-primary" fullWidth className="sm:w-auto sm:shrink-0" onClick={() => handleMarkRead(n.id)}>
                  Mark Read
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
