import { useQuery } from '@tanstack/react-query';
import { circleApi } from '../../api/circleApi';
import StatsCard from '../../components/common/StatsCard';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { FiCircle, FiUsers, FiBookOpen, FiCalendar } from 'react-icons/fi';

export default function TeacherDashboard() {
  const { data: circles, isLoading } = useQuery({
    queryKey: ['my-circles'],
    queryFn: () => circleApi.getMyCircles().then((res) => res.data.data),
  });

  if (isLoading) return <LoadingSpinner size="lg" />;

  const circleList = Array.isArray(circles) ? circles : circles?.circles || [];
  const totalStudents = circleList.reduce((sum, c) => sum + (c.students?.length || 0), 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Teacher Dashboard</h1>
        <p className="text-gray-500 dark:text-gray-400">Manage your Quran circles and students</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard title="My Circles" value={circleList.length} icon={FiCircle} color="primary" />
        <StatsCard title="Total Students" value={totalStudents} icon={FiUsers} color="blue" />
        <StatsCard title="Active Tasks" value={0} icon={FiBookOpen} color="green" />
        <StatsCard title="Today's Sessions" value={0} icon={FiCalendar} color="yellow" />
      </div>

      <div className="card">
        <h3 className="text-lg font-semibold mb-4">My Circles</h3>
        {circleList.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400 text-center py-8">No circles yet. Create one to get started.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {circleList.map((circle) => (
              <div key={circle._id} className="p-4 border border-gray-200 dark:border-gray-700 rounded-xl hover:border-primary-300 dark:hover:border-primary-700 transition-colors">
                <h4 className="font-semibold">{circle.name}</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{circle.description || 'No description'}</p>
                <div className="flex items-center gap-2 mt-3 text-sm text-gray-600 dark:text-gray-400">
                  <FiUsers size={14} />
                  <span>{circle.students?.length || 0} students</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
