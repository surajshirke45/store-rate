import { useEffect, useState } from 'react';
import Sidebar from '../../components/Sidebar';
import SortableTable from '../../components/SortableTable';
import RatingBreakdownChart from '../../components/RatingBreakdownChart';
import { StarDisplay } from '../../components/StarRating';
import { ownerApi } from '../../api';

const columns = [
  { key: 'name',       label: 'Customer Name' },
  { key: 'email',      label: 'Email' },
  {
    key: 'rating',
    label: 'Rating',
    render: (v) => <StarDisplay value={v} />,
  },
  {
    key: 'created_at',
    label: 'Submitted',
    render: (v) => new Date(v).toLocaleDateString(),
  },
];

export default function OwnerDashboard() {
  const [data, setData]     = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]   = useState('');

  useEffect(() => {
    ownerApi.getDashboard()
      .then(setData)
      .catch((err) => setError(err.response?.data?.message || 'Failed to load dashboard'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content">
        <div className="page-header">
          <h1>My Store Dashboard</h1>
        </div>
        <div className="page-body">
          {loading ? (
            <div className="spinner-wrap"><div className="spinner" /></div>
          ) : error ? (
            <div className="alert alert-error">{error}</div>
          ) : (
            <>
              {/* Store info + avg rating */}
              <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)', marginBottom: 24 }}>
                <div className="stat-card">
                  <div className="stat-icon purple">🏪</div>
                  <div>
                    <div className="stat-value" style={{ fontSize: 18 }}>{data.store.name}</div>
                    <div className="stat-label">📍 {data.store.address || 'Address not set'}</div>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon amber">⭐</div>
                  <div>
                    <div className="stat-value">{data.avg_rating?.toFixed(1) || '—'}</div>
                    <div className="stat-label">{data.total_ratings} rating{data.total_ratings !== 1 ? 's' : ''} received</div>
                    <div style={{ marginTop: 4 }}>
                      <StarDisplay value={data.avg_rating} />
                    </div>
                  </div>
                </div>
              </div>

              <div className="card" style={{ marginBottom: 24 }}>
                <div className="card-header">
                  <div className="card-title">Rating Breakdown</div>
                </div>
                <div className="card-body">
                  <RatingBreakdownChart
                    breakdown={data.breakdown}
                    totalRatings={data.total_ratings}
                  />
                </div>
              </div>

              {/* Ratings table */}
              <div className="card">
                <div className="card-header">
                  <div className="card-title">Customer Ratings</div>
                </div>
                <SortableTable
                  columns={columns}
                  data={data.ratings}
                  emptyMessage="No ratings submitted yet"
                />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
