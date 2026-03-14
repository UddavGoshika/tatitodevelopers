import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import Overview from '../components/panels/Overview';
import PagesPanel from '../components/panels/PagesPanel';
import BuilderPanel from '../components/panels/BuilderPanel';
import MediaPanel from '../components/panels/MediaPanel';
import FormsPanel from '../components/panels/FormsPanel';
import SettingsPanel from '../components/panels/SettingsPanel';
import SubmissionsPanel from '../components/panels/SubmissionsPanel';
import SEOPanel from '../components/panels/SEOPanel';
import type { ActivePanel } from '../types';

export default function AdminDashboard() {
  const [active, setActive] = useState<ActivePanel | 'overview'>('overview');
  const [selectedPageId, setSelectedPageId] = useState<string | null>(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem('admin_auth')) navigate('/login');
  }, []);

  const handlePageEdit = (pageId: string) => {
    setSelectedPageId(pageId);
    setActive('builder');
  };

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', background: 'var(--bg-base)' }}>
      <Sidebar
        active={active}
        setActive={(p) => { setActive(p as any); if (p !== 'builder') setSelectedPageId(null); }}
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
      />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0 }}>
        <Topbar
          active={active}
          sidebarCollapsed={sidebarCollapsed}
          setSidebarCollapsed={setSidebarCollapsed}
        />
        <main style={{ flex: 1, overflow: 'auto', padding: 24 }} className="animate-in">
          {active === 'overview' && <Overview onEditPage={handlePageEdit} />}
          {active === 'pages' && <PagesPanel onEditPage={handlePageEdit} />}
          {active === 'builder' && <BuilderPanel pageId={selectedPageId} onBack={() => setActive('pages')} />}
          {active === 'media' && <MediaPanel />}
          {active === 'forms' && <FormsPanel />}
          {active === 'submissions' && <SubmissionsPanel />}
          {active === 'settings' && <SettingsPanel />}
          {active === 'seo' && <SEOPanel />}
        </main>
      </div>
    </div>
  );
}
