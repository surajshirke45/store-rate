import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import { StarDisplay } from '../../components/StarRating';
import { adminApi } from '../../api';

const BADGE = { admin: 'badge-admin', normal: 'badge-normal', store_owner: 'badge-owner' };

export default function UserDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser]     = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminApi.getUser(id)
      .then(setUser)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content">
        <div className="page-header">
          <h1>User Details</h1>
          <button className="btn btn-outline btn-sm" onClick={() => navigate('/admin/users')}>
            ← Back to Users
          </button>
        </div>
        <div className="page-body">
          {loading ? (
            <div className="spinner-wrap"><div className="spinner" /></div>
          ) : !user ? (
            <div className="alert alert-error">User not found</div>
          ) : (
            <div className="card" style={{ maxWidth: 620 }}>
              <div className="card-header">
                <div className="card-title">{user.name}</div>
                <span className={`badge ${BADGE[user.role] || ''}`}>
                  {user.role?.replace('_', ' ')}
                </span>
              </div>
              <div className="card-body">
                <div className="detail-grid">
                  <div className="detail-item">
                    <label>Full Name</label>
                    <div className="value">{user.name}</div>
                  </div>
                  <div className="detail-item">
                    <label>Email</label>
                    <div className="value">{user.email}</div>
                  </div>
                  <div className="detail-item">
                    <label>Role</label>
                    <div className="value" style={{ textTransform: 'capitalize' }}>{user.role?.replace('_', ' ')}</div>
                  </div>
                  <div className="detail-item">
                    <label>Member since</label>
                    <div className="value">
                      {user.created_at
                        ? new Date(user.created_at).toLocaleDateString()
                        : '—'}
                    </div>
                  </div>
                  <div className="detail-item" style={{ gridColumn: '1/-1' }}>
                    <label>Address</label>
                    <div className="value">{user.address || '—'}</div>
                  </div>

                  {user.role === 'store_owner' && (
                    <div className="detail-item">
                      <label>Store Rating</label>
                      <div style={{ marginTop: 4 }}>
                        <StarDisplay value={user.store_rating} size="lg" />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
