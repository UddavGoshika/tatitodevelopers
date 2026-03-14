const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Serve Frontend Static Files
app.use(express.static(path.join(__dirname, '../dist')));

// Using local JSON mock database for 100% stability and zero setup
console.log('Using robust local JSON mock database...');

const pageRoutes = require('./routes/pageRoutes');
const sectionRoutes = require('./routes/sectionRoutes');
const settingRoutes = require('./routes/settingRoutes');
const mediaRoutes = require('./routes/mediaRoutes');
const authRoutes = require('./routes/authRoutes');
const locationRoutes = require('./routes/locationRoutes');
const invoiceRoutes = require('./routes/invoiceRoutes');
const emailRoutes = require('./routes/emailRoutes');

app.use('/api/pages', pageRoutes);
app.use('/api/pages/:pageId/sections', sectionRoutes);
app.use('/api/settings', settingRoutes);
app.use('/api/media', mediaRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/location', locationRoutes);
app.use('/api/invoices', invoiceRoutes);
app.use('/api/email', emailRoutes);

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', database: 'mock (stabilized)' });
});

// SPA Frontend Routing - Must be AFTER API routes
app.use((req, res) => {
    res.sendFile(path.join(__dirname, '../dist/index.html'));
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
