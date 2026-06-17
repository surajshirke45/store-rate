import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navConfig = {
  admin: [
    { label: 'Dashboard',  to: '/admin/dashboard', icon: '📊' },
    { label: 'Users',      to: '/admin/users',      icon: '👥' },
    { label: 'Stores',     to: '/admin/stores',     icon: '🏪' },
    { label: 'Add User',   to: '/admin/users/add',  icon: '➕' },
    { label: 'Add Store',  to: '/admin/stores/add', icon: '🏬' },
  ],
  normal: [
    { label: 'Browse Stores',     to: '/stores',           icon: '🏪' },
    { label: 'Change Password',   to: '/change-password',  icon: '🔒' },
  ],
  store_owner: [
    { label: 'My Store Dashboard', to: '/owner/dashboard', icon: '📈' },
    { label: 'Change Password',    to: '/change-password', icon: '🔒' },
  ],
};

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  const links = navConfig[user.role] || [];

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="logo-icon">⭐</div>
        <span>StoreRate</span>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section-label">
          {user.role === 'admin' ? 'Administration' :
           user.role === 'store_owner' ? 'Store Management' : 'Explore'}
        </div>
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            end={link.to.endsWith('dashboard') || link.to === '/stores'}
          >
            <span className="nav-icon">{link.icon}</span>
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div style={{ padding: '8px 10px 12px', fontSize: 13, color: 'rgba(199,210,254,.6)' }}>
          <div style={{ fontWeight: 600, color: '#c7d2fe' }}>{user.name}</div>
          <div style={{ fontSize: 11, textTransform: 'capitalize', marginTop: 1 }}>{user.role.replace('_', ' ')}</div>
        </div>
        <button className="btn btn-danger btn-sm btn-full" onClick={handleLogout}>
          🚪 Log Out
        </button>
      </div>
    </aside>
  );
}
