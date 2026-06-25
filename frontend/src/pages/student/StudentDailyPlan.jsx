import { useQuery } from '@tanstack/react-query';
import { memorizationApi } from '../../api/memorizationApi';
import { revisionApi } from '../../api/revisionApi';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';
import { FiBookOpen, FiBook, FiClipboard } from 'react-icons/fi';

export default function StudentDailyPlan() {
  const { data: memoPlan, isLoading: memoLoading } = useQuery({
    queryKey: ['daily-memorization'],
    queryFn: () => memorizationApi.getDailyPlan().then((res) => res.data.data),
  });

  const { data: revisionPlan, isLoading: revisionLoading } = useQuery({
    queryKey: ['daily-revision'],
    queryFn: () => revisionApi.getDailyPlan().then((res) => res.data.data),
  });

  if (memoLoading || revisionLoading) return <LoadingSpinner size="lg" />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Daily Plan</h1>
        <p className="text-gray-500 dark:text-gray-400">
          Today&apos;s memorization and revision tasks - {new Date().toLocaleDateString()}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <div className="flex items-center gap-2 mb-4">
            <FiBookOpen className="text-primary-600" size={20} />
            <h3 className="text-lg font-semibold">Memorization Tasks</h3>
          </div>
          {!memoPlan || memoPlan.length === 0 ? (
            <EmptyState title="No memorization tasks today" icon={FiClipboard} />
          ) : (
            <div className="space-y-3">
              {memoPlan.map((task) => (
                <div key={task._id} className="p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <h4 className="font-medium">{task.surahName}</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Ayah {task.fromAyah} - {task.toAyah}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">Circle: {task.circle?.name}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card">
          <div className="flex items-center gap-2 mb-4">
            <FiBook className="text-blue-600" size={20} />
            <h3 className="text-lg font-semibold">Revision Tasks</h3>
          </div>
          {!revisionPlan || revisionPlan.length === 0 ? (
            <EmptyState title="No revision tasks today" icon={FiClipboard} />
          ) : (
            <div className="space-y-3">
              {revisionPlan.map((task) => (
                <div key={task._id} className="p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <h4 className="font-medium">{task.surahName}</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Ayah {task.fromAyah} - {task.toAyah}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">Circle: {task.circle?.name}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
