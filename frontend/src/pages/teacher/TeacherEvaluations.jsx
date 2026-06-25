import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { circleApi } from '../../api/circleApi';
import { evaluationApi } from '../../api/evaluationApi';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Pagination from '../../components/common/Pagination';
import Modal from '../../components/common/Modal';
import toast from 'react-hot-toast';
import { FiPlus, FiStar } from 'react-icons/fi';

export default function TeacherEvaluations() {
  const [selectedCircle, setSelectedCircle] = useState('');
  const [showCreate, setShowCreate] = useState(false);
  const [page, setPage] = useState(1);
  const [form, setForm] = useState({
    student: '', type: 'memorization', grade: 'good', score: 80,
    surahName: '', fromAyah: '', toAyah: '', mistakes: 0, feedback: '',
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

  const { data: evaluations, isLoading } = useQuery({
    queryKey: ['evaluations-circle', selectedCircle, page],
    queryFn: () => evaluationApi.getByCircle(selectedCircle, { page, limit: 10 }).then((res) => res.data),
    enabled: !!selectedCircle,
  });

  const createMutation = useMutation({
    mutationFn: (data) => evaluationApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['evaluations-circle'] });
      toast.success('Evaluation created');
      setShowCreate(false);
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed'),
  });

  const circleList = Array.isArray(circles) ? circles : circles?.circles || [];
  const students = circleData?.students || [];

  const gradeColors = {
    excellent: 'badge-success', very_good: 'badge-info', good: 'badge-info',
    acceptable: 'badge-warning', weak: 'badge-danger',
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Evaluations</h1>
          <p className="text-gray-500 dark:text-gray-400">Evaluate student performance</p>
        </div>
        <button onClick={() => setShowCreate(true)} disabled={!selectedCircle} className="btn-primary flex items-center gap-2">
          <FiPlus size={18} /> New Evaluation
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
          <p className="text-center text-gray-500 dark:text-gray-400 py-8">Select a circle</p>
        ) : isLoading ? (
          <LoadingSpinner />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-700/50">
                  <tr>
                    <th className="table-header">Student</th>
                    <th className="table-header">Type</th>
                    <th className="table-header">Grade</th>
                    <th className="table-header">Score</th>
                    <th className="table-header">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {(evaluations?.data || []).map((ev) => (
                    <tr key={ev._id}>
                      <td className="table-cell font-medium">{ev.student?.name}</td>
                      <td className="table-cell capitalize">{ev.type}</td>
                      <td className="table-cell"><span className={gradeColors[ev.grade]}>{ev.grade.replace('_', ' ')}</span></td>
                      <td className="table-cell">{ev.score}/100</td>
                      <td className="table-cell">{new Date(ev.date).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Pagination pagination={evaluations?.pagination} onPageChange={setPage} />
          </>
        )}
      </div>

      <Modal isOpen={showCreate} onClose={() => setShowCreate(false)} title="Create Evaluation">
        <form onSubmit={(e) => { e.preventDefault(); createMutation.mutate({ ...form, circle: selectedCircle, score: parseInt(form.score), mistakes: parseInt(form.mistakes) }); }} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1.5">Student</label>
            <select value={form.student} onChange={(e) => setForm({ ...form, student: e.target.value })} className="input-field" required>
              <option value="">Select</option>
              {students.map((s) => <option key={s._id} value={s._id}>{s.name}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1.5">Type</label>
              <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="input-field">
                <option value="memorization">Memorization</option>
                <option value="revision">Revision</option>
                <option value="tajweed">Tajweed</option>
                <option value="general">General</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Grade</label>
              <select value={form.grade} onChange={(e) => setForm({ ...form, grade: e.target.value })} className="input-field">
                <option value="excellent">Excellent</option>
                <option value="very_good">Very Good</option>
                <option value="good">Good</option>
                <option value="acceptable">Acceptable</option>
                <option value="weak">Weak</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1.5">Score (0-100)</label>
              <input type="number" value={form.score} onChange={(e) => setForm({ ...form, score: e.target.value })} className="input-field" min={0} max={100} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Mistakes</label>
              <input type="number" value={form.mistakes} onChange={(e) => setForm({ ...form, mistakes: e.target.value })} className="input-field" min={0} />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Feedback</label>
            <textarea value={form.feedback} onChange={(e) => setForm({ ...form, feedback: e.target.value })} className="input-field" rows={3} />
          </div>
          <div className="flex gap-3 justify-end">
            <button type="button" onClick={() => setShowCreate(false)} className="btn-secondary">Cancel</button>
            <button type="submit" disabled={createMutation.isPending} className="btn-primary">Submit</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
