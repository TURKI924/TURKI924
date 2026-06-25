import { useQuery } from '@tanstack/react-query';
import { userApi } from '../../api/userApi';
import { useAuth } from '../../context/AuthContext';
import StatsCard from '../../components/common/StatsCard';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { FiBookOpen, FiCalendar, FiStar, FiTrendingUp, FiBook, FiClipboard } from 'react-icons/fi';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const COLORS = ['#22c55e', '#e5e7eb'];

export default function StudentDashboard() {
  const { user } = useAuth();

  const { data: stats, isLoading } = useQuery({
    queryKey: ['student-stats'],
    queryFn: () => userApi.getStudentStats().then((res) => res.data.data),
  });

  if (isLoading) return <LoadingSpinner size="lg" />;

  const progress = stats?.progress;
  const completionData = [
    { name: 'Memorized', value: progress?.completionPercentage || 0 },
    { name: 'Remaining', value: 100 - (progress?.completionPercentage || 0) },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Welcome, {user?.name}</h1>
        <p className="text-gray-500 dark:text-gray-400">Your Quran memorization journey</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Completion"
          value={`${progress?.completionPercentage || 0}%`}
          icon={FiTrendingUp}
          color="primary"
        />
        <StatsCard
          title="Pages Memorized"
          value={progress?.totalMemorizedPages || 0}
          icon={FiBookOpen}
          color="green"
          subtitle="out of 604"
        />
        <StatsCard
          title="Pending Tasks"
          value={stats?.pendingMemo || 0}
          icon={FiClipboard}
          color="yellow"
        />
        <StatsCard
          title="Avg Score"
          value={Math.round(stats?.evaluationStats?.avgScore || 0)}
          icon={FiStar}
          color="blue"
          subtitle={`${stats?.evaluationStats?.totalEvaluations || 0} evaluations`}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Quran Completion</h3>
          <div className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={completionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={100}
                  dataKey="value"
                  startAngle={90}
                  endAngle={-270}
                >
                  {completionData.map((_, index) => (
                    <Cell key={index} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-primary-600">{progress?.completionPercentage || 0}%</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">of Quran memorized</p>
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Current Progress</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
              <span className="text-sm text-gray-600 dark:text-gray-400">Current Surah</span>
              <span className="font-semibold">{progress?.currentSurah || 1}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
              <span className="text-sm text-gray-600 dark:text-gray-400">Current Page</span>
              <span className="font-semibold">{progress?.currentPage || 1}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
              <span className="text-sm text-gray-600 dark:text-gray-400">Current Juz</span>
              <span className="font-semibold">{progress?.currentJuz || 1}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
              <span className="text-sm text-gray-600 dark:text-gray-400">Pages Revised</span>
              <span className="font-semibold">{progress?.totalRevisedPages || 0}</span>
            </div>
          </div>
        </div>
      </div>

      {stats?.circles && stats.circles.length > 0 && (
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">My Circles</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {stats.circles.map((circle) => (
              <div key={circle._id} className="p-4 border border-gray-200 dark:border-gray-700 rounded-xl">
                <h4 className="font-semibold">{circle.name}</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Teacher: {circle.teacher?.name || 'N/A'}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
