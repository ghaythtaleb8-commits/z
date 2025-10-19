import React, { useContext } from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import { AppProvider, AuthContext, ToastStateContext } from './contexts/AppContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Patients from './pages/Patients';
import Tasks from './pages/Tasks';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import PatientOverview from './pages/PatientOverview'; // Import the new page
import Plotting from './pages/Plotting'; // Import the new Plotting page
import PatientTable from './pages/PatientTable'; // Import the new PatientTable page
import { Toast } from './components/ui';

// A wrapper for protected routes that checks for authentication.
// غلاف للمسارات المحمية يتحقق من المصادقة.
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const authContext = useContext(AuthContext);

  if (!authContext?.user) {
    // If not logged in, redirect to the login page
    // إذا لم يتم تسجيل الدخول، أعد التوجيه إلى صفحة تسجيل الدخول
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

// Component to handle animated routes
// مكون للتعامل مع المسارات المتحركة
const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/login" element={<Login />} />
        <Route 
          path="/*"
          element={
            <ProtectedRoute>
              <Layout>
                <Routes>
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/patients" element={<Patients />} />
                  <Route path="/tasks" element={<Tasks />} />
                  <Route path="/analytics" element={<Analytics />} />
                  <Route path="/settings" element={<Settings />} />
                  <Route path="/plotting" element={<Plotting />} />
                  <Route path="/patient-table" element={<PatientTable />} />
                  <Route path="/patient/:patientId" element={<PatientOverview />} />
                  {/* Redirect root and any other authenticated route to the dashboard */}
                  <Route path="/*" element={<Navigate to="/dashboard" replace />} />
                </Routes>
              </Layout>
            </ProtectedRoute>
          } 
        />
      </Routes>
    </AnimatePresence>
  );
};

// A separate component is needed to consume the context provided by AppProvider
// مطلوب مكون منفصل لاستهلاك السياق الذي يوفره AppProvider
const ToastContainer = () => {
  const toastState = useContext(ToastStateContext);

  if (!toastState || !toastState.toast) {
    return null;
  }
  
  return (
    <Toast
      key={toastState.toast.key}
      message={toastState.toast.message}
      type={toastState.toast.type}
      show={!!toastState.toast}
      onDismiss={toastState.dismiss}
    />
  );
};


function App() {
  return (
    <AppProvider>
      <HashRouter>
        <div className="min-h-screen text-[#243B67] dark:text-[#EAEBED] transition-colors duration-300 ease-in-out">
          <AnimatedRoutes />
          <ToastContainer />
        </div>
      </HashRouter>
    </AppProvider>
  );
}

export default App;