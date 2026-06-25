import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { memorizationApi } from '../../api/memorizationApi';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Pagination from '../../components/common/Pagination';
import EmptyState from '../../components/common/EmptyState';
import toast from 'react-hot-toast';
import { FiBookOpen, FiCheck } from 'react-icons/fi';

export default function StudentMemorization() {
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState('');
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['my-memorization', page, statusFilter],
    queryFn: () => memorizationApi.getByStudent('', { page, limit: 10, status: statusFilter }).then((res) => res.data),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, status }) => memorizationApi.updateStatus(id, { status }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['my-memorization'] });
      toast.success('Status updated');
    },
  });

  const records = data?.data || [];
  const statusColors = {
    pending: 'badge-warning', in_progress: 'badge-info',
    completed: 'badge-success', overdue: 'badge-danger',
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Memorization Tasks</h1>
        <p className="text-gray-500 dark:text-gray-400">Your assigned memorization tasks</p>
      </div>

      <div className="card">
        <div className="mb-6">
          <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }} className="input-field max-w-xs">
            <option value="">All Status</option>
            <option value="pending">Pending</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        {isLoading ? (
          <LoadingSpinner />
        ) : records.length === 0 ? (
          <EmptyState title="No memorization tasks" icon={FiBookOpen} />
        ) : (
          <>
            <div className="space-y-4">
              {records.map((record) => (
                <div key={record._id} className="p-4 border border-gray-200 dark:border-gray-700 rounded-xl">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-semibold">{record.surahName}</h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Ayah {record.fromAyah} - {record.toAyah}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        Due: {new Date(record.dueDate).toLocaleDateString()}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Circle: {record.circle?.name} | By: {record.assignedBy?.name}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={statusColors[record.status]}>{record.status.replace('_', ' ')}</span>
                      {record.status !== 'completed' && (
                        <button
                          onClick={() => updateMutation.mutate({
                            id: record._id,
                            status: record.status === 'pending' ? 'in_progress' : 'completed',
                          })}
                          className="btn-primary text-sm py-1 px-3 flex items-center gap-1"
                        >
                          <FiCheck size={14} />
                          {record.status === 'pending' ? 'Start' : 'Complete'}
                        </button>
                      )}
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
