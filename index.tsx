import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { initI18n } from './i18n/config'; // Import the async initializer

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);

// A simple, self-contained loading spinner component
// مكون بسيط ومستقل لعرض مؤشر التحميل
const LoadingSpinner = () => (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      backgroundColor: 'rgb(255 255 255)' // White
    }}>
        <style>{`
            .spinner {
                border: 4px solid rgba(0, 0, 0, 0.1);
                width: 36px;
                height: 36px;
                border-radius: 50%;
                border-left-color: #6E5DCF; /* Changed to new primary purple */
                animation: spin 1s ease-in-out infinite;
            }
            @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
        `}</style>
        <div className="spinner" />
    </div>
);

// A simple error display component
// مكون بسيط لعرض رسالة الخطأ
const ErrorDisplay = ({ message }: { message: string }) => (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      padding: '2rem',
      textAlign: 'center',
      backgroundColor: 'rgb(255 255 255)'
    }}>
      <h2 style={{ color: 'rgb(220 38 38)', marginBottom: '1rem' }}>Application Error</h2>
      <p><strong>{message}</strong></p>
      <p style={{ marginTop: '0.5rem', color: '#4b5563' }}>Please try refreshing the page.</p>
    </div>
);


// Render a loading indicator initially
// عرض مؤشر التحميل في البداية
root.render(<LoadingSpinner />);

// Initialize i18next and then render the main app
// تهيئة i18next ثم عرض التطبيق الرئيسي
initI18n().then(() => {
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}).catch(error => {
  const errorMessage = error instanceof Error ? error.message : "An unknown error occurred during initialization.";
  console.error("Failed to initialize the application:", error);
  // Render an error message to the user
  // عرض رسالة خطأ للمستخدم
  root.render(<ErrorDisplay message={errorMessage} />);
});