import { BrowserRouter as Router, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import LoginPage from './pages/LoginPage';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import RouteSearchPage from './pages/RouteSearchPage';
import PaymentPage from './pages/PaymentPage';
import ProfilePage from './pages/ProfilePage';
import BookingsPage from './pages/BookingsPage';
import AboutUs from './pages/AboutUs';
import Contact from './pages/Contact';
import AdminDashboard from './pages/AdminDashboard';
import DashboardLayout from './components/DashboardLayout';
import PrivateRoute from './components/PrivateRoute';
import LogoutConfirmModal from './components/LogoutConfirmModal';
import { SidebarProvider, useSidebar } from './context/SidebarContext';
import { PopupProvider } from './context/PopupContext';
import logo from './assets/logo.png';
import './App.css';

function AppContent() {
  const location = useLocation();
  const navigate = useNavigate();
  const { toggleSidebar } = useSidebar();
  const dashboardRoutes = ['/search', '/profile', '/bookings', '/admin/dashboard'];
  const showMenuButton = dashboardRoutes.includes(location.pathname);
  const showLogout = showMenuButton || location.pathname === '/payment';
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  useEffect(() => {
    if (!showLogout) return undefined;
    window.history.pushState(null, document.title, window.location.href);
    const handlePopState = () => {
      window.history.pushState(null, document.title, window.location.href);
      setShowConfirmModal(true);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [showLogout]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/login');
  };

  return (
    <>
      <header className="top-header-bar">
        {showMenuButton && (
          <button onClick={toggleSidebar} className="header-menu-btn" aria-label="Open navigation menu">☰</button>
        )}
        <div className="brand-lockup">
          <img src={logo} alt="OptiRoute" />
          <h1>OptiRoute</h1>
        </div>
        {showLogout && <button className="header-logout-btn" onClick={() => setShowConfirmModal(true)}>Log out</button>}
      </header>

      <div className="app-container">
        <main className="app-main">
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route element={<PrivateRoute />}>
              <Route element={<DashboardLayout />}>
                <Route path="/search" element={<RouteSearchPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/bookings" element={<BookingsPage />} />
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
              </Route>
              <Route path="/payment" element={<PaymentPage />} />
            </Route>
            <Route path="/about-us" element={<AboutUs />} />
            <Route path="/contact-us" element={<Contact />} />
            <Route path="/" element={<Navigate to="/login" replace />} />
          </Routes>
        </main>
      </div>

      <LogoutConfirmModal isOpen={showConfirmModal} onConfirm={() => { setShowConfirmModal(false); handleLogout(); }} onCancel={() => setShowConfirmModal(false)} />
    </>
  );
}

function App() {
  return <Router><PopupProvider><SidebarProvider><AppContent /></SidebarProvider></PopupProvider></Router>;
}

export default App;
