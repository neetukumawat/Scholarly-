import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authAPI } from '../api';
import { useAuth } from '../context/AuthContext';

export default function SignIn() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      setError('Please fill in all fields');
      return;
    }
    setLoading(true);
    try {
      const data = await authAPI.signin(form);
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
            <h1>The quiet space for<br /><em>deep synthesis.</em></h1>
            <p>A curated environment where your research meets intelligent organization. Return to your library and continue your journey.</p>
            <div className="auth-divider" />
            <p className="auth-quote">"Information is not knowledge. Knowledge is synthesized. Scholarly is the bridge."</p>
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

          <h2 className="fade-up fade-up-1">Sign In</h2>
          <p className="subtitle fade-up fade-up-1">Enter your credentials to access your project alpha.</p>

          {error && (
            <div className="alert alert-error fade-up">
              ⚠️ {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group fade-up fade-up-2">
              <label className="form-label">Email Address</label>
              <div className="input-wrapper">
                <span className="input-icon">✉️</span>
                <input
                  className="form-input"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="abc@scholarly.edu"
                  autoComplete="email"
                />
              </div>
            </div>

            <div className="form-group fade-up fade-up-2">
              <div className="form-label-row">
                <label className="form-label">Password</label>
                <Link to="/forgot-password" className="forgot-link">Forgot Password?</Link>
              </div>
              <div className="input-wrapper">
                <span className="input-icon">🔒</span>
                <input
                  className="form-input"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="input-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  tabIndex={-1}
                >
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            <div className="fade-up fade-up-3">
              <button className="btn-primary" type="submit" disabled={loading}>
                {loading ? <span className="spinner" /> : <>Sign In →</>}
              </button>
            </div>

           

            <div className="switch-link fade-up fade-up-4 ">
              Don't have an account? <Link to="/signup">Sign Up</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
