import { useEffect, useState } from 'react';
import { api } from '../../utils/api';
import { useToast } from '../../context/ToastContext';
import type { Submission } from '../../types';

export default function SubmissionsPanel() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'unread' | 'read'>('all');
  const [selected, setSelected] = useState<Submission | null>(null);
  const toast = useToast();

  const load = async () => {
    setLoading(true);
    const data = await api.getSubmissions();
    setSubmissions(data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const markRead = async (sub: Submission) => {
    if (sub.read) return;
    try {
      await api.markRead(sub._id);
      setSubmissions(s => s.map(x => x._id === sub._id ? { ...x, read: true } : x));
    } catch { toast('Failed to mark read', 'error'); }
  };

  const handleSelect = (sub: Submission) => {
    setSelected(sub);
    markRead(sub);
  };

  const filtered = submissions.filter(s =>
    filter === 'all' ? true : filter === 'unread' ? !s.read : s.read
  );

  const unreadCount = submissions.filter(s => !s.read).length;

  return (
    <div style={{ maxWidth: 1000, margin: '0 auto' }} className="animate-in">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 22, fontWeight: 800 }}>Form Submissions</h1>
          <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 3 }}>
            {submissions.length} total · {' '}
            {unreadCount > 0 ? <span style={{ color: 'var(--danger)', fontWeight: 600 }}>{unreadCount} unread</span> : 'All read'}
          </p>
        </div>
        <div style={{ display: 'flex', gap: 4, background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 6, padding: 3 }}>
          {(['all', 'unread', 'read'] as const).map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{ padding: '5px 14px', borderRadius: 4, fontSize: 12, fontWeight: 600, background: filter === f ? 'var(--accent)' : 'transparent', color: filter === f ? '#000' : 'var(--text-muted)', transition: 'all 0.15s', textTransform: 'capitalize' }}>{f}</button>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: selected ? '1fr 380px' : '1fr', gap: 16 }}>
        {/* List */}
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
          {loading ? (
            <div style={{ padding: 60, textAlign: 'center' }}><div className="loader" style={{ margin: '0 auto' }} /></div>
          ) : filtered.length === 0 ? (
            <div style={{ padding: 60, textAlign: 'center', color: 'var(--text-muted)' }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>⊠</div>
              <p>No submissions found.</p>
            </div>
          ) : (
            filtered.map(sub => {
              const data = sub.data || {};
              const name = data.name || data['Full Name'] || data.Name || 'Anonymous';
              const email = data.email || data.Email || '';
              const date = new Date(sub.submittedAt).toLocaleString();
              return (
                <div
                  key={sub._id}
                  onClick={() => handleSelect(sub)}
                  style={{
                    padding: '14px 20px', borderBottom: '1px solid var(--border)', cursor: 'pointer',
                    background: selected?._id === sub._id ? 'var(--accent-dim)' : !sub.read ? 'rgba(232,201,122,0.03)' : 'transparent',
                    transition: 'background 0.15s', display: 'flex', alignItems: 'center', gap: 14,
                  }}
                  onMouseEnter={e => { if (selected?._id !== sub._id) (e.currentTarget as HTMLElement).style.background = 'var(--bg-hover)'; }}
                  onMouseLeave={e => { if (selected?._id !== sub._id) (e.currentTarget as HTMLElement).style.background = !sub.read ? 'rgba(232,201,122,0.03)' : 'transparent'; }}
                >
                  {!sub.read && <div style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--accent)', flexShrink: 0 }} />}
                  {sub.read && <div style={{ width: 7, height: 7, borderRadius: '50%', background: 'transparent', flexShrink: 0 }} />}
                  <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'var(--bg-hover)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, fontWeight: 700, fontFamily: 'var(--font-heading)', color: 'var(--accent)', flexShrink: 0 }}>
                    {name.charAt(0).toUpperCase()}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: sub.read ? 500 : 700, color: 'var(--text-primary)', marginBottom: 2 }}>{name}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{email || sub.formId}</div>
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', flexShrink: 0 }}>{date}</div>
                  <span className={`badge ${sub.read ? 'badge-muted' : 'badge-accent'}`}>{sub.read ? 'read' : 'new'}</span>
                </div>
              );
            })
          )}
        </div>

        {/* Detail */}
        {selected && (
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', overflow: 'hidden', alignSelf: 'flex-start', position: 'sticky', top: 0 }} className="slide-in">
            <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 14 }}>Submission Detail</div>
                <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>Form: {selected.formId}</div>
              </div>
              <button onClick={() => setSelected(null)} style={{ color: 'var(--text-muted)', fontSize: 16, padding: 4 }}>✕</button>
            </div>
            <div style={{ padding: 20 }}>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 14 }}>
                {new Date(selected.submittedAt).toLocaleString()}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {Object.entries(selected.data || {}).map(([k, v]) => (
                  <div key={k} style={{ background: 'var(--bg-hover)', borderRadius: 6, padding: 12 }}>
                    <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>{k}</div>
                    <div style={{ fontSize: 13, color: 'var(--text-primary)', lineHeight: 1.5, wordBreak: 'break-word' }}>{String(v)}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
