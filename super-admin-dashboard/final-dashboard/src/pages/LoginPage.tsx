import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../context/ToastContext';

export default function LoginPage() {
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const toast = useToast();

  const handleLogin = async () => {
    if (!password) return;
    setLoading(true);
    // Simple local auth — replace with JWT if needed
    setTimeout(() => {
      if (password === (import.meta.env.VITE_ADMIN_PASSWORD || 'admin123')) {
        localStorage.setItem('admin_auth', 'true');
        navigate('/');
      } else {
        toast('Incorrect password', 'error');
      }
      setLoading(false);
    }, 600);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-base)' }}>
      <div style={{ width: 360, background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: 40 }}>
        <div style={{ marginBottom: 32, textAlign: 'center' }}>
          <div style={{ fontSize: 32, marginBottom: 8 }}>⚡</div>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 22, fontWeight: 700, color: 'var(--text-primary)' }}>Super Admin</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: 13, marginTop: 4 }}>Site Builder Dashboard</p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <label style={{ fontSize: 12, color: 'var(--text-secondary)', fontWeight: 500 }}>Admin Password</label>
          <input
            type="password"
            placeholder="Enter password..."
            value={password}
            onChange={e => setPassword(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleLogin()}
            autoFocus
          />
          <button
            onClick={handleLogin}
            disabled={loading}
            style={{ marginTop: 8, padding: '10px 0', background: 'var(--accent)', color: '#000', fontWeight: 700, fontFamily: 'var(--font-heading)', fontSize: 14, borderRadius: 'var(--radius-sm)', opacity: loading ? 0.7 : 1, cursor: loading ? 'not-allowed' : 'pointer' }}
          >
            {loading ? 'Verifying...' : 'Enter Dashboard →'}
          </button>
        </div>
        <p style={{ marginTop: 20, textAlign: 'center', fontSize: 11, color: 'var(--text-muted)' }}>Default: admin123</p>
      </div>
    </div>
  );
}
