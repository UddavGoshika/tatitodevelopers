import { useEffect, useState } from 'react';
import { api } from '../../utils/api';
import { useToast } from '../../context/ToastContext';
import type { FormConfig, FormField } from '../../types';

const genId = () => 'field_' + Math.random().toString(36).slice(2, 7);

const FIELD_TYPES = ['text', 'email', 'tel', 'textarea', 'select', 'date', 'number', 'checkbox'];

export default function FormsPanel() {
  const [forms, setForms] = useState<FormConfig[]>([]);
  const [activeForm, setActiveForm] = useState<FormConfig | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const toast = useToast();

  const load = async () => {
    setLoading(true);
    const data = await api.getForms();
    setForms(data);
    if (data.length > 0) setActiveForm(JSON.parse(JSON.stringify(data[0])));
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const save = async () => {
    if (!activeForm) return;
    setSaving(true);
    try {
      await api.updateForm(activeForm.formId, activeForm);
      toast('Form saved!');
      setDirty(false);
      load();
    } catch { toast('Failed to save', 'error'); }
    setSaving(false);
  };

  const updateForm = (updates: Partial<FormConfig>) => {
    if (!activeForm) return;
    setActiveForm({ ...activeForm, ...updates });
    setDirty(true);
  };

  const addField = () => {
    if (!activeForm) return;
    const field: FormField = { id: genId(), type: 'text', label: 'New Field', placeholder: '', required: false };
    updateForm({ fields: [...activeForm.fields, field] });
  };

  const updateField = (id: string, updates: Partial<FormField>) => {
    if (!activeForm) return;
    updateForm({ fields: activeForm.fields.map(f => f.id === id ? { ...f, ...updates } : f) });
  };

  const removeField = (id: string) => {
    if (!activeForm) return;
    updateForm({ fields: activeForm.fields.filter(f => f.id !== id) });
  };

  const moveField = (idx: number, dir: 'up' | 'down') => {
    if (!activeForm) return;
    const arr = [...activeForm.fields];
    const newIdx = dir === 'up' ? idx - 1 : idx + 1;
    if (newIdx < 0 || newIdx >= arr.length) return;
    [arr[idx], arr[newIdx]] = [arr[newIdx], arr[idx]];
    updateForm({ fields: arr });
  };

  const handleDragStart = (i: number) => setDragIdx(i);
  const handleDragOver = (e: React.DragEvent, i: number) => {
    e.preventDefault();
    if (dragIdx === null || dragIdx === i || !activeForm) return;
    const arr = [...activeForm.fields];
    const [moved] = arr.splice(dragIdx, 1);
    arr.splice(i, 0, moved);
    setDragIdx(i);
    updateForm({ fields: arr });
  };

  if (loading) return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '60vh' }}><div className="loader" /></div>;

  return (
    <div style={{ maxWidth: 1000, margin: '0 auto' }} className="animate-in">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 22, fontWeight: 800 }}>Form Builder</h1>
          <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 3 }}>Edit contact forms, book visit forms, and more.</p>
        </div>
        {dirty && (
          <button onClick={save} disabled={saving} style={{ padding: '10px 24px', background: 'var(--accent)', color: '#000', fontWeight: 700, fontFamily: 'var(--font-heading)', fontSize: 13, borderRadius: 'var(--radius-sm)' }}>
            {saving ? 'Saving...' : '↑ Save Form'}
          </button>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 20 }}>
        {/* Form List */}
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: 8, alignSelf: 'flex-start' }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', padding: '6px 8px 10px' }}>Forms</div>
          {forms.map(form => (
            <button key={form.formId} onClick={() => { setActiveForm(JSON.parse(JSON.stringify(form))); setDirty(false); }} style={{ width: '100%', padding: '10px 12px', borderRadius: 6, textAlign: 'left', background: activeForm?.formId === form.formId ? 'var(--accent-dim)' : 'transparent', border: activeForm?.formId === form.formId ? '1px solid rgba(232,201,122,0.2)' : '1px solid transparent', color: activeForm?.formId === form.formId ? 'var(--accent)' : 'var(--text-secondary)', fontSize: 12, fontWeight: 600, marginBottom: 2, transition: 'all 0.15s' }}>
              <div>{form.formName}</div>
              <div style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 400, marginTop: 2 }}>{form.fields.length} fields</div>
            </button>
          ))}
        </div>

        {/* Form Editor */}
        {activeForm && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* Form Settings */}
            <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: 20 }}>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 14, marginBottom: 14 }}>Form Settings</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                {[
                  { label: 'Form Name', k: 'formName' },
                  { label: 'Recipient Email', k: 'recipientEmail', type: 'email' },
                  { label: 'Success Message', k: 'successMessage' },
                ].map(({ label, k, type }) => (
                  <div key={k} style={k === 'successMessage' ? { gridColumn: '1/-1' } : {}}>
                    <label style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', display: 'block', marginBottom: 5 }}>{label}</label>
                    <input type={type || 'text'} value={(activeForm as any)[k] || ''} onChange={e => updateForm({ [k]: e.target.value } as any)} />
                  </div>
                ))}
              </div>
            </div>

            {/* Fields */}
            <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
              <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 14 }}>Form Fields ({activeForm.fields.length})</h3>
                <button onClick={addField} style={{ padding: '6px 16px', background: 'var(--accent)', color: '#000', fontWeight: 700, fontFamily: 'var(--font-heading)', fontSize: 12, borderRadius: 'var(--radius-sm)' }}>+ Add Field</button>
              </div>

              {activeForm.fields.length === 0 ? (
                <div style={{ padding: 40, textAlign: 'center', color: 'var(--text-muted)', fontSize: 13 }}>No fields yet. Click "Add Field" to start.</div>
              ) : (
                <div style={{ padding: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {activeForm.fields.map((field, i) => (
                    <div
                      key={field.id}
                      draggable
                      onDragStart={() => handleDragStart(i)}
                      onDragOver={e => handleDragOver(e, i)}
                      onDragEnd={() => setDragIdx(null)}
                      style={{ background: 'var(--bg-hover)', border: '1px solid var(--border)', borderRadius: 8, padding: 14, display: 'grid', gridTemplateColumns: '24px 120px 1fr 1fr 80px 70px auto', gap: 10, alignItems: 'center', cursor: 'grab' }}
                    >
                      <span style={{ color: 'var(--text-muted)', fontSize: 14, cursor: 'grab' }}>⋮⋮</span>
                      <select value={field.type} onChange={e => updateField(field.id, { type: e.target.value as any })} style={{ fontSize: 11 }}>
                        {FIELD_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                      <input value={field.label} onChange={e => updateField(field.id, { label: e.target.value })} placeholder="Label" style={{ fontSize: 12 }} />
                      <input value={field.placeholder || ''} onChange={e => updateField(field.id, { placeholder: e.target.value })} placeholder="Placeholder" style={{ fontSize: 12 }} />
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <input type="checkbox" checked={field.required} onChange={e => updateField(field.id, { required: e.target.checked })} style={{ width: 14, height: 14 }} />
                        <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Req.</span>
                      </div>
                      <div style={{ display: 'flex', gap: 4 }}>
                        <button onClick={() => moveField(i, 'up')} disabled={i === 0} style={{ padding: '2px 6px', fontSize: 11, background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 3, color: 'var(--text-muted)', opacity: i === 0 ? 0.3 : 1 }}>↑</button>
                        <button onClick={() => moveField(i, 'down')} disabled={i === activeForm.fields.length - 1} style={{ padding: '2px 6px', fontSize: 11, background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 3, color: 'var(--text-muted)', opacity: i === activeForm.fields.length - 1 ? 0.3 : 1 }}>↓</button>
                      </div>
                      <button onClick={() => removeField(field.id)} style={{ padding: '4px 8px', background: 'var(--danger-dim)', color: 'var(--danger)', border: '1px solid rgba(224,92,92,0.3)', borderRadius: 4, fontSize: 11, fontWeight: 600 }}>✕</button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Preview */}
            <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: 20 }}>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 14, marginBottom: 16 }}>Form Preview</h3>
              <div style={{ background: '#fff', borderRadius: 8, padding: 24 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                  {activeForm.fields.map(field => (
                    <div key={field.id} style={field.type === 'textarea' ? { gridColumn: '1/-1' } : {}}>
                      <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#333', marginBottom: 5 }}>
                        {field.label} {field.required && <span style={{ color: '#e05c5c' }}>*</span>}
                      </label>
                      {field.type === 'textarea' ? (
                        <textarea placeholder={field.placeholder} rows={3} style={{ background: '#f5f5f5', border: '1px solid #ddd', color: '#333', width: '100%', borderRadius: 4, padding: '8px 12px', fontSize: 13, resize: 'vertical' }} readOnly />
                      ) : field.type === 'select' ? (
                        <select style={{ background: '#f5f5f5', border: '1px solid #ddd', color: '#666', width: '100%', borderRadius: 4, padding: '8px 12px', fontSize: 13 }}>
                          <option>{field.placeholder || 'Select...'}</option>
                          {(field.options || []).map(o => <option key={o}>{o}</option>)}
                        </select>
                      ) : (
                        <input type={field.type} placeholder={field.placeholder} style={{ background: '#f5f5f5', border: '1px solid #ddd', color: '#333', borderRadius: 4, padding: '8px 12px', fontSize: 13, width: '100%' }} readOnly />
                      )}
                    </div>
                  ))}
                </div>
                <button style={{ marginTop: 16, padding: '10px 28px', background: '#1a1a2e', color: '#fff', fontWeight: 700, borderRadius: 4, fontSize: 14, cursor: 'default' }}>
                  Submit
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
