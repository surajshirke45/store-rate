import { useEffect, useState } from 'react';
import Sidebar from '../../components/Sidebar';
import { adminApi } from '../../api';

export default function AdminDashboard() {
  const [stats, setStats]   = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminApi.getDashboard()
      .then(setStats)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content">
        <div className="page-header">
          <h1>Admin Dashboard</h1>
          <span style={{ fontSize: 13, color: '#6b7280' }}>Platform overview</span>
        </div>
        <div className="page-body">
          {loading ? (
            <div className="spinner-wrap"><div className="spinner" /></div>
          ) : (
            <>
              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-icon purple">👥</div>
                  <div>
                    <div className="stat-value">{stats?.totalUsers ?? 0}</div>
                    <div className="stat-label">Registered Users</div>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon amber">🏪</div>
                  <div>
                    <div className="stat-value">{stats?.totalStores ?? 0}</div>
                    <div className="stat-label">Listed Stores</div>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon green">⭐</div>
                  <div>
                    <div className="stat-value">{stats?.totalRatings ?? 0}</div>
                    <div className="stat-label">Total Ratings</div>
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="card-header">
                  <div className="card-title">Quick Actions</div>
                </div>
                <div className="card-body" style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  <a href="/admin/users/add" className="btn btn-primary">➕ Add New User</a>
                  <a href="/admin/stores/add" className="btn btn-outline">🏬 Add New Store</a>
                  <a href="/admin/users" className="btn btn-outline">👥 View All Users</a>
                  <a href="/admin/stores" className="btn btn-outline">🏪 View All Stores</a>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
