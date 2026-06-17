import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import SortableTable from '../../components/SortableTable';
import { StarDisplay } from '../../components/StarRating';
import { adminApi } from '../../api';
import { validators, validate } from '../../utils/validators';

// ── Stores List ────────────────────────────────────────────────────
export function AdminStores() {
  const [stores, setStores]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ name: '', email: '', address: '' });

  const fetchStores = useCallback(() => {
    setLoading(true);
    adminApi.getStores(filters)
      .then(setStores)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [filters]);

  useEffect(() => { fetchStores(); }, [fetchStores]);

  const handle = (e) => setFilters((f) => ({ ...f, [e.target.name]: e.target.value }));

  const columns = [
    { key: 'name',    label: 'Store Name' },
    { key: 'email',   label: 'Email' },
    { key: 'address', label: 'Address', render: (v) => v || '—' },
    {
      key: 'avg_rating',
      label: 'Rating',
      render: (v) => <StarDisplay value={v} />,
    },
    { key: 'total_ratings', label: 'Reviews', render: (v) => <span>{v ?? 0}</span> },
  ];

  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content">
        <div className="page-header">
          <h1>Stores</h1>
          <a href="/admin/stores/add" className="btn btn-primary btn-sm">🏬 Add Store</a>
        </div>
        <div className="page-body">
          <div className="filter-bar">
            <input className="form-control" name="name"    placeholder="Search name…"    value={filters.name}    onChange={handle} />
            <input className="form-control" name="email"   placeholder="Search email…"   value={filters.email}   onChange={handle} />
            <input className="form-control" name="address" placeholder="Search address…" value={filters.address} onChange={handle} />
          </div>
          <div className="card">
            {loading ? (
              <div className="spinner-wrap"><div className="spinner" /></div>
            ) : (
              <SortableTable columns={columns} data={stores} emptyMessage="No stores found" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Add Store ─────────────────────────────────────────────────────
export function AddStore() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', address: '', owner_id: '' });
  const [owners, setOwners] = useState([]);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    adminApi.getUsers({ role: 'store_owner' })
      .then(setOwners)
      .catch(console.error);
  }, []);

  const handle = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: '' }));
    setApiError('');
  };

  const submit = async (e) => {
    e.preventDefault();
    const errs = validate(form, {
      name:    validators.name,
      email:   validators.email,
      address: validators.address,
    });
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    try {
      await adminApi.createStore(form);
      navigate('/admin/stores');
    } catch (err) {
      setApiError(err.response?.data?.message || 'Failed to create store');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content">
        <div className="page-header">
          <h1>Add New Store</h1>
          <button className="btn btn-outline btn-sm" onClick={() => navigate('/admin/stores')}>
            ← Back
          </button>
        </div>
        <div className="page-body">
          <div className="card" style={{ maxWidth: 560 }}>
            <div className="card-body">
              {apiError && <div className="alert alert-error">{apiError}</div>}
              <form onSubmit={submit}>
                <div className="form-group">
                  <label className="form-label">Store Name <span style={{color:'#9ca3af',fontWeight:400}}>(20–60 chars)</span></label>
                  <input type="text" name="name"
                    className={`form-control${errors.name ? ' error' : ''}`}
                    placeholder="e.g. The Grand Bakery and Coffee House"
                    value={form.name} onChange={handle} />
                  {errors.name && <div className="form-error">{errors.name}</div>}
                </div>

                <div className="form-group">
                  <label className="form-label">Store Email</label>
                  <input type="email" name="email"
                    className={`form-control${errors.email ? ' error' : ''}`}
                    placeholder="store@example.com" value={form.email} onChange={handle} />
                  {errors.email && <div className="form-error">{errors.email}</div>}
                </div>

                <div className="form-group">
                  <label className="form-label">Address</label>
                  <input type="text" name="address"
                    className={`form-control${errors.address ? ' error' : ''}`}
                    placeholder="Store location" value={form.address} onChange={handle} />
                  {errors.address && <div className="form-error">{errors.address}</div>}
                </div>

                <div className="form-group">
                  <label className="form-label">Store Owner <span style={{color:'#9ca3af',fontWeight:400}}>(optional)</span></label>
                  <select name="owner_id" className="form-control" value={form.owner_id} onChange={handle}>
                    <option value="">— No owner assigned —</option>
                    {owners.map((o) => (
                      <option key={o.id} value={o.id}>{o.name} ({o.email})</option>
                    ))}
                  </select>
                </div>

                <div style={{ display: 'flex', gap: 10 }}>
                  <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? 'Creating…' : 'Create store'}
                  </button>
                  <button type="button" className="btn btn-outline" onClick={() => navigate('/admin/stores')}>
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
