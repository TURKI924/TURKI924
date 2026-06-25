import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { circleApi } from '../../api/circleApi';
import SearchInput from '../../components/common/SearchInput';
import Pagination from '../../components/common/Pagination';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';
import Modal from '../../components/common/Modal';
import toast from 'react-hot-toast';
import { FiPlus, FiEdit2, FiTrash2, FiUsers, FiCircle } from 'react-icons/fi';

export default function CirclesManagement() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: '', description: '', maxStudents: 30 });
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['circles', page, search],
    queryFn: () => circleApi.getAll({ page, limit: 10, search }).then((res) => res.data),
  });

  const createMutation = useMutation({
    mutationFn: (data) => circleApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['circles'] });
      toast.success('Circle created successfully');
      setShowModal(false);
      setForm({ name: '', description: '', maxStudents: 30 });
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed to create circle'),
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => circleApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['circles'] });
      toast.success('Circle deleted');
    },
  });

  const circles = data?.data || [];
  const pagination = data?.pagination;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Quran Circles</h1>
          <p className="text-gray-500 dark:text-gray-400">Manage all Quran circles</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary flex items-center gap-2">
          <FiPlus size={18} /> New Circle
        </button>
      </div>

      <div className="card">
        <div className="mb-6">
          <SearchInput onSearch={setSearch} placeholder="Search circles..." />
        </div>

        {isLoading ? (
          <LoadingSpinner />
        ) : circles.length === 0 ? (
          <EmptyState title="No circles found" icon={FiCircle} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {circles.map((circle) => (
              <div key={circle._id} className="card border-2 hover:border-primary-200 dark:hover:border-primary-800 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-semibold text-lg">{circle.name}</h3>
                  <div className="flex gap-1">
                    <button className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
                      <FiEdit2 size={16} />
                    </button>
                    <button
                      onClick={() => {
                        if (confirm('Delete this circle?')) deleteMutation.mutate(circle._id);
                      }}
                      className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-red-500"
                    >
                      <FiTrash2 size={16} />
                    </button>
                  </div>
                </div>
                {circle.description && (
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">{circle.description}</p>
                )}
                <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                  <span className="flex items-center gap-1">
                    <FiUsers size={14} /> {circle.students?.length || 0}/{circle.maxStudents}
                  </span>
                  <span>Teacher: {circle.teacher?.name || 'Unassigned'}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        <Pagination pagination={pagination} onPageChange={setPage} />
      </div>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Create Quran Circle">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            createMutation.mutate(form);
          }}
          className="space-y-4"
        >
          <div>
            <label className="block text-sm font-medium mb-1.5">Circle Name</label>
            <input
              type="text" value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="input-field" required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Description</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="input-field" rows={3}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Max Students</label>
            <input
              type="number" value={form.maxStudents}
              onChange={(e) => setForm({ ...form, maxStudents: parseInt(e.target.value) })}
              className="input-field" min={1} max={100}
            />
          </div>
          <div className="flex gap-3 justify-end">
            <button type="button" onClick={() => setShowModal(false)} className="btn-secondary">Cancel</button>
            <button type="submit" disabled={createMutation.isPending} className="btn-primary">
              {createMutation.isPending ? 'Creating...' : 'Create Circle'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
