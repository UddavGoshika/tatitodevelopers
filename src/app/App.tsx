import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Developers } from './components/Developers';
import { Gallery } from './components/Gallery';
import { Testimonials } from './components/Testimonials';
import { FAQ } from './components/FAQ';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import ProjectDetail from './pages/ProjectDetail';
import CategoryDetail from './pages/CategoryDetail';
import AboutPage from './pages/AboutPage';
import InvestPage from './pages/InvestPage';
import RealEstatePage from './pages/RealEstatePage';
import OpenPlotsPage from './pages/OpenPlotsPage';
import InteriorsPage from './pages/InteriorsPage';
import { PrivacyPolicy, CookiePolicy, FraudAlert, TermsConditions, ThirdPartyTerms, Disclaimer, SummonsNotices, Grievances } from './pages/LegalPages';
import Invoice from './pages/Invoice';


import { LuxuryDivider } from './components/ui/luxury-divider';
import { FloatingActions } from './components/ui/FloatingActions';
import { SiteSettingsProvider } from './context/SiteSettingsContext';
import { DynamicPage } from './components/DynamicPage';

function Home() {
  return (
    <>
      <Hero />
      <LuxuryDivider />
      <Projects />
      <LuxuryDivider />
      <About />
      <LuxuryDivider />
      <Developers />
      <LuxuryDivider />
      <Gallery />
      <LuxuryDivider />
      <Testimonials />
      <LuxuryDivider />
      <FAQ />
      <LuxuryDivider />
      <Contact />
    </>
  );
}

import AdminDashboard from './admin/AdminDashboard';

const PublicLayout = () => {
  const location = useLocation();
  const isInvoicePage = location.pathname === '/invoice';

  return (
    <div className="bg-[#0B0B0D] text-[#F5F5F5] min-h-screen relative overflow-x-hidden selection:bg-[#C6A75E] selection:text-black" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      {/* ... previous background system ... */}
      <div className="fixed inset-0 pointer-events-none z-[0] opacity-[0.02]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M10 10L10 90M10 10L90 10' stroke='%23C6A75E' stroke-width='0.5' fill='none'/%3E%3C/svg%3E")`,
      }} />

      <div className="fixed inset-0 pointer-events-none z-[0]">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-[radial-gradient(circle,rgba(198,167,94,0.06)_0%,transparent_70%)]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-[radial-gradient(circle,rgba(198,167,94,0.06)_0%,transparent_70%)]" />
      </div>

      <div className="fixed inset-0 pointer-events-none z-[1] opacity-[0.012]" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/black-linen.png")' }} />

      <div className="fixed inset-0 pointer-events-none z-[1] opacity-[0.07] overflow-hidden">
        <svg className="absolute w-full h-full" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M-200 800C100 600 500 900 800 500C1100 100 1500 600 1800 300" stroke="#C6A75E" strokeWidth="0.5" />
          <path d="M-300 500C0 300 400 700 700 300C1000 -100 1400 400 1700 100" stroke="#C6A75E" strokeWidth="0.5" />
          <path d="M-100 1000C200 800 600 1100 900 700C1200 300 1600 800 1900 500" stroke="#C6A75E" strokeWidth="0.5" />
          <circle cx="1400" cy="100" r="600" stroke="#C6A75E" strokeWidth="0.2" />
          <circle cx="40" cy="850" r="400" stroke="#C6A75E" strokeWidth="0.2" />
        </svg>
      </div>

      <div className="relative z-[2] pt-0">
        {!isInvoicePage && <Navbar />}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/project/:id" element={<ProjectDetail />} />
          <Route path="/category/:type" element={<CategoryDetail />} />
          <Route path="/invest" element={<InvestPage />} />
          <Route path="/real-estate" element={<RealEstatePage />} />
          <Route path="/open-plots" element={<OpenPlotsPage />} />
          <Route path="/interiors" element={<InteriorsPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/cookie-policy" element={<CookiePolicy />} />
          <Route path="/fraud-alert" element={<FraudAlert />} />
          <Route path="/terms-conditions" element={<TermsConditions />} />
          <Route path="/thirdpartytas" element={<ThirdPartyTerms />} />
          <Route path="/disclaimer" element={<Disclaimer />} />
          <Route path="/summons" element={<SummonsNotices />} />
          <Route path="/grievances" element={<Grievances />} />
          <Route path="/invoice" element={<Invoice />} />
          <Route path="/p/:slug" element={<DynamicPage />} />
        </Routes>
        {!isInvoicePage && <Footer />}
        {!isInvoicePage && <FloatingActions />}
      </div>
    </div>
  );
};

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    });
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <SiteSettingsProvider>
      <Router>
        <ScrollToTop />
        <Routes>
          <Route path="/admin/*" element={<AdminDashboard />} />
          <Route path="/*" element={<PublicLayout />} />
        </Routes>
      </Router>
    </SiteSettingsProvider>
  );
}
