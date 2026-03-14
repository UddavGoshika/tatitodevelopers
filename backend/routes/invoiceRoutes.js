const express = require('express');
const router = express.Router();
const { Invoice } = require('../mockDb');
const nodemailer = require('nodemailer');

// GET all invoices (History)
router.get('/', async (req, res) => {
    try {
        const invoices = await Invoice.find({});
        res.json(invoices);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET latest invoice info for auto-increment
router.get('/latest', async (req, res) => {
    try {
        const invoices = await Invoice.find({});
        if (invoices.length === 0) {
            return res.json({ lastNumber: 'TP-1000' });
        }

        // Sort by invoiceNo or createdAt. Since mock find is limited, we'll sort manually.
        const sorted = [...invoices].sort((a, b) => {
            const numA = parseInt(a.invoiceNo.split('-')[1]);
            const numB = parseInt(b.invoiceNo.split('-')[1]);
            return numB - numA; // Descending
        });

        res.json({ lastNumber: sorted[0].invoiceNo });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// POST new invoice (Save and Email)
router.post('/', async (req, res) => {
    try {
        const invoiceData = req.body;

        // 1. Save to DB
        const newInvoice = await Invoice.create(invoiceData);

        // 2. Send Email
        // Note: For production, you'd use environment variables for credentials.
        // We'll set up a basic transporter. The user requested sending to tatitoprojects@gmail.com

        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER || 'your-email@gmail.com', // Need these in .env
                pass: process.env.EMAIL_PASS || 'your-app-password'
            }
        });

        const mailOptions = {
            from: process.env.EMAIL_USER || 'your-email@gmail.com',
            to: 'tatitoprojects@gmail.com',
            subject: `New Invoice Generated: ${invoiceData.invoiceNo}`,
            text: `A new invoice has been generated for ${invoiceData.buyerName}.\nTotal Amount: ${invoiceData.totalAmount}\nDate: ${invoiceData.transactionDate}`,
            // You could also attach the base64 PDF if sent from frontend
            attachments: invoiceData.pdfBase64 ? [
                {
                    filename: `Invoice_${invoiceData.invoiceNo}.pdf`,
                    content: invoiceData.pdfBase64.split('base64,')[1],
                    encoding: 'base64'
                }
            ] : []
        };

        // Attempt to send email but don't crash if it fails (likely due to no credentials)
        try {
            await transporter.sendMail(mailOptions);
            console.log('Email sent successfully');
        } catch (mailError) {
            console.error('Email failed (probably no credentials in .env):', mailError.message);
        }

        res.status(201).json(newInvoice);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Generic Send Email Route
router.post('/send-email', async (req, res) => {
    try {
        const { to, subject, text, html } = req.body;

        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        });

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: to || 'tatitoprojects@gmail.com',
            subject: subject || 'New Notification from Tatito Projects',
            text: text,
            html: html
        };

        try {
            await transporter.sendMail(mailOptions);
            res.json({ success: true, message: 'Email sent successfully' });
        } catch (mailError) {
            console.error('Mail sending error:', mailError);
            res.status(500).json({ success: false, message: 'Mail server error', details: mailError.message });
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;
