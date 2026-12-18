import { NavLink, useLocation } from 'react-router-dom';
import { Compass, UserRound, CalendarDays, LayoutDashboard, X, Route } from 'lucide-react';

const Sidebar = ({ isOpen, onClose }) => {
  const location = useLocation();
  const role = localStorage.getItem('role');
  const isAdmin = role === 'ADMIN' || role === 'ROLE_ADMIN' || location.pathname.startsWith('/admin');
  const navItems = [
    { name: 'Plan a journey', path: '/search', icon: Compass },
    { name: 'My profile', path: '/profile', icon: UserRound },
    { name: 'My bookings', path: '/bookings', icon: CalendarDays },
  ];
  const adminNavItems = [
    { name: 'Overview', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'My profile', path: '/profile', icon: UserRound },
  ];
  const itemsToShow = isAdmin ? adminNavItems : navItems;

  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`} aria-label="Main navigation">
      <button className="sidebar-close-btn" onClick={onClose} aria-label="Close navigation"><X size={19} /></button>
      <div className="sidebar-brand"><span className="sidebar-brand-mark"><Route size={18} /></span><div><strong>OptiRoute</strong><small>TRAVEL WORKSPACE</small></div></div>
      <div className="sidebar-header"><h3>Workspace</h3></div>
      <nav className="sidebar-nav">
        {itemsToShow.map(({ name, path, icon: Icon }) => (
          <NavLink key={path} to={path} onClick={onClose} className={({ isActive }) => isActive ? 'sidebar-link active' : 'sidebar-link'}>
            <span className="icon"><Icon size={18} strokeWidth={2} /></span><span>{name}</span>
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-bottom-note"><span className="status-dot" /> Your journeys, thoughtfully planned.</div>
    </aside>
  );
};

export default Sidebar;
