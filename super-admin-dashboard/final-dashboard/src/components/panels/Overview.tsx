import { useEffect, useState } from 'react';
import { api } from '../../utils/api';
import type { Page, Stats } from '../../types';

interface Props { onEditPage: (id: string) => void; }

export default function Overview({ onEditPage }: Props) {
  const [stats, setStats] = useState<Stats | null>(null);
  const [pages, setPages] = useState<Page[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.getStats(), api.getPages()]).then(([s, p]) => {
      setStats(s); setPages(p); setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) return <LoadingState />;

  const STAT_CARDS = [
    { label: 'Total Pages', value: stats?.pages ?? 0, icon: '⊞', color: 'var(--accent)' },
    { label: 'Media Files', value: stats?.media ?? 0, icon: '⊡', color: 'var(--info)' },
    { label: 'Submissions', value: stats?.submissions ?? 0, icon: '⊠', color: 'var(--success)' },
    { label: 'Unread', value: stats?.unread ?? 0, icon: '◻', color: 'var(--danger)' },
  ];

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto' }} className="animate-in">
      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 28, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 6 }}>
          Welcome back ⚡
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>Manage every pixel of your site from here.</p>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 32 }}>
        {STAT_CARDS.map(card => (
          <div key={card.label} style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: 20, position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: -10, right: -10, fontSize: 56, opacity: 0.04, lineHeight: 1 }}>{card.icon}</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8 }}>{card.label}</div>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: 36, fontWeight: 800, color: card.color, lineHeight: 1 }}>{card.value}</div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20 }}>
        {/* Pages List */}
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: 14, fontWeight: 700 }}>Pages</h3>
            <span className="badge badge-muted">{pages.length} total</span>
          </div>
          <div style={{ padding: 8 }}>
            {pages.map(page => (
              <div key={page.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px', borderRadius: 'var(--radius-sm)', cursor: 'pointer', transition: 'background 0.15s' }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = 'var(--bg-hover)'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}
                onClick={() => onEditPage(page.id)}
              >
                <div style={{ width: 32, height: 32, background: 'var(--bg-hover)', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, flexShrink: 0 }}>⊞</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 1 }}>{page.title}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'monospace' }}>{page.slug}</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span className={`badge ${page.visible ? 'badge-success' : 'badge-muted'}`}>{page.visible ? 'Live' : 'Hidden'}</span>
                  <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{page.components?.length || 0} sections</span>
                  <span style={{ color: 'var(--accent)', fontSize: 12 }}>Edit →</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: 20 }}>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: 14, fontWeight: 700, marginBottom: 14 }}>Quick Actions</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                { label: '↓ Export Site JSON', action: () => api.exportSite() },
                { label: '↗ Open Live Site', action: () => window.open('http://localhost:5174', '_blank') },
              ].map(a => (
                <button key={a.label} onClick={a.action}
                  style={{ padding: '10px 14px', background: 'var(--bg-hover)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)', textAlign: 'left', transition: 'all 0.15s' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)'; (e.currentTarget as HTMLElement).style.color = 'var(--accent)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'; (e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)'; }}
                >
                  {a.label}
                </button>
              ))}
            </div>
          </div>

          <div style={{ background: 'linear-gradient(135deg, var(--accent-dim), transparent)', border: '1px solid rgba(232,201,122,0.2)', borderRadius: 'var(--radius-md)', padding: 20 }}>
            <div style={{ fontSize: 22, marginBottom: 8 }}>✦</div>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: 14, fontWeight: 700, color: 'var(--accent)', marginBottom: 6 }}>Site Builder</h3>
            <p style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: 12 }}>Drag & drop components, edit content, manage every section visually.</p>
            <button
              onClick={() => onEditPage('home')}
              style={{ padding: '8px 16px', background: 'var(--accent)', color: '#000', fontWeight: 700, fontFamily: 'var(--font-heading)', fontSize: 12, borderRadius: 'var(--radius-sm)', cursor: 'pointer' }}
            >
              Open Builder →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function LoadingState() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '60vh', flexDirection: 'column', gap: 12 }}>
      <div className="loader" />
      <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>Loading dashboard...</p>
    </div>
  );
}
