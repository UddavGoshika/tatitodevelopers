import { useState } from 'react';
import { COMPONENT_REGISTRY } from '../../types';
import type { ComponentDef } from '../../types';

interface Props {
  comp: ComponentDef;
  onUpdate: (key: string, value: any) => void;
  onClose: () => void;
}

const COLORS = ['#1a1a2e', '#e8c97a', '#ffffff', '#f8f8f8', '#2c3e50', '#e74c3c', '#27ae60', '#3498db', '#9b59b6', '#f39c12', '#1abc9c', '#000000'];

export default function ComponentPropsEditor({ comp, onUpdate, onClose }: Props) {
  const [tab, setTab] = useState<'content' | 'style' | 'advanced'>('content');
  const reg = COMPONENT_REGISTRY[comp.type];
  const p = comp.props;

  const Field = ({ label, k, type = 'text', placeholder }: { label: string; k: string; type?: string; placeholder?: string }) => (
    <div style={{ marginBottom: 14 }}>
      <label style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.07em', display: 'block', marginBottom: 5 }}>{label}</label>
      {type === 'textarea' ? (
        <textarea rows={4} value={p[k] || ''} onChange={e => onUpdate(k, e.target.value)} placeholder={placeholder} style={{ resize: 'vertical', lineHeight: 1.5 }} />
      ) : type === 'number' ? (
        <input type="number" value={p[k] || ''} onChange={e => onUpdate(k, Number(e.target.value))} placeholder={placeholder} />
      ) : (
        <input type={type} value={p[k] || ''} onChange={e => onUpdate(k, e.target.value)} placeholder={placeholder} />
      )}
    </div>
  );

  const ColorField = ({ label, k }: { label: string; k: string }) => (
    <div style={{ marginBottom: 14 }}>
      <label style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.07em', display: 'block', marginBottom: 5 }}>{label}</label>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 6 }}>
        {COLORS.map(c => (
          <button key={c} onClick={() => onUpdate(k, c)} style={{ width: 22, height: 22, borderRadius: 4, background: c, border: p[k] === c ? '2px solid var(--accent)' : '1px solid var(--border)', cursor: 'pointer', flexShrink: 0 }} />
        ))}
      </div>
      <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
        <input type="color" value={p[k] || '#ffffff'} onChange={e => onUpdate(k, e.target.value)} style={{ width: 36, height: 32, padding: 2, cursor: 'pointer', flex: '0 0 36px' }} />
        <input value={p[k] || ''} onChange={e => onUpdate(k, e.target.value)} placeholder="#hex or color" style={{ flex: 1 }} />
      </div>
    </div>
  );

  const ToggleField = ({ label, k }: { label: string; k: string }) => (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
      <label style={{ fontSize: 12, color: 'var(--text-secondary)', fontWeight: 500 }}>{label}</label>
      <button onClick={() => onUpdate(k, !p[k])} style={{ width: 38, height: 20, borderRadius: 99, background: p[k] ? 'var(--accent)' : 'var(--border)', border: 'none', cursor: 'pointer', position: 'relative', transition: 'background 0.2s' }}>
        <div style={{ position: 'absolute', top: 2, left: p[k] ? 20 : 2, width: 16, height: 16, borderRadius: '50%', background: '#fff', transition: 'left 0.2s', boxShadow: '0 1px 4px rgba(0,0,0,0.3)' }} />
      </button>
    </div>
  );

  const SelectField = ({ label, k, options }: { label: string; k: string; options: string[] }) => (
    <div style={{ marginBottom: 14 }}>
      <label style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.07em', display: 'block', marginBottom: 5 }}>{label}</label>
      <select value={p[k] || ''} onChange={e => onUpdate(k, e.target.value)}>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );

  const renderContentFields = () => {
    switch (comp.type) {
      case 'HeroSection': return (<>
        <Field label="Main Heading" k="heading" placeholder="Your Heading" />
        <Field label="Subheading" k="subheading" placeholder="Supporting text" />
        <Field label="CTA Button Text" k="ctaText" placeholder="Get Started" />
        <Field label="CTA Button Link" k="ctaLink" placeholder="/contact" />
        <Field label="Background Image URL" k="bgImage" placeholder="https://..." />
      </>);
      case 'AboutSection': return (<>
        <Field label="Heading" k="heading" />
        <Field label="Body Text" k="body" type="textarea" />
        <Field label="Image URL" k="image" placeholder="https://..." />
      </>);
      case 'ProjectsGrid': return (<>
        <Field label="Section Heading" k="heading" />
        <Field label="Columns" k="columns" type="number" placeholder="3" />
        <ToggleField label="Show Filters" k="showFilters" />
      </>);
      case 'ContactSection': return (<>
        <Field label="Section Heading" k="heading" />
        <Field label="Email Address" k="email" type="email" />
        <Field label="Phone" k="phone" />
        <Field label="Address" k="address" type="textarea" />
        <Field label="Form ID" k="formId" placeholder="contact-form" />
      </>);
      case 'Testimonials': return (<>
        <Field label="Section Heading" k="heading" />
        <SelectField label="Layout" k="layout" options={['carousel', 'grid', 'list']} />
      </>);
      case 'FAQ': return (<>
        <Field label="Section Heading" k="heading" />
      </>);
      case 'Gallery': return (<>
        <Field label="Section Heading" k="heading" />
        <Field label="Columns" k="columns" type="number" />
        <SelectField label="Layout" k="layout" options={['masonry', 'grid', 'slider']} />
      </>);
      case 'StatsSection': return (<>
        <Field label="Section Heading" k="heading" />
        <div style={{ marginBottom: 8, fontSize: 11, color: 'var(--text-muted)' }}>Stats are managed in the backend JSON. Edit via API.</div>
      </>);
      case 'CTABanner': return (<>
        <Field label="Heading" k="heading" />
        <Field label="CTA Button Text" k="ctaText" />
        <Field label="CTA Link" k="ctaLink" placeholder="/contact" />
      </>);
      case 'TextBlock': return (<>
        <Field label="Content" k="content" type="textarea" />
        <SelectField label="Text Align" k="align" options={['left', 'center', 'right']} />
      </>);
      case 'ImageBlock': return (<>
        <Field label="Image URL" k="src" placeholder="https://..." />
        <Field label="Alt Text" k="alt" />
        <ToggleField label="Full Width" k="fullWidth" />
      </>);
      case 'Spacer': return <Field label="Height (px)" k="height" type="number" />;
      case 'Navbar': return (<>
        <ToggleField label="Transparent" k="transparent" />
        <ToggleField label="Sticky" k="sticky" />
      </>);
      case 'Footer': return (<>
        <ToggleField label="Show Social Links" k="showSocials" />
        <ToggleField label="Show Newsletter" k="showNewsletter" />
      </>);
      case 'FloatingCTA': return (<>
        <Field label="Phone Number" k="phone" />
        <Field label="WhatsApp Number" k="whatsapp" />
        <ToggleField label="Show Book Visit" k="showBookVisit" />
      </>);
      default: return (
        <div style={{ padding: 12, background: 'var(--bg-hover)', borderRadius: 8, fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.6 }}>
          <div style={{ marginBottom: 8, fontWeight: 600, color: 'var(--text-secondary)' }}>Raw Props Editor</div>
          {Object.entries(p).map(([k, v]) => (
            <Field key={k} label={k} k={k} placeholder={String(v)} />
          ))}
        </div>
      );
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Header */}
      <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
        <span style={{ fontSize: 20 }}>{reg?.icon || '⊞'}</span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 13, color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{comp.label}</div>
          <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{comp.type}</div>
        </div>
        <button onClick={onClose} style={{ color: 'var(--text-muted)', fontSize: 16, padding: 4 }}>✕</button>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', borderBottom: '1px solid var(--border)', flexShrink: 0 }}>
        {(['content', 'style', 'advanced'] as const).map(t => (
          <button key={t} onClick={() => setTab(t)} style={{ flex: 1, padding: '8px 4px', fontSize: 11, fontWeight: 600, textTransform: 'capitalize', color: tab === t ? 'var(--accent)' : 'var(--text-muted)', borderBottom: tab === t ? '2px solid var(--accent)' : '2px solid transparent', background: 'transparent', letterSpacing: '0.04em' }}>{t}</button>
        ))}
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflow: 'auto', padding: 16 }}>
        {tab === 'content' && renderContentFields()}

        {tab === 'style' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 10, borderBottom: '1px solid var(--border)', paddingBottom: 4 }}>Colors & Typography</div>
              <ColorField label="Background Color" k="bgColor" />
              <ColorField label="Text Color" k="textColor" />
              <ColorField label="Accent / Button Color" k="accentColor" />
              <Field label="Font Size (px)" k="fontSize" type="number" />
              <SelectField label="Font Weight" k="fontWeight" options={['300', '400', '500', '600', '700', '800', '900']} />
              <SelectField label="Text Align" k="textAlign" options={['left', 'center', 'right']} />
            </div>

            <div>
              <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 10, borderBottom: '1px solid var(--border)', paddingBottom: 4 }}>Spacing (Padding)</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <Field label="Top" k="paddingTop" type="number" />
                <Field label="Bottom" k="paddingBottom" type="number" />
                <Field label="Left" k="paddingLeft" type="number" />
                <Field label="Right" k="paddingRight" type="number" />
              </div>
            </div>

            <div>
              <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 10, borderBottom: '1px solid var(--border)', paddingBottom: 4 }}>Spacing (Margin)</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <Field label="Top" k="marginTop" type="number" />
                <Field label="Bottom" k="marginBottom" type="number" />
              </div>
            </div>

            <div>
              <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 10, borderBottom: '1px solid var(--border)', paddingBottom: 4 }}>Borders & Effects</div>
              <Field label="Border Radius (px)" k="borderRadius" type="number" />
              <Field label="Border Width (px)" k="borderWidth" type="number" />
              <ColorField label="Border Color" k="borderColor" />
              <SelectField label="Shadow" k="boxShadow" options={['none', 'sm', 'md', 'lg', 'xl', '2xl']} />
            </div>

            <div>
              <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 10, borderBottom: '1px solid var(--border)', paddingBottom: 4 }}>Button Specifics</div>
              <SelectField label="Button Size" k="btnSize" options={['sm', 'md', 'lg', 'xl']} />
              <Field label="Button Radius" k="btnRadius" type="number" />
            </div>
          </div>
        )}

        {tab === 'advanced' && (<>
          <div style={{ marginBottom: 14 }}>
            <label style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.07em', display: 'block', marginBottom: 5 }}>Section ID</label>
            <input value={comp.id} readOnly style={{ color: 'var(--text-muted)', fontFamily: 'monospace', fontSize: 11 }} />
          </div>
          <div style={{ marginBottom: 14 }}>
            <label style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.07em', display: 'block', marginBottom: 5 }}>Custom CSS Class</label>
            <input value={p.className || ''} onChange={e => onUpdate('className', e.target.value)} placeholder="my-custom-class" />
          </div>
          <div style={{ marginBottom: 14 }}>
            <label style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.07em', display: 'block', marginBottom: 5 }}>Animation</label>
            <select value={p.animation || 'none'} onChange={e => onUpdate('animation', e.target.value)}>
              {['none', 'fade-in', 'slide-up', 'slide-left', 'zoom-in'].map(o => <option key={o} value={o}>{o}</option>)}
            </select>
          </div>
          <ToggleField label="Full Width" k="fullWidth" />
          <ToggleField label="Disable on Mobile" k="hideMobile" />
        </>)}
      </div>
    </div>
  );
}
