import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';

import ProtectedRoute from './components/common/ProtectedRoute';
import DashboardLayout from './components/layout/DashboardLayout';

import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';

import AdminDashboard from './pages/admin/AdminDashboard';
import UsersManagement from './pages/admin/UsersManagement';
import CirclesManagement from './pages/admin/CirclesManagement';
import ReportsDashboard from './pages/admin/ReportsDashboard';

import TeacherDashboard from './pages/teacher/TeacherDashboard';
import TeacherCircles from './pages/teacher/TeacherCircles';
import TeacherAttendance from './pages/teacher/TeacherAttendance';
import TeacherMemorization from './pages/teacher/TeacherMemorization';
import TeacherRevision from './pages/teacher/TeacherRevision';
import TeacherEvaluations from './pages/teacher/TeacherEvaluations';
import TeacherStudents from './pages/teacher/TeacherStudents';

import StudentDashboard from './pages/student/StudentDashboard';
import StudentMemorization from './pages/student/StudentMemorization';
import StudentRevision from './pages/student/StudentRevision';
import StudentAttendance from './pages/student/StudentAttendance';
import StudentEvaluations from './pages/student/StudentEvaluations';
import StudentProgress from './pages/student/StudentProgress';
import StudentDailyPlan from './pages/student/StudentDailyPlan';

import NotificationsPage from './pages/shared/NotificationsPage';
import SettingsPage from './pages/shared/SettingsPage';
import UnauthorizedPage from './pages/shared/UnauthorizedPage';
import NotFoundPage from './pages/shared/NotFoundPage';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000,
    },
  },
});

function HomeRedirect() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <Navigate to={`/${user.role}`} replace />;
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<HomeRedirect />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              <Route path="/unauthorized" element={<UnauthorizedPage />} />

              {/* Admin Routes */}
              <Route
                element={
                  <ProtectedRoute roles={['admin']}>
                    <DashboardLayout />
                  </ProtectedRoute>
                }
              >
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/users" element={<UsersManagement />} />
                <Route path="/admin/circles" element={<CirclesManagement />} />
                <Route path="/admin/reports" element={<ReportsDashboard />} />
              </Route>

              {/* Teacher Routes */}
              <Route
                element={
                  <ProtectedRoute roles={['teacher']}>
                    <DashboardLayout />
                  </ProtectedRoute>
                }
              >
                <Route path="/teacher" element={<TeacherDashboard />} />
                <Route path="/teacher/circles" element={<TeacherCircles />} />
                <Route path="/teacher/attendance" element={<TeacherAttendance />} />
                <Route path="/teacher/memorization" element={<TeacherMemorization />} />
                <Route path="/teacher/revision" element={<TeacherRevision />} />
                <Route path="/teacher/evaluations" element={<TeacherEvaluations />} />
                <Route path="/teacher/students" element={<TeacherStudents />} />
              </Route>

              {/* Student Routes */}
              <Route
                element={
                  <ProtectedRoute roles={['student']}>
                    <DashboardLayout />
                  </ProtectedRoute>
                }
              >
                <Route path="/student" element={<StudentDashboard />} />
                <Route path="/student/memorization" element={<StudentMemorization />} />
                <Route path="/student/revision" element={<StudentRevision />} />
                <Route path="/student/attendance" element={<StudentAttendance />} />
                <Route path="/student/evaluations" element={<StudentEvaluations />} />
                <Route path="/student/progress" element={<StudentProgress />} />
                <Route path="/student/tasks" element={<StudentDailyPlan />} />
              </Route>

              {/* Shared Routes */}
              <Route
                element={
                  <ProtectedRoute roles={['admin', 'teacher', 'student']}>
                    <DashboardLayout />
                  </ProtectedRoute>
                }
              >
                <Route path="/notifications" element={<NotificationsPage />} />
                <Route path="/settings" element={<SettingsPage />} />
              </Route>

              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </BrowserRouter>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3000,
              style: {
                borderRadius: '12px',
                padding: '12px 16px',
              },
            }}
          />
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
