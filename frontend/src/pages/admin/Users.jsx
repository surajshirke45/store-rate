import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import SortableTable from '../../components/SortableTable';
import { adminApi } from '../../api';

const roleOptions = [
  { value: '',            label: 'All roles' },
  { value: 'admin',       label: 'Admin' },
  { value: 'normal',      label: 'Normal User' },
  { value: 'store_owner', label: 'Store Owner' },
];

const BADGE = { admin: 'badge-admin', normal: 'badge-normal', store_owner: 'badge-owner' };

const columns = [
  { key: 'name',  label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'address', label: 'Address', render: (v) => v || '—' },
  {
    key: 'role',
    label: 'Role',
    render: (v) => (
      <span className={`badge ${BADGE[v] || ''}`}>{v?.replace('_', ' ')}</span>
    ),
  },
];

export default function AdminUsers() {
  const navigate  = useNavigate();
  const [users, setUsers]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ name: '', email: '', address: '', role: '' });

  const fetchUsers = useCallback(() => {
    setLoading(true);
    adminApi.getUsers(filters)
      .then(setUsers)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [filters]);

  useEffect(() => { fetchUsers(); }, [fetchUsers]);

  const handle = (e) => setFilters((f) => ({ ...f, [e.target.name]: e.target.value }));

  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content">
        <div className="page-header">
          <h1>Users</h1>
          <a href="/admin/users/add" className="btn btn-primary btn-sm">➕ Add User</a>
        </div>
        <div className="page-body">
          <div className="filter-bar">
            <input className="form-control" name="name"    placeholder="Search name…"    value={filters.name}    onChange={handle} />
            <input className="form-control" name="email"   placeholder="Search email…"   value={filters.email}   onChange={handle} />
            <input className="form-control" name="address" placeholder="Search address…" value={filters.address} onChange={handle} />
            <select className="form-control" name="role" value={filters.role} onChange={handle}>
              {roleOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>

          <div className="card">
            {loading ? (
              <div className="spinner-wrap"><div className="spinner" /></div>
            ) : (
              <SortableTable
                columns={columns}
                data={users}
                onRowClick={(row) => navigate(`/admin/users/${row.id}`)}
                emptyMessage="No users match your filters"
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
