const express = require('express');
const router = express.Router();
const { Page } = require('../mockDb');

// Get all pages
router.get('/', async (req, res) => {
    try {
        const pages = await Page.find().sort({ createdAt: -1 });
        res.json(pages);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Create page
router.post('/', async (req, res) => {
    try {
        const saved = await Page.create(req.body);
        res.status(201).json(saved);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Update page
router.put('/:id', async (req, res) => {
    try {
        const updated = await Page.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updated);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Delete page
router.delete('/:id', async (req, res) => {
    try {
        await Page.findByIdAndDelete(req.params.id);
        res.json({ message: 'Page deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Seed defaults
router.post('/factory/seed', async (req, res) => {
    try {
        const { Section, Setting } = require('../mockDb');
        await Page.deleteMany({});
        await Section.deleteMany({});
        
        const home = await Page.create({ title: 'Home', slug: 'home', status: 'published' });
        await Section.create({
            pageId: home._id, type: 'Hero', sortOrder: 0,
            content: { 
                title: 'Live the Astra Lifestyle', 
                subtitle: 'Ultimate luxury in the heart of nature.',
                backgroundImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200',
                styles: { paddingTop: 120, paddingBottom: 120, textAlign: 'center', bgColor: '#0B0B0D', textColor: '#FFFFFF', accentColor: '#C6A75E' }
            }
        });
        
        const astra = await Page.create({ title: 'Astra Valley', slug: 'astra-valley', status: 'published' });
        await Section.create({
            pageId: astra._id, type: 'Hero', sortOrder: 0,
            content: { title: 'Astra Valley', subtitle: 'The Future of Living', styles: { bgColor: '#0B0B0D' } }
        });
        await Section.create({
            pageId: astra._id, type: 'Features', sortOrder: 1,
            content: { heading: 'Premium Amenities', description: 'World class facilities.' }
        });

        await Page.create({ title: 'Open Plots', slug: 'open-plots', status: 'published' });
        await Page.create({ title: 'About Us', slug: 'about', status: 'published' });
        await Page.create({ title: 'Properties', slug: 'properties', status: 'published' });
        
        res.json({ message: 'Database reset to factory defaults' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
