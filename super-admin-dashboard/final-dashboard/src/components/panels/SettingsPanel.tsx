import { useEffect, useState } from 'react';
import { api } from '../../utils/api';
import { useToast } from '../../context/ToastContext';
import type { SiteSettings } from '../../types';

const FONT_OPTIONS = ['Syne', 'DM Sans', 'Inter', 'Playfair Display', 'Montserrat', 'Raleway', 'Poppins', 'Lato', 'Merriweather', 'Source Sans Pro'];
const COLORS = ['#1a1a2e', '#e8c97a', '#c0392b', '#2c3e50', '#27ae60', '#2980b9', '#8e44ad', '#f39c12', '#e74c3c', '#1abc9c', '#ffffff', '#000000'];

export default function SettingsPanel() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [tab, setTab] = useState<'brand' | 'contact' | 'social' | 'navbar' | 'danger'>('brand');
  const toast = useToast();

  useEffect(() => {
    api.getSettings().then(s => { setSettings(s); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  const update = (key: string, value: any) => {
    if (!settings) return;
    setSettings({ ...settings, [key]: value });
    setDirty(true);
  };

  const updateNested = (parent: string, key: string, value: any) => {
    if (!settings) return;
    setSettings({ ...settings, [parent]: { ...(settings as any)[parent], [key]: value } });
    setDirty(true);
  };

  const save = async () => {
    if (!settings) return;
    setSaving(true);
    try {
      await api.updateSettings(settings);
      toast('Settings saved!');
      setDirty(false);
    } catch { toast('Failed to save', 'error'); }
    setSaving(false);
  };

  if (loading) return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '60vh' }}><div className="loader" /></div>;
  if (!settings) return null;

  const Field = ({ label, k, type = 'text', placeholder }: { label: string; k: keyof SiteSettings; type?: string; placeholder?: string }) => (
    <div style={{ marginBottom: 16 }}>
      <label style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.07em', display: 'block', marginBottom: 5 }}>{label}</label>
      <input type={type} value={(settings[k] as string) || ''} onChange={e => update(k, e.target.value)} placeholder={placeholder} />
    </div>
  );

  const ColorRow = ({ label, k }: { label: string; k: keyof SiteSettings }) => (
    <div style={{ marginBottom: 16 }}>
      <label style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.07em', display: 'block', marginBottom: 6 }}>{label}</label>
      <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', marginBottom: 6 }}>
        {COLORS.map(c => (
          <button key={c} onClick={() => update(k, c)} style={{ width: 24, height: 24, borderRadius: 4, background: c, border: settings[k] === c ? '2px solid var(--accent)' : '1px solid var(--border)', cursor: 'pointer' }} />
        ))}
      </div>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <input type="color" value={(settings[k] as string) || '#ffffff'} onChange={e => update(k, e.target.value)} style={{ width: 36, height: 32, padding: 2, cursor: 'pointer', flex: '0 0 36px' }} />
        <input value={(settings[k] as string) || ''} onChange={e => update(k, e.target.value)} placeholder="#color" />
      </div>
    </div>
  );

  return (
    <div style={{ maxWidth: 820, margin: '0 auto' }} className="animate-in">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 22, fontWeight: 800 }}>Site Settings</h1>
          <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 3 }}>Global site configuration — brand, colors, fonts, social links.</p>
        </div>
        {dirty && (
          <button onClick={save} disabled={saving} style={{ padding: '10px 24px', background: 'var(--accent)', color: '#000', fontWeight: 700, fontFamily: 'var(--font-heading)', fontSize: 13, borderRadius: 'var(--radius-sm)' }}>
            {saving ? 'Saving...' : '↑ Save Settings'}
          </button>
        )}
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 2, marginBottom: 20, borderBottom: '1px solid var(--border)', paddingBottom: 0 }}>
        {(['brand', 'contact', 'social', 'navbar', 'danger'] as const).map(t => (
          <button key={t} onClick={() => setTab(t)} style={{ padding: '8px 18px', fontSize: 12, fontWeight: 600, textTransform: 'capitalize', color: tab === t ? 'var(--accent)' : 'var(--text-muted)', borderBottom: tab === t ? '2px solid var(--accent)' : '2px solid transparent', background: 'transparent', letterSpacing: '0.03em' }}>{t === 'danger' ? '⚠ Danger' : t}</button>
        ))}
      </div>

      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: 28 }}>
        {tab === 'brand' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            <div style={{ gridColumn: '1/-1' }}>
              <Field label="Site Name" k="siteName" placeholder="My Real Estate Co." />
            </div>
            <div style={{ gridColumn: '1/-1' }}>
              <Field label="Logo URL" k="logo" placeholder="https://..." />
            </div>
            <ColorRow label="Primary Color" k="primaryColor" />
            <ColorRow label="Secondary / Accent Color" k="secondaryColor" />
            <ColorRow label="Button Accent" k="accentColor" />
            <div>
              <label style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.07em', display: 'block', marginBottom: 5 }}>Heading Font</label>
              <select value={settings.fontHeading} onChange={e => update('fontHeading', e.target.value)}>
                {FONT_OPTIONS.map(f => <option key={f} value={f}>{f}</option>)}
              </select>
            </div>
            <div>
              <label style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.07em', display: 'block', marginBottom: 5 }}>Body Font</label>
              <select value={settings.fontBody} onChange={e => update('fontBody', e.target.value)}>
                {FONT_OPTIONS.map(f => <option key={f} value={f}>{f}</option>)}
              </select>
            </div>
          </div>
        )}

        {tab === 'contact' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            <Field label="Contact Email" k="contactEmail" type="email" placeholder="info@company.com" />
            <Field label="Phone" k="phone" placeholder="+91 99999 99999" />
            <div style={{ gridColumn: '1/-1' }}>
              <label style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.07em', display: 'block', marginBottom: 5 }}>Address</label>
              <textarea value={settings.address || ''} onChange={e => update('address', e.target.value)} rows={3} placeholder="123 Street, City, State" />
            </div>
          </div>
        )}

        {tab === 'social' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {[
              { label: 'Facebook', key: 'facebook', prefix: 'https://facebook.com/' },
              { label: 'Instagram', key: 'instagram', prefix: 'https://instagram.com/' },
              { label: 'Twitter / X', key: 'twitter', prefix: 'https://twitter.com/' },
              { label: 'LinkedIn', key: 'linkedin', prefix: 'https://linkedin.com/company/' },
              { label: 'YouTube', key: 'youtube', prefix: 'https://youtube.com/' },
              { label: 'WhatsApp', key: 'whatsapp', prefix: '+91 ' },
            ].map(({ label, key, prefix }) => (
              <div key={key}>
                <label style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.07em', display: 'block', marginBottom: 5 }}>{label}</label>
                <input value={settings.socialLinks?.[key as keyof typeof settings.socialLinks] || ''} onChange={e => updateNested('socialLinks', key, e.target.value)} placeholder={prefix + '...'} />
              </div>
            ))}
          </div>
        )}

        {tab === 'navbar' && (
          <div>
            <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 16 }}>Navbar links are pulled from your page list. To add/remove nav items, manage pages in the Page Manager.</p>
            <div style={{ background: 'var(--bg-hover)', borderRadius: 8, padding: 16 }}>
              <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                Your site's navbar dynamically shows visible pages. Toggle page visibility in <strong style={{ color: 'var(--accent)' }}>Page Manager → Status</strong> to show/hide nav items. Custom external links can be added via the JSON export.
              </p>
            </div>
          </div>
        )}

        {tab === 'danger' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ background: 'var(--danger-dim)', border: '1px solid rgba(224,92,92,0.3)', borderRadius: 8, padding: 16 }}>
              <h4 style={{ color: 'var(--danger)', fontFamily: 'var(--font-heading)', fontWeight: 700, marginBottom: 8 }}>⚠ Danger Zone</h4>
              <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 12 }}>These actions are destructive and cannot be undone easily. Use with caution.</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <button onClick={() => { if (confirm('Export full site backup?')) api.exportSite(); }} style={{ padding: '10px 16px', background: 'var(--info-dim)', color: 'var(--info)', border: '1px solid rgba(92,156,224,0.3)', borderRadius: 6, fontSize: 13, fontWeight: 600, textAlign: 'left' }}>
                  ↓ Export Full Site Backup (JSON)
                </button>
                <button onClick={() => { if (confirm('This will reset ALL pages to default. Are you absolutely sure?')) toast('Reset not implemented in demo. Use the import API.', 'info'); }} style={{ padding: '10px 16px', background: 'var(--danger-dim)', color: 'var(--danger)', border: '1px solid rgba(224,92,92,0.3)', borderRadius: 6, fontSize: 13, fontWeight: 600, textAlign: 'left' }}>
                  ⚠ Reset All Pages to Default
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
