import { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { circleApi } from '../../api/circleApi';
import { attendanceApi } from '../../api/attendanceApi';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import toast from 'react-hot-toast';
import { FiCheck, FiX, FiClock, FiAlertCircle } from 'react-icons/fi';

export default function TeacherAttendance() {
  const [selectedCircle, setSelectedCircle] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [attendance, setAttendance] = useState({});

  const { data: circles } = useQuery({
    queryKey: ['my-circles'],
    queryFn: () => circleApi.getMyCircles().then((res) => res.data.data),
  });

  const { data: circleData, isLoading } = useQuery({
    queryKey: ['circle', selectedCircle],
    queryFn: () => circleApi.getById(selectedCircle).then((res) => res.data.data),
    enabled: !!selectedCircle,
  });

  const saveMutation = useMutation({
    mutationFn: (records) => attendanceApi.bulkRecord(records),
    onSuccess: () => toast.success('Attendance saved'),
    onError: (err) => toast.error(err.response?.data?.message || 'Failed'),
  });

  const circleList = Array.isArray(circles) ? circles : circles?.circles || [];
  const students = circleData?.students || [];

  const handleSave = () => {
    const records = students.map((s) => ({
      student: s._id,
      circle: selectedCircle,
      date,
      status: attendance[s._id] || 'present',
    }));
    saveMutation.mutate(records);
  };

  const statusIcons = {
    present: <FiCheck className="text-green-500" />,
    absent: <FiX className="text-red-500" />,
    late: <FiClock className="text-yellow-500" />,
    excused: <FiAlertCircle className="text-blue-500" />,
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Attendance</h1>
        <p className="text-gray-500 dark:text-gray-400">Record student attendance</p>
      </div>

      <div className="card">
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <select
            value={selectedCircle}
            onChange={(e) => setSelectedCircle(e.target.value)}
            className="input-field"
          >
            <option value="">Select Circle</option>
            {circleList.map((c) => (
              <option key={c._id} value={c._id}>{c.name}</option>
            ))}
          </select>
          <input
            type="date" value={date} onChange={(e) => setDate(e.target.value)}
            className="input-field w-auto"
          />
        </div>

        {!selectedCircle ? (
          <p className="text-center text-gray-500 dark:text-gray-400 py-8">Select a circle to record attendance</p>
        ) : isLoading ? (
          <LoadingSpinner />
        ) : students.length === 0 ? (
          <p className="text-center text-gray-500 dark:text-gray-400 py-8">No students in this circle</p>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-700/50">
                  <tr>
                    <th className="table-header">Student</th>
                    <th className="table-header">Email</th>
                    <th className="table-header">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {students.map((student) => (
                    <tr key={student._id}>
                      <td className="table-cell font-medium">{student.name}</td>
                      <td className="table-cell">{student.email}</td>
                      <td className="table-cell">
                        <div className="flex gap-2">
                          {['present', 'absent', 'late', 'excused'].map((status) => (
                            <button
                              key={status}
                              onClick={() => setAttendance({ ...attendance, [student._id]: status })}
                              className={`p-2 rounded-lg border-2 transition-colors ${
                                (attendance[student._id] || 'present') === status
                                  ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                                  : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                              }`}
                              title={status}
                            >
                              {statusIcons[status]}
                            </button>
                          ))}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex justify-end mt-4">
              <button onClick={handleSave} disabled={saveMutation.isPending} className="btn-primary">
                {saveMutation.isPending ? 'Saving...' : 'Save Attendance'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
