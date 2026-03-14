export interface ComponentDef {
  id: string;
  type: string;
  label: string;
  visible: boolean;
  order: number;
  props: Record<string, any>;
}

export interface Page {
  _id?: string;
  id: string;
  title: string;
  slug: string;
  metaTitle?: string;
  metaDescription?: string;
  visible: boolean;
  order: number;
  components: ComponentDef[];
  createdAt?: string;
  updatedAt?: string;
}

export interface SiteSettings {
  _id?: string;
  siteName: string;
  logo?: string;
  favicon?: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  fontHeading: string;
  fontBody: string;
  contactEmail?: string;
  phone?: string;
  address?: string;
  socialLinks?: {
    facebook?: string;
    instagram?: string;
    twitter?: string;
    linkedin?: string;
    youtube?: string;
    whatsapp?: string;
  };
  navbarLinks?: NavLink[];
  footerContent?: Record<string, any>;
}

export interface NavLink {
  id: string;
  label: string;
  href: string;
  order: number;
}

export interface MediaItem {
  _id: string;
  filename: string;
  originalName: string;
  url: string;
  type: string;
  size: number;
  uploadedAt: string;
}

export interface FormField {
  id: string;
  type: 'text' | 'email' | 'tel' | 'textarea' | 'select' | 'date' | 'number' | 'checkbox';
  label: string;
  placeholder?: string;
  required: boolean;
  options?: string[];
}

export interface FormConfig {
  _id?: string;
  formId: string;
  formName: string;
  fields: FormField[];
  recipientEmail: string;
  successMessage: string;
}

export interface Submission {
  _id: string;
  formId: string;
  data: Record<string, any>;
  submittedAt: string;
  read: boolean;
}

export interface Stats {
  pages: number;
  submissions: number;
  media: number;
  unread: number;
}

export type Toast = {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
};

export type ActivePanel = 'pages' | 'builder' | 'media' | 'forms' | 'settings' | 'submissions' | 'seo';

export const COMPONENT_REGISTRY: Record<string, { label: string; icon: string; defaultProps: Record<string, any> }> = {
  HeroSection: {
    label: 'Hero Section',
    icon: '🏠',
    defaultProps: { heading: 'Your Heading Here', subheading: 'Subheading text', ctaText: 'Get Started', bgColor: '#1a1a2e', textColor: '#ffffff', bgImage: '', paddingTop: 100, paddingBottom: 100, btnSize: 'md', btnRadius: 4 }
  },
  AboutSection: {
    label: 'About Section',
    icon: '📋',
    defaultProps: { heading: 'About Us', body: 'Write about your company here...', bgColor: '#ffffff', textColor: '#1a1a2e', image: '', paddingTop: 60, paddingBottom: 60 }
  },
  ProjectsGrid: {
    label: 'Projects Grid',
    icon: '🏗️',
    defaultProps: { heading: 'Our Projects', columns: 3, showFilters: true, paddingTop: 60, paddingBottom: 60 }
  },
  ProjectTabs: {
    label: 'Project Tabs',
    icon: '📁',
    defaultProps: { heading: 'Project Details', tabs: ['Overview', 'Amenities', 'Gallery', 'Location'], paddingTop: 40, paddingBottom: 40 }
  },
  Gallery: {
    label: 'Gallery',
    icon: '🖼️',
    defaultProps: { heading: 'Gallery', layout: 'masonry', columns: 3, paddingTop: 60, paddingBottom: 60 }
  },
  Testimonials: {
    label: 'Testimonials',
    icon: '💬',
    defaultProps: { heading: 'What Clients Say', layout: 'carousel', paddingTop: 60, paddingBottom: 60 }
  },
  FAQ: {
    label: 'FAQ',
    icon: '❓',
    defaultProps: { heading: 'Frequently Asked Questions', items: [], paddingTop: 40, paddingBottom: 40 }
  },
  ContactSection: {
    label: 'Contact Section',
    icon: '📧',
    defaultProps: { heading: 'Contact Us', email: '', phone: '', address: '', formId: 'contact-form', paddingTop: 80, paddingBottom: 80 }
  },
  StatsSection: {
    label: 'Stats / Numbers',
    icon: '📊',
    defaultProps: { heading: 'Our Numbers', stats: [{ label: 'Projects', value: '50+' }, { label: 'Years', value: '10+' }, { label: 'Clients', value: '500+' }], paddingTop: 60, paddingBottom: 60 }
  },
  CTABanner: {
    label: 'CTA Banner',
    icon: '📣',
    defaultProps: { heading: 'Ready to Get Started?', ctaText: 'Contact Us', bgColor: '#1a1a2e', btnSize: 'md', btnRadius: 4 }
  },
  TextBlock: {
    label: 'Text Block',
    icon: '📝',
    defaultProps: { content: 'Add your text here...', align: 'left', bgColor: '#ffffff', paddingTop: 40, paddingBottom: 40 }
  },
  Navbar: {
    label: 'Navbar',
    icon: '🔝',
    defaultProps: { transparent: true, sticky: true }
  },
  Footer: {
    label: 'Footer',
    icon: '🔚',
    defaultProps: { showSocials: true, showNewsletter: true }
  },
  DeveloperTeam: {
    label: 'Developer Team',
    icon: '👥',
    defaultProps: { heading: 'Our Team' }
  },
  FloatingCTA: {
    label: 'Floating CTA',
    icon: '📞',
    defaultProps: { phone: '', whatsapp: '', showBookVisit: true }
  },
  Spacer: {
    label: 'Spacer',
    icon: '↕️',
    defaultProps: { height: 80 }
  },
  ImageBlock: {
    label: 'Image Block',
    icon: '🖼️',
    defaultProps: { src: '', alt: 'Image', fullWidth: true }
  },
};
