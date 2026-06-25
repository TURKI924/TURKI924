import { useQuery } from '@tanstack/react-query';
import { userApi } from '../../api/userApi';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { FiBookOpen, FiBook, FiTrendingUp } from 'react-icons/fi';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function StudentProgress() {
  const { data: progress, isLoading } = useQuery({
    queryKey: ['quran-progress'],
    queryFn: () => userApi.getQuranProgress().then((res) => res.data.data),
  });

  if (isLoading) return <LoadingSpinner size="lg" />;

  const juzData = [];
  for (let i = 1; i <= 30; i++) {
    const pagesInJuz = progress?.memorizedPages?.filter(
      (p) => Math.ceil(p / 20.13) === i
    ).length || 0;
    juzData.push({ juz: `Juz ${i}`, pages: pagesInJuz });
  }

  const progressPercentage = progress?.completionPercentage || 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Quran Progress</h1>
        <p className="text-gray-500 dark:text-gray-400">Track your memorization journey</p>
      </div>

      <div className="card">
        <h3 className="text-lg font-semibold mb-6">Overall Progress</h3>
        <div className="relative pt-1 mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-primary-600">{progressPercentage}% Complete</span>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {progress?.totalMemorizedPages || 0} / 604 pages
            </span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4">
            <div
              className="bg-primary-600 h-4 rounded-full transition-all duration-500"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="flex items-center gap-3 p-4 bg-green-50 dark:bg-green-900/20 rounded-xl">
            <FiBookOpen className="text-green-600" size={24} />
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Memorized Pages</p>
              <p className="text-xl font-bold">{progress?.totalMemorizedPages || 0}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
            <FiBook className="text-blue-600" size={24} />
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Revised Pages</p>
              <p className="text-xl font-bold">{progress?.totalRevisedPages || 0}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 bg-primary-50 dark:bg-primary-900/20 rounded-xl">
            <FiTrendingUp className="text-primary-600" size={24} />
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Current Juz</p>
              <p className="text-xl font-bold">{progress?.currentJuz || 1}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Progress by Juz</h3>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={juzData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="juz" angle={-45} textAnchor="end" height={80} fontSize={10} />
            <YAxis />
            <Tooltip />
            <Bar dataKey="pages" fill="#22c55e" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
