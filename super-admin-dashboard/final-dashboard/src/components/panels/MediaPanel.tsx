import { useEffect, useRef, useState } from 'react';
import { api } from '../../utils/api';
import { useToast } from '../../context/ToastContext';
import type { MediaItem } from '../../types';

export default function MediaPanel() {
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [filter, setFilter] = useState<'all' | 'image' | 'video'>('all');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<MediaItem | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const toast = useToast();

  const load = async () => {
    setLoading(true);
    const data = await api.getMedia();
    setMedia(data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files?.length) return;
    setUploading(true);
    try {
      await api.uploadMedia(files);
      toast(`${files.length} file(s) uploaded!`);
      load();
    } catch { toast('Upload failed', 'error'); }
    setUploading(false);
    if (fileRef.current) fileRef.current.value = '';
  };

  const handleDelete = async (item: MediaItem) => {
    if (!confirm(`Delete "${item.originalName}"?`)) return;
    try {
      await api.deleteMedia(item._id);
      toast('File deleted', 'info');
      if (selected?._id === item._id) setSelected(null);
      load();
    } catch { toast('Delete failed', 'error'); }
  };

  const copyUrl = (url: string) => {
    navigator.clipboard.writeText(window.location.origin + url);
    toast('URL copied!');
  };

  const filtered = media.filter(m => {
    const matchFilter = filter === 'all' || (filter === 'image' && m.type.startsWith('image')) || (filter === 'video' && m.type.startsWith('video'));
    const matchSearch = !search || m.originalName.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const formatSize = (bytes: number) => bytes < 1024 * 1024 ? `${(bytes / 1024).toFixed(0)}KB` : `${(bytes / (1024 * 1024)).toFixed(1)}MB`;

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto' }} className="animate-in">
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 22, fontWeight: 800 }}>Media Library</h1>
          <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 3 }}>{media.length} files · Click to select, drag to upload</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <input ref={fileRef} type="file" multiple accept="image/*,video/*,.pdf" onChange={handleUpload} style={{ display: 'none' }} />
          <button onClick={() => fileRef.current?.click()} disabled={uploading} style={{ padding: '10px 20px', background: 'var(--accent)', color: '#000', fontWeight: 700, fontFamily: 'var(--font-heading)', fontSize: 13, borderRadius: 'var(--radius-sm)' }}>
            {uploading ? 'Uploading...' : '↑ Upload Files'}
          </button>
        </div>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 20, alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: 4, background: 'var(--bg-card)', borderRadius: 6, padding: 3, border: '1px solid var(--border)' }}>
          {(['all', 'image', 'video'] as const).map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{ padding: '5px 14px', borderRadius: 4, fontSize: 12, fontWeight: 600, background: filter === f ? 'var(--accent)' : 'transparent', color: filter === f ? '#000' : 'var(--text-muted)', transition: 'all 0.15s', textTransform: 'capitalize' }}>{f}</button>
          ))}
        </div>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search files..." style={{ maxWidth: 240 }} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: selected ? '1fr 280px' : '1fr', gap: 20 }}>
        {/* Grid */}
        <div>
          {loading ? (
            <div style={{ textAlign: 'center', padding: 60 }}><div className="loader" style={{ margin: '0 auto' }} /></div>
          ) : filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-muted)' }}>
              <div style={{ fontSize: 40, marginBottom: 12 }}>⊡</div>
              <p>No files found. Upload some media!</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: 10 }}>
              {filtered.map(item => (
                <div
                  key={item._id}
                  onClick={() => setSelected(selected?._id === item._id ? null : item)}
                  style={{
                    background: 'var(--bg-card)', border: `2px solid ${selected?._id === item._id ? 'var(--accent)' : 'var(--border)'}`,
                    borderRadius: 'var(--radius-md)', overflow: 'hidden', cursor: 'pointer',
                    transition: 'all 0.15s',
                  }}
                  onMouseEnter={e => { if (selected?._id !== item._id) (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-bright)'; }}
                  onMouseLeave={e => { if (selected?._id !== item._id) (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'; }}
                >
                  <div style={{ height: 110, background: 'var(--bg-base)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                    {item.type.startsWith('image') ? (
                      <img src={item.url} alt={item.originalName} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : item.type.startsWith('video') ? (
                      <video src={item.url} style={{ width: '100%', height: '100%', objectFit: 'cover' }} muted />
                    ) : (
                      <div style={{ fontSize: 32 }}>📄</div>
                    )}
                  </div>
                  <div style={{ padding: '8px 10px' }}>
                    <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.originalName}</div>
                    <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>{formatSize(item.size)}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Detail Panel */}
        {selected && (
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', overflow: 'hidden', alignSelf: 'flex-start', position: 'sticky', top: 0 }} className="slide-in">
            <div style={{ height: 180, background: 'var(--bg-base)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {selected.type.startsWith('image') ? (
                <img src={selected.url} alt={selected.originalName} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
              ) : <div style={{ fontSize: 48 }}>📄</div>}
            </div>
            <div style={{ padding: 16 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 12, wordBreak: 'break-all' }}>{selected.originalName}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 16 }}>
                {[
                  ['Type', selected.type],
                  ['Size', formatSize(selected.size)],
                  ['Uploaded', new Date(selected.uploadedAt).toLocaleDateString()],
                ].map(([k, v]) => (
                  <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                    <span style={{ color: 'var(--text-muted)' }}>{k}</span>
                    <span style={{ color: 'var(--text-secondary)' }}>{v}</span>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <button onClick={() => copyUrl(selected.url)} style={{ padding: '8px', background: 'var(--accent-dim)', color: 'var(--accent)', border: '1px solid rgba(232,201,122,0.3)', borderRadius: 'var(--radius-sm)', fontSize: 12, fontWeight: 600 }}>
                  ⧉ Copy URL
                </button>
                <a href={selected.url} target="_blank" rel="noreferrer" style={{ padding: '8px', background: 'var(--info-dim)', color: 'var(--info)', border: '1px solid rgba(92,156,224,0.3)', borderRadius: 'var(--radius-sm)', fontSize: 12, fontWeight: 600, textAlign: 'center', textDecoration: 'none' }}>
                  ↗ Open File
                </a>
                <button onClick={() => handleDelete(selected)} style={{ padding: '8px', background: 'var(--danger-dim)', color: 'var(--danger)', border: '1px solid rgba(224,92,92,0.3)', borderRadius: 'var(--radius-sm)', fontSize: 12, fontWeight: 600 }}>
                  ✕ Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
