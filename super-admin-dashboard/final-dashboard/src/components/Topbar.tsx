import { api } from '../utils/api';
import { useToast } from '../context/ToastContext';

const LABELS: Record<string, string> = {
  overview: 'Overview',
  pages: 'Page Manager',
  builder: 'Visual Page Builder',
  media: 'Media Library',
  forms: 'Form Builder',
  submissions: 'Form Submissions',
  seo: 'SEO Manager',
  settings: 'Site Settings',
};

interface Props {
  active: string;
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (v: boolean) => void;
}

export default function Topbar({ active }: Props) {
  const toast = useToast();

  const handleExport = () => {
    api.exportSite();
    toast('Exporting site data...', 'info');
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_auth');
    window.location.href = '/login';
  };

  return (
    <header style={{
      height: 'var(--topbar-h)',
      background: 'var(--bg-panel)',
      borderBottom: '1px solid var(--border)',
      display: 'flex',
      alignItems: 'center',
      padding: '0 24px',
      gap: 16,
      flexShrink: 0,
    }}>
      <div style={{ flex: 1 }}>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>
          {LABELS[active] || 'Dashboard'}
        </h2>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <TopBtn onClick={handleExport} label="↓ Export" />
        <TopBtn onClick={() => window.open(import.meta.env.VITE_SITE_URL || 'http://localhost:5174', '_blank')} label="↗ Preview Site" accent />
        <div style={{ width: 1, height: 24, background: 'var(--border)', margin: '0 4px' }} />
        <TopBtn onClick={handleLogout} label="Logout" />
      </div>
    </header>
  );
}

function TopBtn({ onClick, label, accent }: { onClick: () => void; label: string; accent?: boolean }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: '6px 14px',
        borderRadius: 'var(--radius-sm)',
        fontSize: 12,
        fontWeight: 600,
        fontFamily: 'var(--font-heading)',
        background: accent ? 'var(--accent)' : 'var(--bg-hover)',
        color: accent ? '#000' : 'var(--text-secondary)',
        border: accent ? 'none' : '1px solid var(--border)',
        transition: 'all 0.15s',
        letterSpacing: '0.02em',
      }}
      onMouseEnter={e => { if (!accent) (e.currentTarget as HTMLElement).style.color = 'var(--text-primary)'; }}
      onMouseLeave={e => { if (!accent) (e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)'; }}
    >
      {label}
    </button>
  );
}
