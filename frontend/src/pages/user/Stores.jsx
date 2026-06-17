import { useEffect, useState, useCallback } from 'react';
import Sidebar from '../../components/Sidebar';
import { StarInput, StarDisplay } from '../../components/StarRating';
import { storesApi } from '../../api';

function RatingModal({ store, onClose, onSaved }) {
  const [rating, setRating]   = useState(store.user_rating || 0);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');

  const isEdit = !!store.user_rating_id;

  const submit = async () => {
    if (!rating) { setError('Please select a rating'); return; }
    setLoading(true);
    try {
      if (isEdit) {
        await storesApi.updateRating(store.user_rating_id, rating);
      } else {
        await storesApi.submitRating(store.id, rating);
      }
      onSaved();
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save rating');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title">{isEdit ? 'Update Rating' : 'Submit Rating'}</div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          <p style={{ marginBottom: 12, fontSize: 14, color: '#6b7280' }}>
            How would you rate <strong>{store.name}</strong>?
          </p>
          {error && <div className="alert alert-error">{error}</div>}
          <StarInput value={rating} onChange={setRating} />
        </div>
        <div className="modal-footer">
          <button className="btn btn-outline" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={submit} disabled={loading || !rating}>
            {loading ? 'Saving…' : isEdit ? 'Update' : 'Submit'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function UserStores() {
  const [stores, setStores]   = useState([]);
  const [search, setSearch]   = useState('');
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  const fetchStores = useCallback((q = '') => {
    setLoading(true);
    storesApi.getStores(q)
      .then(setStores)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { fetchStores(); }, [fetchStores]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchStores(search);
  };

  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content">
        <div className="page-header">
          <h1>Browse Stores</h1>
          <form onSubmit={handleSearch} style={{ display: 'flex', gap: 8 }}>
            <input
              className="form-control"
              style={{ width: 240 }}
              placeholder="Search by name or address…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button type="submit" className="btn btn-primary btn-sm">Search</button>
            {search && (
              <button type="button" className="btn btn-outline btn-sm"
                onClick={() => { setSearch(''); fetchStores(''); }}>
                Clear
              </button>
            )}
          </form>
        </div>
        <div className="page-body">
          {loading ? (
            <div className="spinner-wrap"><div className="spinner" /></div>
          ) : stores.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🔍</div>
              <h3>No stores found</h3>
              <p>Try a different search term</p>
            </div>
          ) : (
            <div className="stores-grid">
              {stores.map((store) => (
                <div key={store.id} className="store-card">
                  <div className="store-card-header">
                    <div>
                      <div className="store-name">{store.name}</div>
                      <div className="store-address">📍 {store.address || 'No address listed'}</div>
                    </div>
                  </div>

                  <div className="store-rating-info">
                    <div>
                      <div className="rating-label">Overall</div>
                      <StarDisplay value={store.avg_rating} />
                    </div>
                    <div style={{ width: 1, height: 36, background: '#e2e5ef' }} />
                    <div>
                      <div className="rating-label">Your Rating</div>
                      {store.user_rating ? (
                        <StarDisplay value={store.user_rating} />
                      ) : (
                        <span style={{ fontSize: 13, color: '#9ca3af' }}>Not rated yet</span>
                      )}
                    </div>
                  </div>

                  <div className="store-actions">
                    {store.user_rating ? (
                      <button className="btn btn-outline btn-sm" onClick={() => setSelected(store)}>
                        ✏️ Modify Rating
                      </button>
                    ) : (
                      <button className="btn btn-primary btn-sm" onClick={() => setSelected(store)}>
                        ⭐ Rate this store
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {selected && (
        <RatingModal
          store={selected}
          onClose={() => setSelected(null)}
          onSaved={() => fetchStores(search)}
        />
      )}
    </div>
  );
}
