import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { attendanceApi } from '../../api/attendanceApi';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Pagination from '../../components/common/Pagination';
import StatsCard from '../../components/common/StatsCard';
import { FiCalendar, FiCheck, FiX, FiClock } from 'react-icons/fi';

export default function StudentAttendance() {
  const [page, setPage] = useState(1);

  const { data: statsData } = useQuery({
    queryKey: ['attendance-stats'],
    queryFn: () => attendanceApi.getStats().then((res) => res.data.data),
  });

  const { data, isLoading } = useQuery({
    queryKey: ['my-attendance', page],
    queryFn: () => attendanceApi.getByStudent('', { page, limit: 10 }).then((res) => res.data),
  });

  const records = data?.data || [];
  const stats = statsData || {};

  const statusIcons = {
    present: <FiCheck className="text-green-500" size={16} />,
    absent: <FiX className="text-red-500" size={16} />,
    late: <FiClock className="text-yellow-500" size={16} />,
    excused: <FiCalendar className="text-blue-500" size={16} />,
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Attendance History</h1>
        <p className="text-gray-500 dark:text-gray-400">Your attendance records</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard title="Total Days" value={stats.total || 0} icon={FiCalendar} color="blue" />
        <StatsCard title="Present" value={stats.present || 0} icon={FiCheck} color="green" />
        <StatsCard title="Absent" value={stats.absent || 0} icon={FiX} color="red" />
        <StatsCard title="Attendance Rate" value={`${stats.attendanceRate || 0}%`} icon={FiClock} color="primary" />
      </div>

      <div className="card">
        {isLoading ? (
          <LoadingSpinner />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-700/50">
                  <tr>
                    <th className="table-header">Date</th>
                    <th className="table-header">Circle</th>
                    <th className="table-header">Status</th>
                    <th className="table-header">Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {records.map((record) => (
                    <tr key={record._id}>
                      <td className="table-cell">{new Date(record.date).toLocaleDateString()}</td>
                      <td className="table-cell">{record.circle?.name}</td>
                      <td className="table-cell">
                        <div className="flex items-center gap-2">
                          {statusIcons[record.status]}
                          <span className="capitalize">{record.status}</span>
                        </div>
                      </td>
                      <td className="table-cell">{record.notes || '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Pagination pagination={data?.pagination} onPageChange={setPage} />
          </>
        )}
      </div>
    </div>
  );
}
