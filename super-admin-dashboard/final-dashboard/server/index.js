import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 4000;

// ─── Middleware ───────────────────────────────────────────────
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ─── MongoDB Connection ───────────────────────────────────────
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/super_admin_db';

mongoose.connect(MONGODB_URI)
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.error('❌ MongoDB Error:', err));

// ─── Schemas ──────────────────────────────────────────────────

// Page Schema
const componentSchema = new mongoose.Schema({
  id: String,
  type: String,
  label: String,
  visible: { type: Boolean, default: true },
  order: Number,
  props: mongoose.Schema.Types.Mixed,
}, { _id: false });

const pageSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  metaTitle: String,
  metaDescription: String,
  visible: { type: Boolean, default: true },
  order: { type: Number, default: 0 },
  components: [componentSchema],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

// Site Settings Schema
const siteSettingsSchema = new mongoose.Schema({
  siteName: { type: String, default: 'My Website' },
  logo: String,
  favicon: String,
  primaryColor: { type: String, default: '#1a1a2e' },
  secondaryColor: { type: String, default: '#e8c97a' },
  accentColor: { type: String, default: '#c0392b' },
  fontHeading: { type: String, default: 'Syne' },
  fontBody: { type: String, default: 'DM Sans' },
  contactEmail: String,
  phone: String,
  address: String,
  socialLinks: mongoose.Schema.Types.Mixed,
  navbarLinks: [mongoose.Schema.Types.Mixed],
  footerContent: mongoose.Schema.Types.Mixed,
  updatedAt: { type: Date, default: Date.now },
}, { timestamps: true });

// Media Schema
const mediaSchema = new mongoose.Schema({
  filename: String,
  originalName: String,
  url: String,
  type: String,
  size: Number,
  uploadedAt: { type: Date, default: Date.now },
});

// Form Schema
const formSchema = new mongoose.Schema({
  formId: { type: String, unique: true },
  formName: String,
  fields: [mongoose.Schema.Types.Mixed],
  recipientEmail: String,
  successMessage: String,
  updatedAt: { type: Date, default: Date.now },
});

// Form Submission Schema
const submissionSchema = new mongoose.Schema({
  formId: String,
  data: mongoose.Schema.Types.Mixed,
  submittedAt: { type: Date, default: Date.now },
  read: { type: Boolean, default: false },
});

const Page = mongoose.model('Page', pageSchema);
const SiteSettings = mongoose.model('SiteSettings', siteSettingsSchema);
const Media = mongoose.model('Media', mediaSchema);
const Form = mongoose.model('Form', formSchema);
const Submission = mongoose.model('Submission', submissionSchema);

// ─── File Upload Setup ────────────────────────────────────────
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadsDir),
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, unique + path.extname(file.originalname));
  },
});
const upload = multer({ storage, limits: { fileSize: 50 * 1024 * 1024 } });

// ─── PAGES API ───────────────────────────────────────────────
app.get('/api/pages', async (req, res) => {
  try {
    const pages = await Page.find().sort({ order: 1 });
    res.json({ success: true, data: pages });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/pages/:id', async (req, res) => {
  try {
    const page = await Page.findOne({ id: req.params.id });
    if (!page) return res.status(404).json({ success: false, error: 'Page not found' });
    res.json({ success: true, data: page });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/pages', async (req, res) => {
  try {
    const count = await Page.countDocuments();
    const page = new Page({ ...req.body, order: count });
    await page.save();
    res.json({ success: true, data: page });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.put('/api/pages/:id', async (req, res) => {
  try {
    const page = await Page.findOneAndUpdate(
      { id: req.params.id },
      { ...req.body, updatedAt: new Date() },
      { new: true }
    );
    res.json({ success: true, data: page });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.delete('/api/pages/:id', async (req, res) => {
  try {
    await Page.findOneAndDelete({ id: req.params.id });
    res.json({ success: true, message: 'Page deleted' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.put('/api/pages/reorder/bulk', async (req, res) => {
  try {
    const { pages } = req.body;
    await Promise.all(pages.map((p, i) => Page.findOneAndUpdate({ id: p.id }, { order: i })));
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ─── SITE SETTINGS API ───────────────────────────────────────
app.get('/api/settings', async (req, res) => {
  try {
    let settings = await SiteSettings.findOne();
    if (!settings) settings = await SiteSettings.create({});
    res.json({ success: true, data: settings });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.put('/api/settings', async (req, res) => {
  try {
    let settings = await SiteSettings.findOne();
    if (!settings) {
      settings = new SiteSettings(req.body);
    } else {
      Object.assign(settings, req.body, { updatedAt: new Date() });
    }
    await settings.save();
    res.json({ success: true, data: settings });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ─── MEDIA API ───────────────────────────────────────────────
app.get('/api/media', async (req, res) => {
  try {
    const media = await Media.find().sort({ uploadedAt: -1 });
    res.json({ success: true, data: media });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/media/upload', upload.array('files', 20), async (req, res) => {
  try {
    const files = req.files;
    const saved = await Promise.all(files.map(file => {
      const media = new Media({
        filename: file.filename,
        originalName: file.originalname,
        url: `/uploads/${file.filename}`,
        type: file.mimetype,
        size: file.size,
      });
      return media.save();
    }));
    res.json({ success: true, data: saved });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.delete('/api/media/:id', async (req, res) => {
  try {
    const media = await Media.findByIdAndDelete(req.params.id);
    if (media) {
      const filePath = path.join(uploadsDir, media.filename);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ─── FORMS API ───────────────────────────────────────────────
app.get('/api/forms', async (req, res) => {
  try {
    const forms = await Form.find();
    res.json({ success: true, data: forms });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.put('/api/forms/:formId', async (req, res) => {
  try {
    const form = await Form.findOneAndUpdate(
      { formId: req.params.formId },
      { ...req.body, updatedAt: new Date() },
      { new: true, upsert: true }
    );
    res.json({ success: true, data: form });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ─── SUBMISSIONS API ─────────────────────────────────────────
app.get('/api/submissions', async (req, res) => {
  try {
    const submissions = await Submission.find().sort({ submittedAt: -1 });
    res.json({ success: true, data: submissions });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/submissions', async (req, res) => {
  try {
    const sub = new Submission(req.body);
    await sub.save();
    res.json({ success: true, data: sub });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.put('/api/submissions/:id/read', async (req, res) => {
  try {
    await Submission.findByIdAndUpdate(req.params.id, { read: true });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ─── EXPORT API ──────────────────────────────────────────────
app.get('/api/export', async (req, res) => {
  try {
    const pages = await Page.find();
    const settings = await SiteSettings.findOne();
    const forms = await Form.find();
    const exportData = { pages, settings, forms, exportedAt: new Date() };
    res.setHeader('Content-Disposition', 'attachment; filename=site-export.json');
    res.setHeader('Content-Type', 'application/json');
    res.send(JSON.stringify(exportData, null, 2));
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/import', async (req, res) => {
  try {
    const { pages, settings, forms } = req.body;
    if (pages) {
      await Page.deleteMany({});
      await Page.insertMany(pages);
    }
    if (settings) await SiteSettings.findOneAndUpdate({}, settings, { upsert: true });
    if (forms) {
      await Form.deleteMany({});
      await Form.insertMany(forms);
    }
    res.json({ success: true, message: 'Import successful' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ─── Dashboard Stats ─────────────────────────────────────────
app.get('/api/stats', async (req, res) => {
  try {
    const [pages, submissions, media, unread] = await Promise.all([
      Page.countDocuments(),
      Submission.countDocuments(),
      Media.countDocuments(),
      Submission.countDocuments({ read: false }),
    ]);
    res.json({ success: true, data: { pages, submissions, media, unread } });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ─── Seed Default Data ───────────────────────────────────────
async function seedDefaultData() {
  const count = await Page.countDocuments();
  if (count === 0) {
    const defaultPages = [
      {
        id: 'home', title: 'Home', slug: '/', order: 0, visible: true,
        metaTitle: 'Home - Premium Real Estate',
        components: [
          { id: 'hero-1', type: 'HeroSection', label: 'Hero Banner', visible: true, order: 0, props: { heading: 'Secure Your Legacy', subheading: 'Premium Real Estate Solutions', ctaText: 'Contact Now' } },
          { id: 'projects-1', type: 'ProjectsGrid', label: 'Our Projects', visible: true, order: 1, props: { heading: 'Signature Projects' } },
          { id: 'about-1', type: 'AboutSection', label: 'About Us', visible: true, order: 2, props: { heading: 'About Tatito' } },
          { id: 'gallery-1', type: 'GalleryGrid', label: 'Gallery', visible: true, order: 3, props: { heading: 'Project Gallery' } },
          { id: 'testimonials-1', type: 'Testimonials', label: 'Testimonials', visible: true, order: 4, props: { heading: 'Client Experiences' } },
          { id: 'faq-1', type: 'FAQSection', label: 'FAQ', visible: true, order: 5, props: { heading: 'Frequently Asked Questions' } },
          { id: 'contact-1', type: 'ContactSection', label: 'Contact', visible: true, order: 6, props: { heading: 'Get In Touch' } },
        ]
      },
      { id: 'about', title: 'About', slug: '/about', order: 1, visible: true, metaTitle: 'About Us', components: [{ id: 'about-hero', type: 'HeroSection', label: 'About Hero', visible: true, order: 0, props: { heading: 'Our Journey' } }] },
      { id: 'projects', title: 'Projects', slug: '/projects', order: 2, visible: true, metaTitle: 'Our Projects', components: [{ id: 'proj-1', type: 'ProjectsGrid', label: 'Projects Grid', visible: true, order: 0, props: { heading: 'All Developments' } }] },
      { id: 'interiors', title: 'Interiors', slug: '/interiors', order: 3, visible: true, metaTitle: 'Interiors', components: [] },
      { id: 'invest', title: 'Invest', slug: '/invest', order: 4, visible: true, metaTitle: 'Invest With Us', components: [] },
      { id: 'contact', title: 'Contact', slug: '/contact', order: 5, visible: true, metaTitle: 'Contact Us', components: [{ id: 'contact-page-1', type: 'ContactSection', label: 'Contact Form', visible: true, order: 0, props: { heading: 'Consultation' } }] },
    ];
    await Page.insertMany(defaultPages);
    console.log('✅ Default pages seeded');
  }
  const settingsCount = await SiteSettings.countDocuments();
  if (settingsCount === 0) {
    await SiteSettings.create({ siteName: 'Real Estate Co.', primaryColor: '#1a1a2e', secondaryColor: '#e8c97a' });
    console.log('✅ Default settings seeded');
  }
  const formCount = await Form.countDocuments();
  if (formCount === 0) {
    await Form.insertMany([
      { formId: 'contact-form', formName: 'Contact Form', recipientEmail: 'info@realestate.com', successMessage: 'Thank you! We\'ll be in touch.', fields: [{ id: 'f1', type: 'text', label: 'Full Name', placeholder: 'Your Name', required: true }, { id: 'f2', type: 'email', label: 'Email', placeholder: 'your@email.com', required: true }, { id: 'f3', type: 'tel', label: 'Phone', placeholder: '+91 99999 99999', required: false }, { id: 'f4', type: 'textarea', label: 'Message', placeholder: 'Your message...', required: true }] },
      { formId: 'site-visit', formName: 'Book Site Visit', recipientEmail: 'visits@realestate.com', successMessage: 'Site visit booked!', fields: [{ id: 'v1', type: 'text', label: 'Name', placeholder: 'Your Name', required: true }, { id: 'v2', type: 'tel', label: 'Phone', placeholder: 'Phone Number', required: true }, { id: 'v3', type: 'date', label: 'Preferred Date', required: true }, { id: 'v4', type: 'select', label: 'Project', options: ['Astra Valley', 'Goutam Valley', 'Other'], required: true }] },
    ]);
    console.log('✅ Default forms seeded');
  }
}

// ─── Start ────────────────────────────────────────────────────
app.listen(PORT, async () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  await seedDefaultData();
});
