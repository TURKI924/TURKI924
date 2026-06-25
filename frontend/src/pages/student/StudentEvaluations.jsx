import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { evaluationApi } from '../../api/evaluationApi';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Pagination from '../../components/common/Pagination';
import EmptyState from '../../components/common/EmptyState';
import { FiStar } from 'react-icons/fi';

export default function StudentEvaluations() {
  const [page, setPage] = useState(1);

  const { data, isLoading } = useQuery({
    queryKey: ['my-evaluations', page],
    queryFn: () => evaluationApi.getByStudent('', { page, limit: 10 }).then((res) => res.data),
  });

  const gradeColors = {
    excellent: 'badge-success', very_good: 'badge-info', good: 'badge-info',
    acceptable: 'badge-warning', weak: 'badge-danger',
  };

  const evaluations = data?.data || [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Evaluations</h1>
        <p className="text-gray-500 dark:text-gray-400">Your evaluation results</p>
      </div>

      <div className="card">
        {isLoading ? (
          <LoadingSpinner />
        ) : evaluations.length === 0 ? (
          <EmptyState title="No evaluations yet" icon={FiStar} />
        ) : (
          <>
            <div className="space-y-4">
              {evaluations.map((ev) => (
                <div key={ev._id} className="p-4 border border-gray-200 dark:border-gray-700 rounded-xl">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold capitalize">{ev.type}</h4>
                        <span className={gradeColors[ev.grade]}>{ev.grade.replace('_', ' ')}</span>
                      </div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Score: {ev.score}/100 | Mistakes: {ev.mistakes}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        By: {ev.teacher?.name} | {new Date(ev.date).toLocaleDateString()}
                      </p>
                      {ev.feedback && (
                        <p className="text-sm mt-2 p-2 bg-gray-50 dark:bg-gray-700/50 rounded">
                          {ev.feedback}
                        </p>
                      )}
                    </div>
                    <div className="text-2xl font-bold text-primary-600">{ev.score}</div>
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
