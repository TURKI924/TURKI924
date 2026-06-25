import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

export default function Pagination({ pagination, onPageChange }) {
  if (!pagination || pagination.totalPages <= 1) return null;

  const { page, totalPages, hasNextPage, hasPrevPage, total } = pagination;

  return (
    <div className="flex items-center justify-between px-4 py-3">
      <p className="text-sm text-gray-600 dark:text-gray-400">
        Showing page {page} of {totalPages} ({total} total)
      </p>
      <div className="flex gap-2">
        <button
          onClick={() => onPageChange(page - 1)}
          disabled={!hasPrevPage}
          className="btn-secondary flex items-center gap-1 text-sm py-1.5 px-3 disabled:opacity-50"
        >
          <FiChevronLeft /> Previous
        </button>
        <button
          onClick={() => onPageChange(page + 1)}
          disabled={!hasNextPage}
          className="btn-secondary flex items-center gap-1 text-sm py-1.5 px-3 disabled:opacity-50"
        >
          Next <FiChevronRight />
        </button>
      </div>
    </div>
  );
}
