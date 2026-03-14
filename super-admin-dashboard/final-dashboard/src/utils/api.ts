const BASE = '/api';

async function req<T>(url: string, opts?: RequestInit): Promise<T> {
  const res = await fetch(BASE + url, {
    headers: { 'Content-Type': 'application/json' },
    ...opts,
  });
  if (!res.ok) {
    const error = await res.json().catch(() => ({}));
    throw new Error(error.error || 'Request failed');
  }
  return await res.json();
}


export const api = {
  // Pages
  getPages: () => req<any[]>('/pages'),
  getPage: (id: string) => req<any>(`/pages/${id}`),
  createPage: (data: any) => req<any>('/pages', { method: 'POST', body: JSON.stringify(data) }),
  updatePage: (id: string, data: any) => req<any>(`/pages/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deletePage: (id: string) => req<any>(`/pages/${id}`, { method: 'DELETE' }),
  reorderPages: (pages: any[]) => req<any>('/pages/reorder/bulk', { method: 'PUT', body: JSON.stringify({ pages }) }),

  // Sections
  getSections: (pageId: string) => req<any[]>(`/pages/${pageId}/sections`),
  createSection: (pageId: string, data: any) => req<any>(`/pages/${pageId}/sections`, { method: 'POST', body: JSON.stringify(data) }),
  updateSection: (pageId: string, sectionId: string, data: any) => req<any>(`/pages/${pageId}/sections/${sectionId}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteSection: (pageId: string, sectionId: string) => req<any>(`/pages/${pageId}/sections/${sectionId}`, { method: 'DELETE' }),

  // Settings
  getSettings: () => req<any>('/settings'),
  updateSettings: (data: any) => req<any>('/settings', { method: 'PUT', body: JSON.stringify(data) }),

  // Media
  getMedia: () => req<any[]>('/media'),
  deleteMedia: (id: string) => req<any>(`/media/${id}`, { method: 'DELETE' }),
  uploadMedia: async (files: FileList) => {
    const fd = new FormData();
    Array.from(files).forEach(f => fd.append('files', f));
    const res = await fetch(BASE + '/media/upload', { method: 'POST', body: fd });
    const json = await res.json();
    if (!json.success) throw new Error(json.error);
    return json.data;
  },

  // Forms
  getForms: () => req<any[]>('/forms'),
  updateForm: (formId: string, data: any) => req<any>(`/forms/${formId}`, { method: 'PUT', body: JSON.stringify(data) }),

  // Submissions
  getSubmissions: () => req<any[]>('/submissions'),
  markRead: (id: string) => req<any>(`/submissions/${id}/read`, { method: 'PUT' }),

  // Stats
  getStats: () => req<any>('/stats'),

  // Export
  exportSite: () => window.open(BASE + '/export', '_blank'),
};
