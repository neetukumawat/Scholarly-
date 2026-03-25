import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/signin');
  };

  const initials = user?.fullName
    ?.split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2) || '?';

  const joinDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    : '—';

  const lastLogin = user?.lastLogin
    ? new Date(user.lastLogin).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
    : '—';

  return (
    <div className="dashboard">
      {/* Top Bar */}
      <div className="topbar">
        <div className="topbar-logo">
          <div className="auth-logo-icon" style={{ width: 32, height: 32, fontSize: '0.9rem' }}>📖</div>
          Scholarly
        </div>
        <div className="topbar-right">
          <div className="user-chip">
            <div className="user-avatar">{initials}</div>
            <span className="user-name">{user?.fullName}</span>
          </div>
          <button className="btn-logout" onClick={handleLogout}>Sign Out</button>
        </div>
      </div>

      {/* Body */}
      <div className="dashboard-body">
        <div className="dashboard-greeting fade-up">
          <h1>Welcome back, <em>{user?.fullName?.split(' ')[0]}</em>.</h1>
          <p>Your research workspace is ready. Pick up where you left off.</p>
        </div>

        <div className="stats-grid fade-up fade-up-1">
          <div className="stat-card">
            <div className="stat-card-label">Account Status</div>
            <div className="stat-card-value" style={{ fontSize: '1.4rem', color: '#16a34a' }}>✓ Active</div>
            <div className="stat-card-sub">Member since {joinDate}</div>
          </div>
          <div className="stat-card">
            <div className="stat-card-label">Role</div>
            <div className="stat-card-value" style={{ fontSize: '1.4rem', textTransform: 'capitalize' }}>{user?.role}</div>
            <div className="stat-card-sub">{user?.institution || 'No institution set'}</div>
          </div>
          <div className="stat-card">
            <div className="stat-card-label">Last Login</div>
            <div className="stat-card-value" style={{ fontSize: '1.1rem' }}>{lastLogin}</div>
            <div className="stat-card-sub">Auth: {user?.authProvider}</div>
          </div>
        </div>

        <div className="profile-card fade-up fade-up-2">
          <h2>Your Profile</h2>
          <div className="profile-field">
            <span className="profile-field-label">Full Name</span>
            <span className="profile-field-value">{user?.fullName}</span>
          </div>
          <div className="profile-field">
            <span className="profile-field-label">Email</span>
            <span className="profile-field-value">{user?.email}</span>
          </div>
          <div className="profile-field">
            <span className="profile-field-label">Institution</span>
            <span className="profile-field-value">{user?.institution || '—'}</span>
          </div>
          <div className="profile-field">
            <span className="profile-field-label">Email Verified</span>
            <span className="profile-field-value" style={{ color: user?.isEmailVerified ? '#16a34a' : '#dc2626' }}>
              {user?.isEmailVerified ? '✓ Verified' : '✗ Not verified'}
            </span>
          </div>
          <div className="profile-field">
            <span className="profile-field-label">Account ID</span>
            <span className="profile-field-value" style={{ fontSize: '0.8rem', fontFamily: 'monospace', color: '#9ca3af' }}>{user?._id}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
