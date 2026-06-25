import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { circleApi } from '../../api/circleApi';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';
import Modal from '../../components/common/Modal';
import toast from 'react-hot-toast';
import { FiPlus, FiUsers, FiCircle, FiUserPlus } from 'react-icons/fi';

export default function TeacherCircles() {
  const [showCreate, setShowCreate] = useState(false);
  const [showAddStudent, setShowAddStudent] = useState(false);
  const [selectedCircle, setSelectedCircle] = useState(null);
  const [form, setForm] = useState({ name: '', description: '', maxStudents: 30 });
  const [studentId, setStudentId] = useState('');
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['my-circles'],
    queryFn: () => circleApi.getMyCircles().then((res) => res.data.data),
  });

  const createMutation = useMutation({
    mutationFn: (data) => circleApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['my-circles'] });
      toast.success('Circle created');
      setShowCreate(false);
      setForm({ name: '', description: '', maxStudents: 30 });
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed'),
  });

  const addStudentMutation = useMutation({
    mutationFn: ({ circleId, studentId }) => circleApi.addStudent(circleId, studentId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['my-circles'] });
      toast.success('Student added');
      setShowAddStudent(false);
      setStudentId('');
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed'),
  });

  const circleList = Array.isArray(data) ? data : data?.circles || [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">My Circles</h1>
          <p className="text-gray-500 dark:text-gray-400">Manage your Quran circles</p>
        </div>
        <button onClick={() => setShowCreate(true)} className="btn-primary flex items-center gap-2">
          <FiPlus size={18} /> New Circle
        </button>
      </div>

      {isLoading ? (
        <LoadingSpinner />
      ) : circleList.length === 0 ? (
        <EmptyState title="No circles yet" message="Create your first Quran circle" icon={FiCircle} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {circleList.map((circle) => (
            <div key={circle._id} className="card">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold">{circle.name}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{circle.description || 'No description'}</p>
                </div>
                <button
                  onClick={() => { setSelectedCircle(circle); setShowAddStudent(true); }}
                  className="btn-secondary flex items-center gap-1 text-sm py-1.5 px-3"
                >
                  <FiUserPlus size={14} /> Add Student
                </button>
              </div>

              <div className="flex items-center gap-2 mb-4 text-sm text-gray-600 dark:text-gray-400">
                <FiUsers size={14} />
                <span>{circle.students?.length || 0} / {circle.maxStudents} students</span>
              </div>

              {circle.students && circle.students.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400">Students:</h4>
                  {circle.students.map((student) => (
                    <div key={student._id} className="flex items-center justify-between py-2 px-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg text-sm">
                      <span>{student.name}</span>
                      <span className="text-gray-400">{student.email}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={showCreate} onClose={() => setShowCreate(false)} title="Create Circle">
        <form onSubmit={(e) => { e.preventDefault(); createMutation.mutate(form); }} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1.5">Name</label>
            <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" required />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Description</label>
            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input-field" rows={3} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Max Students</label>
            <input type="number" value={form.maxStudents} onChange={(e) => setForm({ ...form, maxStudents: parseInt(e.target.value) })} className="input-field" min={1} />
          </div>
          <div className="flex gap-3 justify-end">
            <button type="button" onClick={() => setShowCreate(false)} className="btn-secondary">Cancel</button>
            <button type="submit" disabled={createMutation.isPending} className="btn-primary">Create</button>
          </div>
        </form>
      </Modal>

      <Modal isOpen={showAddStudent} onClose={() => setShowAddStudent(false)} title={`Add Student to ${selectedCircle?.name}`}>
        <form onSubmit={(e) => { e.preventDefault(); addStudentMutation.mutate({ circleId: selectedCircle._id, studentId }); }} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1.5">Student ID</label>
            <input type="text" value={studentId} onChange={(e) => setStudentId(e.target.value)} className="input-field" placeholder="Enter student ID" required />
          </div>
          <div className="flex gap-3 justify-end">
            <button type="button" onClick={() => setShowAddStudent(false)} className="btn-secondary">Cancel</button>
            <button type="submit" disabled={addStudentMutation.isPending} className="btn-primary">Add</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
