import { FC, useEffect, useState } from 'react';
import { BrowserRouter, useLocation } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { AppRoutes } from './routes/AppRoutes';
import { fetchPublicSettings } from './services/api';
import { MaintenancePage } from './pages/MaintenancePage';
import { useAuthStore } from './store/authStore';

const MainLayout: FC<{ siteName: string }> = ({ siteName }) => {
  const location = useLocation();
  const isAuthPage = location.pathname === '/account' || location.pathname === '/admin/login';

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      {!isAuthPage && <Navbar siteName={siteName} />}
      <main className={`grow w-full ${isAuthPage ? '' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8'}`}>
        <AppRoutes />
      </main>
      {!isAuthPage && <Footer />}
    </div>
  );
};

export const App: FC = () => {
  const [siteName, setSiteName] = useState<string>("TarbiyaHub");
  const [maintenanceMode, setMaintenanceMode] = useState<boolean>(false);
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    fetchPublicSettings()
      .then((settings) => {
        if (settings.site_name) {
          setSiteName(settings.site_name);
          document.title = settings.site_name;
        }
        if (settings.maintenance_mode !== undefined) {
          setMaintenanceMode(Boolean(settings.maintenance_mode));
        }
      })
      .catch((err) => console.error("Public settings fetch error:", err));
  }, []);

  const isMaintenanceActive = maintenanceMode && !isAuthenticated && !window.location.pathname.startsWith('/admin');

  if (isMaintenanceActive) {
    return (
      <BrowserRouter>
        <MaintenancePage />
      </BrowserRouter>
    );
  }

  return (
    <BrowserRouter>
      <MainLayout siteName={siteName} />
    </BrowserRouter>
  );
};

export default App;
