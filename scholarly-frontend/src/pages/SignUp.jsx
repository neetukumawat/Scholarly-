import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authAPI } from '../api';
import { useAuth } from '../context/AuthContext';

export default function SignUp() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({
    fullName: '', email: '', password: '', confirmPassword: '', institution: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setFieldErrors({ ...fieldErrors, [e.target.name]: '' });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!agreed) { setError('Please agree to the Terms of Service and Privacy Policy'); return; }
    setLoading(true);
    try {
      const data = await authAPI.signup(form);
      login({ accessToken: data.accessToken, refreshToken: data.refreshToken }, data.user);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-layout">
      {/* Left Panel */}
      <div className="auth-left">
        <div>
          <div className="auth-logo">
            <div className="auth-logo-icon">📖</div>
            Scholarly
          </div>
          <div className="auth-hero fade-up">
            <p style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#9ca3af', marginBottom: 20 }}>
              The Digital Curator
            </p>
            <h1>Elevate your research into a <em>synthesis of thought.</em></h1>
            <p>Experience a pristine environment designed for deep inquiry. Scholarly leverages AI to help you connect dots that others might miss, all within an editorial-grade interface.</p>
          </div>
          <div className="feature-cards fade-up fade-up-2">
            <div className="feature-card">
              <div className="feature-card-icon">✦</div>
              <h3>AI Synthesis</h3>
              <p>Transform chaotic notes into structured insights automatically.</p>
            </div>
            <div className="feature-card">
              <div className="feature-card-icon">📋</div>
              <h3>Editorial View</h3>
              <p>Read and write in a space that respects your focus and flow.</p>
            </div>
          </div>
        </div>
        <div className="auth-footer">© 2024 Scholarly Inc. — Editorial Systems</div>
      </div>

      {/* Right Panel */}
      <div className="auth-right">
        <div className="auth-right-inner">
          <div className="auth-right-logo fade-up">
            <div className="auth-logo-icon" style={{ width: 32, height: 32, fontSize: '0.9rem' }}>📖</div>
            Scholarly
          </div>

          <h2 className="fade-up fade-up-1">Begin your journey</h2>
          <p className="subtitle fade-up fade-up-1">Create your professional research workspace today.</p>

          {error && (
            <div className="alert alert-error fade-up">⚠️ {error}</div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group fade-up fade-up-2">
              <label className="form-label">Full Name</label>
              <div className="input-wrapper">
                <span className="input-icon">👤</span>
                <input
                  className={`form-input ${fieldErrors.fullName ? 'error' : ''}`}
                  type="text"
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  autoComplete="name"
                />
              </div>
              {fieldErrors.fullName && <p className="field-error">{fieldErrors.fullName}</p>}
            </div>

            <div className="form-group fade-up fade-up-2">
              <label className="form-label">Email Address</label>
              <div className="input-wrapper">
                <span className="input-icon">✉️</span>
                <input
                  className={`form-input ${fieldErrors.email ? 'error' : ''}`}
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter your email address"
                  autoComplete="email"
                />
              </div>
              {fieldErrors.email && <p className="field-error">{fieldErrors.email}</p>}
            </div>

            <div className="form-row fade-up fade-up-2">
              <div className="form-group">
                <label className="form-label">Password</label>
                <div className="input-wrapper">
                  <span className="input-icon">🔒</span>
                  <input
                    className={`form-input ${fieldErrors.password ? 'error' : ''}`}
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                  />
                  <button type="button" className="input-toggle" onClick={() => setShowPassword(!showPassword)} tabIndex={-1}>
                    {showPassword ? '🙈' : '👁️'}
                  </button>
                </div>
                {fieldErrors.password && <p className="field-error">{fieldErrors.password}</p>}
              </div>

              <div className="form-group">
                <label className="form-label">Confirm</label>
                <div className="input-wrapper">
                  <span className="input-icon">🔒</span>
                  <input
                    className={`form-input ${fieldErrors.confirmPassword ? 'error' : ''}`}
                    type={showConfirm ? 'text' : 'password'}
                    name="confirmPassword"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    placeholder="••••••••"
                  />
                  <button type="button" className="input-toggle" onClick={() => setShowConfirm(!showConfirm)} tabIndex={-1}>
                    {showConfirm ? '🙈' : '👁️'}
                  </button>
                </div>
                {fieldErrors.confirmPassword && <p className="field-error">{fieldErrors.confirmPassword}</p>}
              </div>
            </div>

            <div className="checkbox-row fade-up fade-up-3">
              <input type="checkbox" id="agree" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
              <label htmlFor="agree">
                I agree to the <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.
              </label>
            </div>

            <div className="fade-up fade-up-3">
              <button className="btn-primary" type="submit" disabled={loading}>
                {loading ? <span className="spinner" /> : 'Create Account'}
              </button>
            </div>

            

            <div className="switch-link fade-up fade-up-4">
              Already have an account? <Link to="/signin">Sign In</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
