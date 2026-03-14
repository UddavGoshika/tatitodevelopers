// registry/ComponentRegistry.ts
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { About } from '../components/About';
import { Projects } from '../components/Projects';
import { ProjectTabs } from '../components/ProjectTabs';
import { Amenities } from '../components/Amenities';
import { Gallery } from '../components/Gallery';
import { Testimonials } from '../components/Testimonials';
import { FAQ } from '../components/FAQ';
import { Contact } from '../components/Contact';
import { ProjectTeam } from '../components/ProjectTeam';
import { Footer } from '../components/Footer';
import { Developers as DeveloperTeam } from '../components/Developers';
import { ProjectExecution } from '../components/ProjectExecution';
import { Features } from '../components/Features';
import { PlotList } from '../components/PlotList';

export const ComponentRegistry: Record<string, React.FC<any>> = {
    // Basic Types
    Navbar: Navbar,
    Hero: Hero,
    HeroSection: Hero, // Alias for Hero
    About: About,
    AboutSection: About, // Alias for About
    
    // Core Modules
    Projects: Projects,
    ProjectsGrid: Projects,
    ProjectTabs: ProjectTabs,
    Amenities: Amenities,
    AmenitiesSection: Amenities,
    Gallery: Gallery,
    GalleryGrid: Gallery,
    Testimonials: Testimonials,
    FAQ: FAQ,
    FAQSection: FAQ,
    Contact: Contact,
    ContactSection: Contact,
    Footer: Footer,
    
    // Specialists
    DeveloperTeam: DeveloperTeam,
    ProjectTeam: ProjectTeam,
    ProjectExecution: ProjectExecution,
    Features: Features,
    PlotList: PlotList,
};
