import { useEffect, useState } from 'react';
import { api } from '../../utils/api';
import { useToast } from '../../context/ToastContext';
import type { Page } from '../../types';

export default function SEOPanel() {
  const [pages, setPages] = useState<Page[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<string | null>(null);
  const [edits, setEdits] = useState<Record<string, { metaTitle: string; metaDescription: string; slug: string }>>({});
  const toast = useToast();

  useEffect(() => {
    api.getPages().then(data => {
      setPages(data.sort((a: Page, b: Page) => a.order - b.order));
      const initial: typeof edits = {};
      data.forEach((p: Page) => {
        initial[p.id] = { metaTitle: p.metaTitle || '', metaDescription: p.metaDescription || '', slug: p.slug };
      });
      setEdits(initial);
      setLoading(false);
    });
  }, []);

  const savePage = async (page: Page) => {
    setSaving(page.id);
    try {
      await api.updatePage(page.id, { ...page, ...edits[page.id] });
      toast(`${page.title} SEO saved!`);
    } catch { toast('Failed to save', 'error'); }
    setSaving(null);
  };

  const updateEdit = (id: string, key: string, val: string) => {
    setEdits(e => ({ ...e, [id]: { ...e[id], [key]: val } }));
  };

  const getScore = (p: Page) => {
    const e = edits[p.id] || {};
    let score = 0;
    if (e.metaTitle && e.metaTitle.length >= 40 && e.metaTitle.length <= 60) score += 40;
    else if (e.metaTitle) score += 20;
    if (e.metaDescription && e.metaDescription.length >= 120 && e.metaDescription.length <= 160) score += 40;
    else if (e.metaDescription) score += 20;
    if (e.slug && e.slug !== '/') score += 20;
    return score;
  };

  if (loading) return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '60vh' }}><div className="loader" /></div>;

  return (
    <div style={{ maxWidth: 900, margin: '0 auto' }} className="animate-in">
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 22, fontWeight: 800 }}>SEO Manager</h1>
        <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 3 }}>Edit meta titles, descriptions, and slugs for each page.</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {pages.map(page => {
          const e = edits[page.id] || { metaTitle: '', metaDescription: '', slug: '' };
          const score = getScore(page);
          const scoreColor = score >= 80 ? 'var(--success)' : score >= 50 ? 'var(--accent)' : 'var(--danger)';

          return (
            <div key={page.id} style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
              {/* Header */}
              <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 14 }}>{page.title}</span>
                    <span className={`badge ${page.visible ? 'badge-success' : 'badge-muted'}`}>{page.visible ? 'Live' : 'Hidden'}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <div style={{ width: 60, height: 4, background: 'var(--border)', borderRadius: 99, overflow: 'hidden' }}>
                      <div style={{ width: `${score}%`, height: '100%', background: scoreColor, transition: 'width 0.3s' }} />
                    </div>
                    <span style={{ fontSize: 10, fontWeight: 700, color: scoreColor }}>{score}%</span>
                  </div>
                  <button
                    onClick={() => savePage(page)}
                    disabled={saving === page.id}
                    style={{ padding: '5px 14px', background: 'var(--accent)', color: '#000', fontWeight: 700, fontFamily: 'var(--font-heading)', fontSize: 11, borderRadius: 'var(--radius-sm)', opacity: saving === page.id ? 0.7 : 1 }}
                  >
                    {saving === page.id ? '...' : 'Save'}
                  </button>
                </div>
              </div>

              {/* Fields */}
              <div style={{ padding: 20, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                {/* Slug */}
                <div>
                  <label style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', display: 'block', marginBottom: 5 }}>
                    URL Slug
                  </label>
                  <input value={e.slug} onChange={ev => updateEdit(page.id, 'slug', ev.target.value)} placeholder="/your-page-url" style={{ fontFamily: 'monospace', fontSize: 12 }} />
                </div>

                {/* Meta Title */}
                <div>
                  <label style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                    <span>Meta Title</span>
                    <span style={{ color: e.metaTitle.length > 60 ? 'var(--danger)' : e.metaTitle.length >= 40 ? 'var(--success)' : 'var(--text-muted)' }}>
                      {e.metaTitle.length}/60
                    </span>
                  </label>
                  <input value={e.metaTitle} onChange={ev => updateEdit(page.id, 'metaTitle', ev.target.value)} placeholder="Page title for Google (40-60 chars)" />
                </div>

                {/* Meta Description */}
                <div style={{ gridColumn: '1/-1' }}>
                  <label style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                    <span>Meta Description</span>
                    <span style={{ color: e.metaDescription.length > 160 ? 'var(--danger)' : e.metaDescription.length >= 120 ? 'var(--success)' : 'var(--text-muted)' }}>
                      {e.metaDescription.length}/160
                    </span>
                  </label>
                  <textarea rows={2} value={e.metaDescription} onChange={ev => updateEdit(page.id, 'metaDescription', ev.target.value)} placeholder="Short description for search engines (120-160 chars)" style={{ resize: 'vertical' }} />
                </div>

                {/* SERP Preview */}
                {(e.metaTitle || e.metaDescription) && (
                  <div style={{ gridColumn: '1/-1', background: 'var(--bg-hover)', borderRadius: 8, padding: 14 }}>
                    <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Google Preview</div>
                    <div style={{ fontFamily: 'Arial, sans-serif' }}>
                      <div style={{ fontSize: 13, color: '#1a0dab', marginBottom: 2 }}>{e.metaTitle || page.title} — Real Estate</div>
                      <div style={{ fontSize: 11, color: '#006621', marginBottom: 3 }}>yoursite.com{e.slug}</div>
                      <div style={{ fontSize: 12, color: '#545454', lineHeight: 1.5 }}>{e.metaDescription || 'No description set yet.'}</div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
