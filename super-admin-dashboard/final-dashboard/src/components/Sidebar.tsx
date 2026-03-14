import { useEffect, useState } from 'react';
import { api } from '../utils/api';

const NAV = [
  { id: 'overview', icon: '◈', label: 'Overview' },
  { id: 'pages', icon: '⊞', label: 'Pages' },
  { id: 'builder', icon: '✦', label: 'Page Builder' },
  { id: 'media', icon: '⊡', label: 'Media' },
  { id: 'forms', icon: '◻', label: 'Form Builder' },
  { id: 'submissions', icon: '⊠', label: 'Submissions', badge: true },
  { id: 'seo', icon: '◎', label: 'SEO' },
  { id: 'settings', icon: '⊕', label: 'Settings' },
];

interface Props {
  active: string;
  setActive: (p: string) => void;
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
}

export default function Sidebar({ active, setActive, collapsed, setCollapsed }: Props) {
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    api.getStats().then(s => setUnread(s.unread)).catch(() => {});
  }, [active]);

  return (
    <aside style={{
      width: collapsed ? 64 : 'var(--sidebar-w)',
      minWidth: collapsed ? 64 : 'var(--sidebar-w)',
      height: '100vh',
      background: 'var(--bg-panel)',
      borderRight: '1px solid var(--border)',
      display: 'flex',
      flexDirection: 'column',
      transition: 'width 0.25s ease, min-width 0.25s ease',
      overflow: 'hidden',
      zIndex: 10,
    }}>
      {/* Logo */}
      <div style={{ padding: collapsed ? '20px 0' : '20px 20px', display: 'flex', alignItems: 'center', gap: 12, borderBottom: '1px solid var(--border)', justifyContent: collapsed ? 'center' : 'flex-start' }}>
        <div style={{ width: 32, height: 32, background: 'var(--accent)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontWeight: 800, fontSize: 16, color: '#000' }}>S</div>
        {!collapsed && (
          <div>
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 14, color: 'var(--text-primary)', lineHeight: 1.2 }}>SuperAdmin</div>
            <div style={{ fontSize: 10, color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Site Builder</div>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '12px 8px', display: 'flex', flexDirection: 'column', gap: 2, overflowY: 'auto' }}>
        {NAV.map(item => {
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActive(item.id)}
              title={collapsed ? item.label : undefined}
              style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: collapsed ? '10px 0' : '10px 12px',
                justifyContent: collapsed ? 'center' : 'flex-start',
                borderRadius: 'var(--radius-sm)',
                background: isActive ? 'var(--accent-dim)' : 'transparent',
                color: isActive ? 'var(--accent)' : 'var(--text-secondary)',
                fontFamily: isActive ? 'var(--font-heading)' : 'var(--font-body)',
                fontWeight: isActive ? 600 : 400,
                fontSize: 13,
                transition: 'all 0.15s',
                border: isActive ? '1px solid rgba(232,201,122,0.2)' : '1px solid transparent',
                position: 'relative',
                width: '100%',
                whiteSpace: 'nowrap',
              }}
              onMouseEnter={e => { if (!isActive) (e.currentTarget as HTMLElement).style.background = 'var(--bg-hover)'; }}
              onMouseLeave={e => { if (!isActive) (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
            >
              <span style={{ fontSize: 16, lineHeight: 1, flexShrink: 0 }}>{item.icon}</span>
              {!collapsed && <span>{item.label}</span>}
              {item.badge && unread > 0 && (
                <span style={{
                  marginLeft: collapsed ? 0 : 'auto',
                  position: collapsed ? 'absolute' : 'static',
                  top: collapsed ? 6 : 'auto',
                  right: collapsed ? 6 : 'auto',
                  background: 'var(--danger)',
                  color: '#fff',
                  borderRadius: '99px',
                  fontSize: 10,
                  fontWeight: 700,
                  padding: '1px 5px',
                  minWidth: 16,
                  textAlign: 'center',
                  lineHeight: '14px',
                }}>
                  {unread}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Collapse Button */}
      <div style={{ padding: '12px 8px', borderTop: '1px solid var(--border)' }}>
        <button
          onClick={() => setCollapsed(!collapsed)}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          style={{
            width: '100%', padding: '8px 0', borderRadius: 'var(--radius-sm)',
            color: 'var(--text-muted)', fontSize: 14, transition: 'all 0.15s',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
          }}
          onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = 'var(--bg-hover)'}
          onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}
        >
          {collapsed ? '→' : '← Collapse'}
        </button>
      </div>
    </aside>
  );
}
