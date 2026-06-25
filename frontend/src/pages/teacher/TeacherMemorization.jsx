import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { circleApi } from '../../api/circleApi';
import { memorizationApi } from '../../api/memorizationApi';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Pagination from '../../components/common/Pagination';
import Modal from '../../components/common/Modal';
import toast from 'react-hot-toast';
import { FiPlus } from 'react-icons/fi';

export default function TeacherMemorization() {
  const [selectedCircle, setSelectedCircle] = useState('');
  const [showAssign, setShowAssign] = useState(false);
  const [page, setPage] = useState(1);
  const [form, setForm] = useState({
    student: '', surahNumber: 1, surahName: '', fromAyah: 1, toAyah: 1,
    fromPage: '', toPage: '', juz: '', dueDate: '',
  });
  const queryClient = useQueryClient();

  const { data: circles } = useQuery({
    queryKey: ['my-circles'],
    queryFn: () => circleApi.getMyCircles().then((res) => res.data.data),
  });

  const { data: circleData } = useQuery({
    queryKey: ['circle', selectedCircle],
    queryFn: () => circleApi.getById(selectedCircle).then((res) => res.data.data),
    enabled: !!selectedCircle,
  });

  const { data: records, isLoading } = useQuery({
    queryKey: ['memorization-circle', selectedCircle, page],
    queryFn: () => memorizationApi.getByCircle(selectedCircle, { page, limit: 10 }).then((res) => res.data),
    enabled: !!selectedCircle,
  });

  const assignMutation = useMutation({
    mutationFn: (data) => memorizationApi.assign(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['memorization-circle'] });
      toast.success('Task assigned');
      setShowAssign(false);
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed'),
  });

  const circleList = Array.isArray(circles) ? circles : circles?.circles || [];
  const students = circleData?.students || [];

  const handleAssign = (e) => {
    e.preventDefault();
    assignMutation.mutate({
      ...form,
      circle: selectedCircle,
      surahNumber: parseInt(form.surahNumber),
      fromAyah: parseInt(form.fromAyah),
      toAyah: parseInt(form.toAyah),
      fromPage: form.fromPage ? parseInt(form.fromPage) : undefined,
      toPage: form.toPage ? parseInt(form.toPage) : undefined,
      juz: form.juz ? parseInt(form.juz) : undefined,
    });
  };

  const statusColors = {
    pending: 'badge-warning', in_progress: 'badge-info',
    completed: 'badge-success', overdue: 'badge-danger',
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Memorization Tasks</h1>
          <p className="text-gray-500 dark:text-gray-400">Assign and manage memorization tasks</p>
        </div>
        <button onClick={() => setShowAssign(true)} disabled={!selectedCircle} className="btn-primary flex items-center gap-2">
          <FiPlus size={18} /> Assign Task
        </button>
      </div>

      <div className="card">
        <div className="mb-6">
          <select value={selectedCircle} onChange={(e) => setSelectedCircle(e.target.value)} className="input-field max-w-xs">
            <option value="">Select Circle</option>
            {circleList.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
          </select>
        </div>

        {!selectedCircle ? (
          <p className="text-center text-gray-500 dark:text-gray-400 py-8">Select a circle to view tasks</p>
        ) : isLoading ? (
          <LoadingSpinner />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-700/50">
                  <tr>
                    <th className="table-header">Student</th>
                    <th className="table-header">Surah</th>
                    <th className="table-header">Ayah</th>
                    <th className="table-header">Due Date</th>
                    <th className="table-header">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {(records?.data || []).map((r) => (
                    <tr key={r._id}>
                      <td className="table-cell font-medium">{r.student?.name}</td>
                      <td className="table-cell">{r.surahName}</td>
                      <td className="table-cell">{r.fromAyah} - {r.toAyah}</td>
                      <td className="table-cell">{new Date(r.dueDate).toLocaleDateString()}</td>
                      <td className="table-cell"><span className={statusColors[r.status]}>{r.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Pagination pagination={records?.pagination} onPageChange={setPage} />
          </>
        )}
      </div>

      <Modal isOpen={showAssign} onClose={() => setShowAssign(false)} title="Assign Memorization Task">
        <form onSubmit={handleAssign} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1.5">Student</label>
            <select value={form.student} onChange={(e) => setForm({ ...form, student: e.target.value })} className="input-field" required>
              <option value="">Select Student</option>
              {students.map((s) => <option key={s._id} value={s._id}>{s.name}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1.5">Surah Name</label>
              <input type="text" value={form.surahName} onChange={(e) => setForm({ ...form, surahName: e.target.value })} className="input-field" required />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Surah Number</label>
              <input type="number" value={form.surahNumber} onChange={(e) => setForm({ ...form, surahNumber: e.target.value })} className="input-field" min={1} max={114} required />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1.5">From Ayah</label>
              <input type="number" value={form.fromAyah} onChange={(e) => setForm({ ...form, fromAyah: e.target.value })} className="input-field" min={1} required />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">To Ayah</label>
              <input type="number" value={form.toAyah} onChange={(e) => setForm({ ...form, toAyah: e.target.value })} className="input-field" min={1} required />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Due Date</label>
            <input type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} className="input-field" required />
          </div>
          <div className="flex gap-3 justify-end">
            <button type="button" onClick={() => setShowAssign(false)} className="btn-secondary">Cancel</button>
            <button type="submit" disabled={assignMutation.isPending} className="btn-primary">Assign</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
