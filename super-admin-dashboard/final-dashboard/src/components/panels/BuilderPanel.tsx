import { useEffect, useState, useCallback, useRef } from 'react';
import { api } from '../../utils/api';
import { useToast } from '../../context/ToastContext';
import { COMPONENT_REGISTRY } from '../../types';
import type { Page, ComponentDef } from '../../types';
import ComponentPropsEditor from '../canvas/ComponentPropsEditor';

interface Props { pageId: string | null; onBack: () => void; }

const genId = () => 'comp_' + Math.random().toString(36).slice(2, 9);
type Device = 'desktop' | 'tablet' | 'mobile';

const DEVICE_WIDTHS = {
  desktop: '100%',
  tablet: '768px',
  mobile: '390px',
};

export default function BuilderPanel({ pageId, onBack }: Props) {
  const [pages, setPages] = useState<Page[]>([]);
  const [page, setPage] = useState<Page | null>(null);
  const [selectedComp, setSelectedComp] = useState<ComponentDef | null>(null);
  const [device, setDevice] = useState<Device>('desktop');
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const [dragOver, setDragOver] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [showTutorial, setShowTutorial] = useState(false);
  const toast = useToast();
  const canvasRef = useRef<HTMLDivElement>(null);

  const load = useCallback(async (id: string) => {
    try {
      const p = await api.getPage(id);
      const secs = await api.getSections(id);
      
      const components: ComponentDef[] = secs.map((s: any) => ({
        id: s._id || s.id,
        type: s.type,
        label: s.type === 'HeroSection' || s.type === 'Hero' ? 'Hero Slider' : s.type === 'Navbar' ? 'Navigation' : s.type,
        visible: s.visible !== false,
        order: s.sortOrder || 0,
        props: s.content || {},
      })).sort((a, b) => a.order - b.order);

      setPage({ ...p, components });
      setSelectedComp(null);
      setDirty(false);
    } catch (err) { 
      toast('Failed to load page data', 'error'); 
    }
  }, [toast]);

  useEffect(() => {
    api.getPages().then(data => {
      setPages(data.sort((a, b) => (a.order ?? 0) - (b.order ?? 0)));
      if (pageId) load(pageId);
      else if (data.length > 0) load(data[0].id || data[0]._id);
    });
  }, [pageId, load]);

  const save = async () => {
    if (!page) return;
    setSaving(true);
    const pId = page.id || page._id || '';
    try {
      // 1. Update Page Title/Meta
      await api.updatePage(pId, { title: page.title, slug: page.slug });
      
      // 2. Update all sections
      for (const comp of page.components) {
        if (comp.id.startsWith('comp_')) {
          await api.createSection(pId, { type: comp.type, sortOrder: comp.order, content: comp.props });
        } else {
          await api.updateSection(pId, comp.id, { type: comp.type, sortOrder: comp.order, content: comp.props });
        }
      }
      
      toast('✅ Successfully published to production!');
      setDirty(false);
      load(pId);
    } catch (err) { 
      toast('Publish failed. Check internet connection.', 'error'); 
    }
    setSaving(false);
  };

  const updateComponents = (comps: ComponentDef[]) => {
    if (!page) return;
    setPage({ ...page, components: comps.map((c, i) => ({ ...c, order: i })) });
    setDirty(true);
  };

  const addComponent = (type: string) => {
    if (!page) return;
    const reg = COMPONENT_REGISTRY[type] || { label: type, icon: '⊞', defaultProps: {} };
    const comp: ComponentDef = {
      id: genId(), type, label: reg.label,
      visible: true, order: page.components.length,
      props: { ...reg.defaultProps },
    };
    updateComponents([...page.components, comp]);
    setSelectedComp(comp);
    setTimeout(() => { if (canvasRef.current) canvasRef.current.scrollTo({ top: canvasRef.current.scrollHeight, behavior: 'smooth' }); }, 100);
  };

  const updateProp = (compId: string, key: string, value: any) => {
    if (!page) return;
    const updated = page.components.map(c => c.id === compId ? { ...c, props: { ...c.props, [key]: value } } : c);
    updateComponents(updated);
    const comp = updated.find(c => c.id === compId);
    if (comp) setSelectedComp(comp);
  };

  const removeComponent = async (id: string) => {
    if (!page) return;
    const pId = page.id || page._id || '';
    if (!id.startsWith('comp_')) {
       try { await api.deleteSection(pId, id); } catch {}
    }
    updateComponents(page.components.filter(c => c.id !== id));
    if (selectedComp?.id === id) setSelectedComp(null);
  };

  const handleDragStart = (i: number) => setDragIdx(i);
  const handleDragOver = (e: React.DragEvent, i: number) => { e.preventDefault(); setDragOver(i); };
  const handleDragEnd = () => {
    if (dragIdx !== null && dragOver !== null && dragIdx !== dragOver) {
      const updated = [...(page?.components || [])];
      const [moved] = updated.splice(dragIdx, 1);
      updated.splice(dragOver, 0, moved);
      updateComponents(updated);
    }
    setDragIdx(null); setDragOver(null);
  };

  if (!page) return <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#08080c', color: '#C6A75E', fontSize: 13, fontWeight: 800, letterSpacing: '0.2em' }}>SYNCHRONIZING BUILDER ENGINE...</div>;

  return (
    <div style={{ display: 'flex', height: 'calc(100vh - 48px)', margin: -24, overflow: 'hidden', background: '#08080c', color: '#fff', fontFamily: "'Inter', sans-serif" }}>
      
      {/* Sidebar */}
      <div style={{ width: 320, background: '#0f0f14', borderRight: '1px solid rgba(255,255,255,0.06)', display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
        
        {/* Page Switcher */}
        <div style={{ padding: 20, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
           <div style={{ fontSize: 9, fontWeight: 900, color: '#C6A75E', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 12 }}>Editing Page Assets</div>
           <div style={{ position: 'relative' }}>
             <select 
               value={page.id || page._id || ''} 
               onChange={(e) => load(e.target.value)}
               style={{ width: '100%', padding: '12px 16px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, color: '#fff', fontSize: 14, fontWeight: 700, appearance: 'none', cursor: 'pointer' }}
             >
               {pages.map(p => <option key={p.id || p._id} value={p.id || p._id}>{p.title}</option>)}
             </select>
             <div style={{ position: 'absolute', right: 16, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#C6A75E' }}>▼</div>
           </div>
        </div>

        {/* Sections List */}
        <div style={{ flex: 1, overflow: 'auto', padding: 12 }} className="scrollbar-hide">
          <div style={{ padding: '0 8px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 11, fontWeight: 800, color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase' }}>Site Segments</span>
            <button onClick={() => setShowTutorial(true)} style={{ background: 'none', border: 'none', color: '#C6A75E', fontSize: 10, fontWeight: 800, cursor: 'pointer', textDecoration: 'underline' }}>HELP</button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {page.components.map((comp, i) => (
              <div
                key={comp.id} draggable
                onDragStart={() => handleDragStart(i)}
                onDragOver={e => handleDragOver(e, i)}
                onDragEnd={handleDragEnd}
                onClick={() => setSelectedComp(comp)}
                style={{
                  padding: '14px', borderRadius: 14, cursor: 'pointer',
                  background: selectedComp?.id === comp.id ? 'rgba(198,167,94,0.12)' : dragOver === i ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.02)',
                  border: `1px solid ${selectedComp?.id === comp.id ? '#C6A75E' : 'rgba(255,255,255,0.06)'}`,
                  transition: 'all 0.2s', position: 'relative'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 34, height: 34, borderRadius: 10, background: selectedComp?.id === comp.id ? '#C6A75E' : 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: selectedComp?.id === comp.id ? '#000' : '#C6A75E', fontSize: 18 }}>
                    {COMPONENT_REGISTRY[comp.type]?.icon || '⊞'}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: selectedComp?.id === comp.id ? '#fff' : 'rgba(255,255,255,0.8)' }}>{comp.label}</div>
                    <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase' }}>{comp.type}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Add */}
        <div style={{ padding: 20, borderTop: '1px solid rgba(255,255,255,0.06)', background: '#0a0a0f' }}>
          <div style={{ fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', marginBottom: 12 }}>Library</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
            {Object.entries(COMPONENT_REGISTRY).slice(0, 8).map(([type, meta]) => (
              <button key={type} onClick={() => addComponent(type)} style={{ padding: '10px 4px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 10, cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                <span style={{ fontSize: 18 }}>{meta.icon}</span>
                <span style={{ fontSize: 9, fontWeight: 700, color: 'rgba(255,255,255,0.6)' }}>{meta.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Canvas */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: '#050507' }}>
        <div style={{ height: 64, display: 'flex', alignItems: 'center', padding: '0 24px', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.06)', background: '#0a0a0f' }}>
          <div style={{ display: 'flex', gap: 8 }}>
            {(['desktop', 'tablet', 'mobile'] as Device[]).map(d => (
              <button key={d} onClick={() => setDevice(d)} style={{ padding: '8px 12px', background: device === d ? '#C6A75E' : 'transparent', color: device === d ? '#000' : '#888', border: 'none', borderRadius: 8, cursor: 'pointer', fontWeight: 800, fontSize: 12 }}>{d.toUpperCase()}</button>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
             {dirty && <span style={{ fontSize: 10, color: '#C6A75E', fontWeight: 800 }}>● UNSAVED CHANGES</span>}
             <button onClick={save} disabled={saving || !dirty} style={{ padding: '10px 24px', background: dirty ? '#C6A75E' : 'rgba(255,255,255,0.05)', color: dirty ? '#000' : 'rgba(255,255,255,0.2)', border: 'none', borderRadius: 8, fontWeight: 900, cursor: 'pointer' }}>{saving ? 'PUBLISHING...' : 'PUBLISH LIVE'}</button>
          </div>
        </div>

        <div ref={canvasRef} style={{ flex: 1, overflow: 'auto', padding: '40px 0' }}>
          <div style={{ width: DEVICE_WIDTHS[device], margin: '0 auto', background: '#000', boxShadow: '0 40px 100px rgba(0,0,0,0.8)', transition: 'width 0.3s' }}>
            {page.components.map((comp, i) => (
              <div key={comp.id} onClick={() => setSelectedComp(comp)} style={{ position: 'relative', border: `2px solid ${selectedComp?.id === comp.id ? '#C6A75E' : 'transparent'}`, transition: 'all 0.2s' }}>
                <ComponentPreview type={comp.type} props={comp.props} />
                {selectedComp?.id === comp.id && (
                  <div style={{ position: 'absolute', top: 0, right: 0, padding: 8, display: 'flex', gap: 8, zIndex: 10 }}>
                    <button onClick={(e) => { e.stopPropagation(); removeComponent(comp.id); }} style={{ background: '#f44', color: '#fff', border: 'none', borderRadius: 4, padding: '4px 10px', fontSize: 10, fontWeight: 800, cursor: 'pointer' }}>REMOVE</button>
                  </div>
                )}
              </div>
            ))}
            {page.components.length === 0 && (
              <div style={{ padding: 100, textAlign: 'center', color: '#444' }}>
                <div style={{ fontSize: 48, marginBottom: 20 }}>🏗️</div>
                <div style={{ fontSize: 14, fontWeight: 800, color: 'rgba(255,255,255,0.2)' }}>DRAG COMPONENTS HERE TO BUILD YOUR PAGE</div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Editor */}
      <div style={{ width: 340, background: '#0f0f14', borderLeft: '1px solid rgba(255,255,255,0.06)', animation: 'slideIn 0.3s ease-out' }}>
        {selectedComp ? (
          <ComponentPropsEditor comp={selectedComp} onUpdate={(k, v) => updateProp(selectedComp.id, k, v)} onClose={() => setSelectedComp(null)} />
        ) : (
          <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 40, textAlign: 'center' }}>
            <div style={{ color: '#222', fontSize: 64, marginBottom: 20 }}>✦</div>
            <div style={{ color: 'rgba(255,255,255,0.2)', fontSize: 13, fontWeight: 700, letterSpacing: '0.1em' }}>SELECT A SEGMENT TO CONFIGURE</div>
          </div>
        )}
      </div>

      {showTutorial && <Tutorial onClose={() => setShowTutorial(false)} />}
    </div>
  );
}

function ComponentPreview({ type, props }: { type: string; props: any }) {
  const p = props || {};
  switch (type) {
    case 'Navbar': return <div style={{ height: 80, background: '#0a0a0f', display: 'flex', alignItems: 'center', padding: '0 40px', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)' }}><div style={{ color: '#C6A75E', fontWeight: 900, fontSize: 24, letterSpacing: '0.1em' }}>TATITO</div><div style={{ display: 'flex', gap: 30, color: 'rgba(255,255,255,0.6)', fontSize: 12, fontWeight: 800 }}><span>PROJECTS</span><span>ABOUT</span><span>CONTACT</span></div></div>;
    case 'Hero':
    case 'HeroSection': return <div style={{ height: 500, background: p.bgColor || '#111', position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', overflow: 'hidden' }}>{p.bgImage && <img src={p.bgImage} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.4 }} />}<div style={{ position: 'relative', zIndex: 1 }}><h1 style={{ fontSize: 48, fontWeight: 900, color: '#fff', marginBottom: 20 }}>{p.heading || 'UNPARALLELED LUXURY'}</h1><p style={{ fontSize: 16, color: 'rgba(255,255,255,0.6)', maxWidth: 500, margin: '0 auto 40px' }}>{p.subheading || 'Exclusive residential solutions for the elite.'}</p><div style={{ padding: '16px 40px', background: '#C6A75E', color: '#000', fontWeight: 900, fontSize: 12, letterSpacing: '0.1em' }}>EXPLORE NOW</div></div></div>;
    case 'AboutSection': return <div style={{ padding: '80px 40px', background: p.bgColor || '#fff', color: '#222', display: 'flex', gap: 60 }}><div style={{ flex: 1 }}><h2 style={{ fontSize: 32, fontWeight: 800, marginBottom: 20 }}>{p.heading || 'Our Story'}</h2><p style={{ lineHeight: 1.8, opacity: 0.7 }}>{p.body || 'Founded on principles of quality and trust...'}</p></div><div style={{ flex: 1, height: 300, background: '#eee' }} /></div>;
    case 'Gallery': return <div style={{ padding: '80px 40px', background: '#0a0a0f' }}><h2 style={{ color: '#fff', fontSize: 24, textAlign: 'center', marginBottom: 40 }}>GALLERY</h2><div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10 }}>{[1,2,3,4,5,6].map(i => <div key={i} style={{ height: 150, background: '#1a1a1a' }} />)}</div></div>;
    case 'Footer': return <div style={{ padding: '60px 40px', background: '#000', borderTop: '1px solid #111', textAlign: 'center' }}><div style={{ color: '#C6A75E', fontSize: 24, fontWeight: 900, marginBottom: 20 }}>TATITO</div><div style={{ color: '#444', fontSize: 11 }}>© 2024 TATITO DEVELOPERS. ALL RIGHTS RESERVED.</div></div>;
    default: return <div style={{ padding: 40, textAlign: 'center', color: '#666', background: '#0a0a0f', border: '1px dashed #222' }}>Preview for {type}</div>;
  }
}

function Tutorial({ onClose }: any) {
  const [step, setStep] = useState(0);
  const steps = [
    { title: 'Visual Designer', text: 'Welcome! This is where you build your production website. Every change here can be pushed live.', icon: '🏗️' },
    { title: 'Page Manager', text: 'Use the selector at the top-left to switch between different pages of your site.', icon: '📄' },
    { title: 'Add Segments', text: 'Pick a component from the Library at the bottom-left to add it to your page.', icon: '🧩' },
    { title: 'Live Editing', text: 'Select a block in the canvas to edit its text, images, and colors in the right panel.', icon: '✏️' },
    { title: 'Push Changes', text: 'When ready, click PUBLISH LIVE to update the real website instantly.', icon: '🚀' },
  ];
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.9)', backdropFilter: 'blur(10px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ width: 400, background: '#1a1a1e', border: '1px solid #C6A75E', borderRadius: 24, padding: 40, textAlign: 'center' }}>
        <div style={{ fontSize: 64, marginBottom: 20 }}>{steps[step].icon}</div>
        <h3 style={{ fontSize: 24, fontWeight: 800, marginBottom: 16 }}>{steps[step].title}</h3>
        <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.6, marginBottom: 40 }}>{steps[step].text}</p>
        <button onClick={() => step < 4 ? setStep(step+1) : onClose()} style={{ width: '100%', padding: 16, background: '#C6A75E', color: '#000', fontWeight: 900, border: 'none', borderRadius: 12, cursor: 'pointer' }}>{step < 4 ? 'CONTINUE' : 'START BUILDING'}</button>
      </div>
    </div>
  );
}
