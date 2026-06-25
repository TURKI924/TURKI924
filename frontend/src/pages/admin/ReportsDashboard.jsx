import { useQuery } from '@tanstack/react-query';
import { userApi } from '../../api/userApi';
import StatsCard from '../../components/common/StatsCard';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { FiUsers, FiCircle, FiActivity, FiTrendingUp } from 'react-icons/fi';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

export default function ReportsDashboard() {
  const { data, isLoading } = useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: () => userApi.getDashboardStats().then((res) => res.data.data),
  });

  if (isLoading) return <LoadingSpinner size="lg" />;

  const stats = data || {};

  const weeklyData = [
    { day: 'Sun', students: 12, attendance: 10 },
    { day: 'Mon', students: 15, attendance: 14 },
    { day: 'Tue', students: 18, attendance: 16 },
    { day: 'Wed', students: 14, attendance: 13 },
    { day: 'Thu', students: 20, attendance: 18 },
    { day: 'Fri', students: 8, attendance: 7 },
    { day: 'Sat', students: 10, attendance: 9 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Reports Dashboard</h1>
        <p className="text-gray-500 dark:text-gray-400">Platform analytics and reports</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard title="Total Users" value={stats.totalUsers || 0} icon={FiUsers} color="blue" />
        <StatsCard title="Total Circles" value={stats.totalCircles || 0} icon={FiCircle} color="green" />
        <StatsCard title="Active Circles" value={stats.activeCircles || 0} icon={FiActivity} color="yellow" />
        <StatsCard title="Growth" value="+12%" icon={FiTrendingUp} color="purple" subtitle="This month" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Weekly Activity</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="students" stroke="#22c55e" strokeWidth={2} />
              <Line type="monotone" dataKey="attendance" stroke="#3b82f6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Enrollment Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="students" stroke="#22c55e" fill="#22c55e" fillOpacity={0.1} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
