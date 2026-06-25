import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  FiHome, FiUsers, FiBookOpen, FiCalendar, FiStar,
  FiBarChart2, FiBell, FiSettings, FiCircle, FiClipboard,
  FiTrendingUp, FiBook
} from 'react-icons/fi';

const adminLinks = [
  { to: '/admin', icon: FiHome, label: 'Dashboard' },
  { to: '/admin/users', icon: FiUsers, label: 'Users' },
  { to: '/admin/circles', icon: FiCircle, label: 'Quran Circles' },
  { to: '/admin/reports', icon: FiBarChart2, label: 'Reports' },
];

const teacherLinks = [
  { to: '/teacher', icon: FiHome, label: 'Dashboard' },
  { to: '/teacher/circles', icon: FiCircle, label: 'My Circles' },
  { to: '/teacher/attendance', icon: FiCalendar, label: 'Attendance' },
  { to: '/teacher/memorization', icon: FiBookOpen, label: 'Memorization' },
  { to: '/teacher/revision', icon: FiBook, label: 'Revision' },
  { to: '/teacher/evaluations', icon: FiStar, label: 'Evaluations' },
  { to: '/teacher/students', icon: FiUsers, label: 'Students' },
];

const studentLinks = [
  { to: '/student', icon: FiHome, label: 'Dashboard' },
  { to: '/student/memorization', icon: FiBookOpen, label: 'Memorization' },
  { to: '/student/revision', icon: FiBook, label: 'Revision' },
  { to: '/student/attendance', icon: FiCalendar, label: 'Attendance' },
  { to: '/student/evaluations', icon: FiStar, label: 'Evaluations' },
  { to: '/student/progress', icon: FiTrendingUp, label: 'Progress' },
  { to: '/student/tasks', icon: FiClipboard, label: 'Daily Plan' },
];

export default function Sidebar({ isOpen, onClose }) {
  const { user } = useAuth();

  const links = user?.role === 'admin'
    ? adminLinks
    : user?.role === 'teacher'
      ? teacherLinks
      : studentLinks;

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={`fixed top-0 left-0 z-40 h-full w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 transform transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center gap-3 p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center">
            <FiBookOpen className="text-white" size={20} />
          </div>
          <div>
            <h1 className="font-bold text-lg">Quran Platform</h1>
            <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">{user?.role}</p>
          </div>
        </div>

        <nav className="p-4 space-y-1">
          {links.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/admin' || to === '/teacher' || to === '/student'}
              className={({ isActive }) =>
                isActive ? 'sidebar-link-active' : 'sidebar-link'
              }
              onClick={onClose}
            >
              <Icon size={20} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 dark:border-gray-700">
          <NavLink
            to="/notifications"
            className={({ isActive }) =>
              isActive ? 'sidebar-link-active' : 'sidebar-link'
            }
            onClick={onClose}
          >
            <FiBell size={20} />
            <span>Notifications</span>
          </NavLink>
          <NavLink
            to="/settings"
            className={({ isActive }) =>
              isActive ? 'sidebar-link-active' : 'sidebar-link'
            }
            onClick={onClose}
          >
            <FiSettings size={20} />
            <span>Settings</span>
          </NavLink>
        </div>
      </aside>
    </>
  );
}
