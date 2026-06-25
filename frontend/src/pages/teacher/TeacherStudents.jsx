import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { circleApi } from '../../api/circleApi';
import { userApi } from '../../api/userApi';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';
import { FiUsers, FiTrendingUp, FiBookOpen } from 'react-icons/fi';

export default function TeacherStudents() {
  const [selectedCircle, setSelectedCircle] = useState('');

  const { data: circles } = useQuery({
    queryKey: ['my-circles'],
    queryFn: () => circleApi.getMyCircles().then((res) => res.data.data),
  });

  const { data: circleData, isLoading } = useQuery({
    queryKey: ['circle', selectedCircle],
    queryFn: () => circleApi.getById(selectedCircle).then((res) => res.data.data),
    enabled: !!selectedCircle,
  });

  const circleList = Array.isArray(circles) ? circles : circles?.circles || [];
  const students = circleData?.students || [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Students</h1>
        <p className="text-gray-500 dark:text-gray-400">View student details and progress</p>
      </div>

      <div className="card">
        <div className="mb-6">
          <select value={selectedCircle} onChange={(e) => setSelectedCircle(e.target.value)} className="input-field max-w-xs">
            <option value="">Select Circle</option>
            {circleList.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
          </select>
        </div>

        {!selectedCircle ? (
          <p className="text-center text-gray-500 dark:text-gray-400 py-8">Select a circle to view students</p>
        ) : isLoading ? (
          <LoadingSpinner />
        ) : students.length === 0 ? (
          <EmptyState title="No students" icon={FiUsers} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {students.map((student) => (
              <div key={student._id} className="p-4 border border-gray-200 dark:border-gray-700 rounded-xl">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center">
                    <span className="text-primary-600 font-semibold">{student.name?.charAt(0)}</span>
                  </div>
                  <div>
                    <h4 className="font-semibold">{student.name}</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{student.email}</p>
                  </div>
                </div>
                <div className="flex gap-4 text-sm text-gray-600 dark:text-gray-400">
                  <span className="flex items-center gap-1"><FiBookOpen size={14} /> Memorization</span>
                  <span className="flex items-center gap-1"><FiTrendingUp size={14} /> Progress</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
