import { useEffect, useState } from 'react';
import { api } from '../../utils/api';
import { useToast } from '../../context/ToastContext';
import type { Page } from '../../types';

interface Props { onEditPage: (id: string) => void; }

const genId = () => Math.random().toString(36).slice(2, 9);

export default function PagesPanel({ onEditPage }: Props) {
  const [pages, setPages] = useState<Page[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [newPage, setNewPage] = useState({ title: '', slug: '' });
  const [saving, setSaving] = useState(false);
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const toast = useToast();

  const load = async () => {
    setLoading(true);
    const data = await api.getPages();
    setPages(data.sort((a: Page, b: Page) => a.order - b.order));
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const handleAdd = async () => {
    if (!newPage.title.trim()) return toast('Title required', 'error');
    setSaving(true);
    try {
      await api.createPage({
        id: genId(),
        title: newPage.title,
        slug: newPage.slug || '/' + newPage.title.toLowerCase().replace(/\s+/g, '-'),
        visible: true,
        components: [],
      });
      toast('Page created!');
      setShowAdd(false);
      setNewPage({ title: '', slug: '' });
      load();
    } catch { toast('Failed to create page', 'error'); }
    setSaving(false);
  };

  const handleDelete = async (page: Page) => {
    if (!confirm(`Delete "${page.title}"? This cannot be undone.`)) return;
    try {
      await api.deletePage(page.id);
      toast('Page deleted', 'info');
      load();
    } catch { toast('Failed to delete', 'error'); }
  };

  const handleToggleVisible = async (page: Page) => {
    try {
      await api.updatePage(page.id, { ...page, visible: !page.visible });
      toast(page.visible ? 'Page hidden' : 'Page published');
      load();
    } catch { toast('Failed to update', 'error'); }
  };

  const handleDuplicate = async (page: Page) => {
    try {
      await api.createPage({
        ...page,
        id: genId(),
        title: page.title + ' (Copy)',
        slug: page.slug + '-copy',
        _id: undefined,
      });
      toast('Page duplicated!');
      load();
    } catch { toast('Failed to duplicate', 'error'); }
  };

  // Drag & Drop reorder
  const handleDragStart = (i: number) => setDragIdx(i);
  const handleDragOver = (e: React.DragEvent, i: number) => {
    e.preventDefault();
    if (dragIdx === null || dragIdx === i) return;
    const reordered = [...pages];
    const [moved] = reordered.splice(dragIdx, 1);
    reordered.splice(i, 0, moved);
    setPages(reordered);
    setDragIdx(i);
  };
  const handleDragEnd = async () => {
    setDragIdx(null);
    try {
      await api.reorderPages(pages.map((p, i) => ({ id: p.id, order: i })));
      toast('Order saved');
    } catch { toast('Failed to save order', 'error'); }
  };

  return (
    <div style={{ maxWidth: 900, margin: '0 auto' }} className="animate-in">
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 22, fontWeight: 800 }}>Page Manager</h1>
          <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 3 }}>Add, delete, reorder and configure pages. Drag rows to reorder.</p>
        </div>
        <button onClick={() => setShowAdd(true)} style={{ padding: '10px 20px', background: 'var(--accent)', color: '#000', fontWeight: 700, fontFamily: 'var(--font-heading)', fontSize: 13, borderRadius: 'var(--radius-sm)', display: 'flex', alignItems: 'center', gap: 6 }}>
          + New Page
        </button>
      </div>

      {/* Add Modal */}
      {showAdd && (
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--accent)', borderRadius: 'var(--radius-md)', padding: 24, marginBottom: 20 }} className="animate-in">
          <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, marginBottom: 16 }}>Create New Page</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
            <div>
              <label style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, display: 'block', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Page Title *</label>
              <input placeholder="e.g. About Us" value={newPage.title} onChange={e => setNewPage(p => ({ ...p, title: e.target.value, slug: '/' + e.target.value.toLowerCase().replace(/\s+/g, '-') }))} />
            </div>
            <div>
              <label style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, display: 'block', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Slug / URL</label>
              <input placeholder="/about-us" value={newPage.slug} onChange={e => setNewPage(p => ({ ...p, slug: e.target.value }))} />
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={handleAdd} disabled={saving} style={{ padding: '8px 20px', background: 'var(--accent)', color: '#000', fontWeight: 700, fontFamily: 'var(--font-heading)', fontSize: 13, borderRadius: 'var(--radius-sm)' }}>
              {saving ? 'Creating...' : 'Create Page'}
            </button>
            <button onClick={() => setShowAdd(false)} style={{ padding: '8px 16px', background: 'var(--bg-hover)', color: 'var(--text-secondary)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', fontSize: 13 }}>Cancel</button>
          </div>
        </div>
      )}

      {/* Pages Table */}
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '36px 1fr 180px 80px 80px 80px 140px', padding: '10px 16px', borderBottom: '1px solid var(--border)', background: 'var(--bg-panel)' }}>
          {['', 'Page', 'Slug', 'Sections', 'Status', 'Order', 'Actions'].map(h => (
            <div key={h} style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{h}</div>
          ))}
        </div>

        {loading ? (
          <div style={{ padding: 40, textAlign: 'center' }}><div className="loader" style={{ margin: '0 auto' }} /></div>
        ) : (
          pages.map((page, i) => (
            <div
              key={page.id}
              draggable
              onDragStart={() => handleDragStart(i)}
              onDragOver={(e) => handleDragOver(e, i)}
              onDragEnd={handleDragEnd}
              style={{
                display: 'grid', gridTemplateColumns: '36px 1fr 180px 80px 80px 80px 140px',
                padding: '12px 16px', borderBottom: '1px solid var(--border)',
                alignItems: 'center', cursor: 'grab',
                background: dragIdx === i ? 'var(--accent-dim)' : 'transparent',
                transition: 'background 0.15s',
              }}
              onMouseEnter={e => { if (dragIdx === null) (e.currentTarget as HTMLElement).style.background = 'var(--bg-hover)'; }}
              onMouseLeave={e => { if (dragIdx === null) (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
            >
              <div style={{ color: 'var(--text-muted)', fontSize: 14, cursor: 'grab' }}>⋮⋮</div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{page.title}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{page.metaTitle || '—'}</div>
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'monospace' }}>{page.slug}</div>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{page.components?.length || 0}</div>
              <div>
                <span className={`badge ${page.visible ? 'badge-success' : 'badge-muted'}`}>{page.visible ? 'Live' : 'Hidden'}</span>
              </div>
              <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>#{i + 1}</div>
              <div style={{ display: 'flex', gap: 6 }}>
                <ActionBtn label="Edit" accent onClick={() => onEditPage(page.id)} />
                <ActionBtn label={page.visible ? 'Hide' : 'Show'} onClick={() => handleToggleVisible(page)} />
                <ActionBtn label="⧉" title="Duplicate" onClick={() => handleDuplicate(page)} />
                <ActionBtn label="✕" danger onClick={() => handleDelete(page)} />
              </div>
            </div>
          ))
        )}
      </div>

      <p style={{ marginTop: 12, fontSize: 11, color: 'var(--text-muted)' }}>💡 Drag rows to reorder pages. Changes save automatically.</p>
    </div>
  );
}

function ActionBtn({ label, onClick, accent, danger, title }: { label: string; onClick: () => void; accent?: boolean; danger?: boolean; title?: string }) {
  return (
    <button
      onClick={onClick}
      title={title}
      style={{
        padding: '4px 8px', fontSize: 11, fontWeight: 600, borderRadius: 4, transition: 'all 0.15s',
        background: accent ? 'var(--accent-dim)' : danger ? 'var(--danger-dim)' : 'var(--bg-hover)',
        color: accent ? 'var(--accent)' : danger ? 'var(--danger)' : 'var(--text-secondary)',
        border: `1px solid ${accent ? 'rgba(232,201,122,0.3)' : danger ? 'rgba(224,92,92,0.3)' : 'var(--border)'}`,
      }}
    >
      {label}
    </button>
  );
}
