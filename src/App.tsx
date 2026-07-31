import { FC, useEffect, useState } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { AppRoutes } from './routes/AppRoutes';
import { fetchPublicSettings } from './services/api';
import { MaintenancePage } from './pages/MaintenancePage';
import { useAuthStore } from './store/authStore';

export const App: FC = () => {
  const [siteName, setSiteName] = useState<string>("Psixologik Tarbiya");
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
      <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
        <Navbar siteName={siteName} />
        <main className="grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8">
          <AppRoutes />
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
