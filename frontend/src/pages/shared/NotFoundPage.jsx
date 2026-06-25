import { Link } from 'react-router-dom';
import { FiAlertTriangle } from 'react-icons/fi';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4">
      <div className="text-center">
        <FiAlertTriangle className="mx-auto text-yellow-500 mb-4" size={64} />
        <h1 className="text-6xl font-bold mb-2">404</h1>
        <p className="text-xl text-gray-500 dark:text-gray-400 mb-6">Page not found</p>
        <Link to="/" className="btn-primary">Go Home</Link>
      </div>
    </div>
  );
}
