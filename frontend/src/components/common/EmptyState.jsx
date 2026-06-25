import { FiInbox } from 'react-icons/fi';

export default function EmptyState({ title = 'No data found', message = 'There are no items to display.', icon: Icon = FiInbox }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <Icon className="text-gray-300 dark:text-gray-600 mb-4" size={48} />
      <h3 className="text-lg font-medium text-gray-600 dark:text-gray-400">{title}</h3>
      <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">{message}</p>
    </div>
  );
}
