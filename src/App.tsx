// file: App.tsx
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store';
import MenuSidebar from './components/MenuSidebar';
import DashboardPage from './pages/DashboardPage';
import EmployeeFormPage from './pages/EmployeeFormPage';
import ReportsPage from './pages/ReportsPage';
import SettingsPage from './pages/SettingsPage';
import './App.css';

const App = () => {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <div className="app-shell">
          <MenuSidebar />
          <main className="app-main">
            <Routes>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/hr/employee" element={<EmployeeFormPage />} />
              <Route path="/hr/reports" element={<ReportsPage />} />
              <Route path="/system/settings" element={<SettingsPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </Provider>
  );
};

export default App;
