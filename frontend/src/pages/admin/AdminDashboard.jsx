import { useQuery } from '@tanstack/react-query';
import { userApi } from '../../api/userApi';
import StatsCard from '../../components/common/StatsCard';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { FiUsers, FiBookOpen, FiCircle, FiActivity } from 'react-icons/fi';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const COLORS = ['#22c55e', '#3b82f6', '#f59e0b', '#ef4444'];

export default function AdminDashboard() {
  const { data, isLoading } = useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: () => userApi.getDashboardStats().then((res) => res.data.data),
  });

  if (isLoading) return <LoadingSpinner size="lg" />;

  const stats = data || {};
  const pieData = [
    { name: 'Students', value: stats.totalStudents || 0 },
    { name: 'Teachers', value: stats.totalTeachers || 0 },
    { name: 'Admins', value: (stats.totalUsers || 0) - (stats.totalStudents || 0) - (stats.totalTeachers || 0) },
  ];

  const barData = [
    { name: 'Users', count: stats.totalUsers || 0 },
    { name: 'Students', count: stats.totalStudents || 0 },
    { name: 'Teachers', count: stats.totalTeachers || 0 },
    { name: 'Circles', count: stats.totalCircles || 0 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <p className="text-gray-500 dark:text-gray-400">Platform overview and statistics</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard title="Total Users" value={stats.totalUsers || 0} icon={FiUsers} color="blue" />
        <StatsCard title="Students" value={stats.totalStudents || 0} icon={FiBookOpen} color="green" />
        <StatsCard title="Teachers" value={stats.totalTeachers || 0} icon={FiUsers} color="purple" />
        <StatsCard title="Active Circles" value={stats.activeCircles || 0} icon={FiCircle} color="yellow" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Platform Overview</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#22c55e" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold mb-4">User Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" outerRadius={100} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                {pieData.map((_, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Recent Users</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700/50">
              <tr>
                <th className="table-header">Name</th>
                <th className="table-header">Email</th>
                <th className="table-header">Role</th>
                <th className="table-header">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {(stats.recentUsers || []).map((user) => (
                <tr key={user._id}>
                  <td className="table-cell font-medium">{user.name}</td>
                  <td className="table-cell">{user.email}</td>
                  <td className="table-cell">
                    <span className={`badge-${user.role === 'admin' ? 'danger' : user.role === 'teacher' ? 'info' : 'success'}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="table-cell">{new Date(user.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
