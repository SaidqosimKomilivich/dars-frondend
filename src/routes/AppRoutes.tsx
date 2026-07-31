import { Suspense, lazy, FC, ReactNode } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

// Lazy loading components for optimal initial bundle performance
const HomePage = lazy(() =>
  import('../pages/HomePage').then((m) => ({ default: m.HomePage }))
);
const TopicsPage = lazy(() =>
  import('../pages/TopicsPage').then((m) => ({ default: m.TopicsPage }))
);
const TopicDetailPage = lazy(() =>
  import('../pages/TopicDetailPage').then((m) => ({ default: m.TopicDetailPage }))
);
const SearchPage = lazy(() =>
  import('../pages/SearchPage').then((m) => ({ default: m.SearchPage }))
);
const AboutPage = lazy(() =>
  import('../pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ContactPage = lazy(() =>
  import('../pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const AdminLoginPage = lazy(() =>
  import('../pages/AdminLoginPage').then((m) => ({ default: m.AdminLoginPage }))
);
const AdminDashboardPage = lazy(() =>
  import('../pages/AdminDashboardPage').then((m) => ({ default: m.AdminDashboardPage }))
);
const AdminTopicEditorPage = lazy(() =>
  import('../pages/AdminTopicEditorPage').then((m) => ({ default: m.AdminTopicEditorPage }))
);

const ProtectedRoute: FC<{ children: ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuthStore();
  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }
  return <>{children}</>;
};

const PageLoader: FC = () => (
  <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3 text-emerald-400">
    <Loader2 className="w-8 h-8 animate-spin" />
    <span className="text-xs font-semibold tracking-wider text-slate-400">Yuklanmoqda...</span>
  </div>
);

export const AppRoutes: React.FC = () => {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Public Routes (No Auth Required) */}
        <Route path="/" element={<HomePage />} />
        <Route path="/topics" element={<TopicsPage />} />
        <Route path="/topic/:slug" element={<TopicDetailPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />

        {/* Admin Auth & Protected Routes */}
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/account" element={<AdminLoginPage />} />
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute>
              <AdminDashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/topics/new"
          element={
            <ProtectedRoute>
              <AdminTopicEditorPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/topics/edit/:id"
          element={
            <ProtectedRoute>
              <AdminTopicEditorPage />
            </ProtectedRoute>
          }
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
};
