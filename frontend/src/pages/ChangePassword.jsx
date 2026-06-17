import { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { authApi } from '../api';
import { validators } from '../utils/validators';

export default function ChangePassword() {
  const [form, setForm]     = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handle = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: '' }));
    setMessage('');
  };

  const submit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.currentPassword) errs.currentPassword = 'Required';
    const pwErr = validators.password(form.newPassword);
    if (pwErr) errs.newPassword = pwErr;
    if (form.newPassword !== form.confirmPassword) errs.confirmPassword = 'Passwords do not match';
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    try {
      await authApi.changePassword({
        currentPassword: form.currentPassword,
        newPassword: form.newPassword,
      });
      setMessage('Password changed successfully!');
      setForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      setErrors({ api: err.response?.data?.message || 'Failed to update password' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content">
        <div className="page-header">
          <h1>Change Password</h1>
        </div>
        <div className="page-body">
          <div className="card" style={{ maxWidth: 480 }}>
            <div className="card-body">
              {message && <div className="alert alert-success">{message}</div>}
              {errors.api && <div className="alert alert-error">{errors.api}</div>}

              <form onSubmit={submit}>
                <div className="form-group">
                  <label className="form-label">Current password</label>
                  <input type="password" name="currentPassword"
                    className={`form-control${errors.currentPassword ? ' error' : ''}`}
                    value={form.currentPassword} onChange={handle} />
                  {errors.currentPassword && <div className="form-error">{errors.currentPassword}</div>}
                </div>
                <div className="form-group">
                  <label className="form-label">New password</label>
                  <input type="password" name="newPassword"
                    className={`form-control${errors.newPassword ? ' error' : ''}`}
                    placeholder="8–16 chars, uppercase + special"
                    value={form.newPassword} onChange={handle} />
                  {errors.newPassword && <div className="form-error">{errors.newPassword}</div>}
                </div>
                <div className="form-group">
                  <label className="form-label">Confirm new password</label>
                  <input type="password" name="confirmPassword"
                    className={`form-control${errors.confirmPassword ? ' error' : ''}`}
                    value={form.confirmPassword} onChange={handle} />
                  {errors.confirmPassword && <div className="form-error">{errors.confirmPassword}</div>}
                </div>
                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {loading ? 'Updating…' : 'Update password'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
