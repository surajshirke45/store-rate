import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import { adminApi } from '../../api';
import { validators, validate } from '../../utils/validators';

export default function AddUser() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', address: '', role: 'normal' });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);

  const handle = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: '' }));
    setApiError('');
  };

  const submit = async (e) => {
    e.preventDefault();
    const errs = validate(form, {
      name:     validators.name,
      email:    validators.email,
      password: validators.password,
      address:  validators.address,
    });
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    try {
      await adminApi.createUser(form);
      navigate('/admin/users');
    } catch (err) {
      setApiError(err.response?.data?.message || 'Failed to create user');
      const apiErrs = err.response?.data?.errors;
      if (Array.isArray(apiErrs)) {
        const mapped = {};
        apiErrs.forEach((e) => { mapped[e.path] = e.msg; });
        setErrors(mapped);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content">
        <div className="page-header">
          <h1>Add New User</h1>
          <button className="btn btn-outline btn-sm" onClick={() => navigate('/admin/users')}>
            ← Back
          </button>
        </div>
        <div className="page-body">
          <div className="card" style={{ maxWidth: 560 }}>
            <div className="card-body">
              {apiError && <div className="alert alert-error">{apiError}</div>}

              <form onSubmit={submit}>
                <div className="form-group">
                  <label className="form-label">Full Name <span style={{color:'#9ca3af',fontWeight:400}}>(20–60 chars)</span></label>
                  <input type="text" name="name"
                    className={`form-control${errors.name ? ' error' : ''}`}
                    placeholder="e.g. Rohan Kumar Sharma" value={form.name} onChange={handle} />
                  {errors.name && <div className="form-error">{errors.name}</div>}
                </div>

                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input type="email" name="email"
                    className={`form-control${errors.email ? ' error' : ''}`}
                    placeholder="user@example.com" value={form.email} onChange={handle} />
                  {errors.email && <div className="form-error">{errors.email}</div>}
                </div>

                <div className="form-group">
                  <label className="form-label">Password</label>
                  <input type="password" name="password"
                    className={`form-control${errors.password ? ' error' : ''}`}
                    placeholder="8–16 chars, uppercase + special" value={form.password} onChange={handle} />
                  {errors.password && <div className="form-error">{errors.password}</div>}
                </div>

                <div className="form-group">
                  <label className="form-label">Address</label>
                  <input type="text" name="address"
                    className={`form-control${errors.address ? ' error' : ''}`}
                    placeholder="Full address" value={form.address} onChange={handle} />
                  {errors.address && <div className="form-error">{errors.address}</div>}
                </div>

                <div className="form-group">
                  <label className="form-label">Role</label>
                  <select name="role" className="form-control" value={form.role} onChange={handle}>
                    <option value="normal">Normal User</option>
                    <option value="admin">Admin</option>
                    <option value="store_owner">Store Owner</option>
                  </select>
                </div>

                <div style={{ display: 'flex', gap: 10 }}>
                  <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? 'Creating…' : 'Create user'}
                  </button>
                  <button type="button" className="btn btn-outline" onClick={() => navigate('/admin/users')}>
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
