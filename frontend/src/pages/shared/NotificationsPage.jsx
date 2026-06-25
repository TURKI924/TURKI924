import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { notificationApi } from '../../api/notificationApi';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Pagination from '../../components/common/Pagination';
import EmptyState from '../../components/common/EmptyState';
import toast from 'react-hot-toast';
import { FiBell, FiCheck, FiCheckCircle, FiTrash2 } from 'react-icons/fi';

export default function NotificationsPage() {
  const [page, setPage] = useState(1);
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['notifications', page],
    queryFn: () => notificationApi.getAll({ page, limit: 15 }).then((res) => res.data),
  });

  const markReadMutation = useMutation({
    mutationFn: (id) => notificationApi.markAsRead(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['notifications'] }),
  });

  const markAllMutation = useMutation({
    mutationFn: () => notificationApi.markAllAsRead(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
      toast.success('All marked as read');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => notificationApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
      toast.success('Notification deleted');
    },
  });

  const notifications = data?.data || [];

  const typeColors = {
    task_assigned: 'text-blue-500',
    evaluation: 'text-yellow-500',
    attendance: 'text-green-500',
    announcement: 'text-purple-500',
    reminder: 'text-orange-500',
    system: 'text-gray-500',
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Notifications</h1>
          <p className="text-gray-500 dark:text-gray-400">Stay updated with your activities</p>
        </div>
        <button onClick={() => markAllMutation.mutate()} className="btn-secondary flex items-center gap-2 text-sm">
          <FiCheckCircle size={16} /> Mark all as read
        </button>
      </div>

      <div className="card">
        {isLoading ? (
          <LoadingSpinner />
        ) : notifications.length === 0 ? (
          <EmptyState title="No notifications" icon={FiBell} />
        ) : (
          <>
            <div className="space-y-2">
              {notifications.map((n) => (
                <div
                  key={n._id}
                  className={`p-4 rounded-xl border transition-colors ${
                    n.isRead
                      ? 'border-gray-200 dark:border-gray-700'
                      : 'border-primary-200 dark:border-primary-800 bg-primary-50/50 dark:bg-primary-900/10'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <FiBell className={typeColors[n.type] || 'text-gray-500'} size={16} />
                        <h4 className="font-medium">{n.title}</h4>
                        {!n.isRead && <span className="w-2 h-2 bg-primary-500 rounded-full" />}
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{n.message}</p>
                      <p className="text-xs text-gray-400 mt-1">
                        {n.sender?.name && `From: ${n.sender.name} | `}
                        {new Date(n.createdAt).toLocaleString()}
                      </p>
                    </div>
                    <div className="flex gap-1 ml-4">
                      {!n.isRead && (
                        <button onClick={() => markReadMutation.mutate(n._id)} className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-gray-700" title="Mark as read">
                          <FiCheck size={16} />
                        </button>
                      )}
                      <button onClick={() => deleteMutation.mutate(n._id)} className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-red-500" title="Delete">
                        <FiTrash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <Pagination pagination={data?.pagination} onPageChange={setPage} />
          </>
        )}
      </div>
    </div>
  );
}
