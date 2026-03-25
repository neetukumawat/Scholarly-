import { useState } from 'react';
import { Link } from 'react-router-dom';
import { authAPI } from '../api';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [step, setStep] = useState('email'); // 'email' or 'otp'
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSendOTP = async (e) => {
    e.preventDefault();
    if (!email) { setError('Please enter your email'); return; }
    setLoading(true);
    try {
      await authAPI.forgotPassword(email);
      setStep('otp');
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (!otp || !newPassword || !confirmPassword) {
      setError('All fields are required');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setLoading(true);
    try {
      await authAPI.verifyOTPAndResetPassword({
        email,
        otp,
        newPassword,
        confirmPassword,
      });
      setSuccess('Password reset successfully! You can now sign in.');
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-layout">
      <div className="auth-left">
        <div>
          <div className="auth-logo">
            <div className="auth-logo-icon">📖</div>
            Scholarly
          </div>
          <div className="auth-hero fade-up">
            <h1>Reset your <em>access.</em></h1>
            <p>We'll send an OTP to your email to reset your password.</p>
            <div className="auth-divider" />
            <p className="auth-quote">"Every researcher deserves a path back to their work."</p>
          </div>
        </div>
        <div className="auth-footer">© 2024 Scholarly Inc. — Editorial Systems</div>
      </div>

      <div className="auth-right">
        <div className="auth-right-inner">
          <div className="auth-right-logo fade-up">
            <div className="auth-logo-icon" style={{ width: 32, height: 32, fontSize: '0.9rem' }}>📖</div>
            Scholarly
          </div>

          <h2 className="fade-up fade-up-1">Forgot Password?</h2>

          {success ? (
            <div className="alert alert-success fade-up">
              ✅ {success}
            </div>
          ) : step === 'email' ? (
            <>
              <p className="subtitle fade-up fade-up-1">Enter your email and we'll send you an OTP.</p>
              {error && <div className="alert alert-error fade-up">⚠️ {error}</div>}
              <form onSubmit={handleSendOTP}>
                <div className="form-group fade-up fade-up-2">
                  <label className="form-label">Email Address</label>
                  <div className="input-wrapper">
                    <span className="input-icon">✉️</span>
                    <input
                      className="form-input"
                      type="email"
                      value={email}
                      onChange={(e) => { setEmail(e.target.value); setError(''); }}
                      placeholder="abc@scholarly.edu"
                    />
                  </div>
                </div>
                <div className="fade-up fade-up-3">
                  <button className="btn-primary" type="submit" disabled={loading}>
                    {loading ? <span className="spinner" /> : 'Send OTP →'}
                  </button>
                </div>
              </form>
            </>
          ) : (
            <>
              <p className="subtitle fade-up fade-up-1">Enter the OTP sent to {email} and your new password.</p>
              {error && <div className="alert alert-error fade-up">⚠️ {error}</div>}
              <form onSubmit={handleResetPassword}>
                <div className="form-group fade-up fade-up-2">
                  <label className="form-label">OTP</label>
                  <div className="input-wrapper">
                    <span className="input-icon">🔢</span>
                    <input
                      className="form-input"
                      type="text"
                      value={otp}
                      onChange={(e) => { setOtp(e.target.value); setError(''); }}
                      placeholder="123456"
                      maxLength="6"
                    />
                  </div>
                </div>
                <div className="form-group fade-up fade-up-3">
                  <label className="form-label">New Password</label>
                  <div className="input-wrapper">
                    <span className="input-icon">🔒</span>
                    <input
                      className="form-input"
                      type="password"
                      value={newPassword}
                      onChange={(e) => { setNewPassword(e.target.value); setError(''); }}
                      placeholder="Enter new password"
                    />
                  </div>
                </div>
                <div className="form-group fade-up fade-up-4">
                  <label className="form-label">Confirm New Password</label>
                  <div className="input-wrapper">
                    <span className="input-icon">🔒</span>
                    <input
                      className="form-input"
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => { setConfirmPassword(e.target.value); setError(''); }}
                      placeholder="Confirm new password"
                    />
                  </div>
                </div>
                <div className="fade-up fade-up-5">
                  <button className="btn-primary" type="submit" disabled={loading}>
                    {loading ? <span className="spinner" /> : 'Reset Password →'}
                  </button>
                </div>
              </form>
            </>
          )}

          <div className="switch-link fade-up fade-up-4" style={{ marginTop: 24 }}>
            <Link to="/signin">← Back to Sign In</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
