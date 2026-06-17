import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authApi } from '../api';
import { validators, validate } from '../utils/validators';

export default function Register() {
  const { login } = useAuth();
  const navigate  = useNavigate();
  const [form, setForm]     = useState({ name: '', email: '', password: '', address: '' });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [loading, setLoading]   = useState(false);

  const handle = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: '' }));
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

    setApiError('');
    setLoading(true);
    try {
      const { token, user } = await authApi.register(form);
      login(token, user);
      navigate('/stores');
    } catch (err) {
      setApiError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <div className="logo-icon">⭐</div>
          <span className="brand">StoreRate</span>
        </div>
        <h2>Create your account</h2>
        <p className="auth-subtitle">Join to rate the stores you love</p>

        {apiError && <div className="alert alert-error">{apiError}</div>}

        <form onSubmit={submit}>
          <div className="form-group">
            <label className="form-label">Full name <span style={{color:'#9ca3af',fontWeight:400}}>(20–60 chars)</span></label>
            <input type="text" name="name" className={`form-control${errors.name ? ' error' : ''}`}
              placeholder="e.g. Priya Sharma" value={form.name} onChange={handle} />
            {errors.name && <div className="form-error">{errors.name}</div>}
          </div>

          <div className="form-group">
            <label className="form-label">Email</label>
            <input type="email" name="email" className={`form-control${errors.email ? ' error' : ''}`}
              placeholder="you@example.com" value={form.email} onChange={handle} />
            {errors.email && <div className="form-error">{errors.email}</div>}
          </div>

          <div className="form-group">
            <label className="form-label">Address <span style={{color:'#9ca3af',fontWeight:400}}>(optional)</span></label>
            <input type="text" name="address" className={`form-control${errors.address ? ' error' : ''}`}
              placeholder="Your city or full address" value={form.address} onChange={handle} />
            {errors.address && <div className="form-error">{errors.address}</div>}
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input type="password" name="password" className={`form-control${errors.password ? ' error' : ''}`}
              placeholder="8–16 chars, uppercase + special" value={form.password} onChange={handle} />
            {errors.password && <div className="form-error">{errors.password}</div>}
          </div>

          <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
            {loading ? 'Creating account…' : 'Create account'}
          </button>
        </form>

        <p style={{ marginTop: 20, fontSize: 14, textAlign: 'center', color: '#6b7280' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: '#4f46e5', fontWeight: 600 }}>Sign in</Link>
        </p>
      </div>
    </div>
  );
}
