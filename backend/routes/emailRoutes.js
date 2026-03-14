const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');

router.post('/send-email', async (req, res) => {
    const { formId, data } = req.body;

    console.log(`Received email request for form: ${formId}`);

    // Validate data
    if (!data || !data.email) {
        return res.status(400).json({ success: false, message: 'Missing required data' });
    }

    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });

    let subject = '';
    let emailBody = '';

    if (formId === 'site-visit') {
        subject = `New Site Visit Request - ${data.projectName || 'Premium Development'}`;
        emailBody = `
NEW SITE VISIT REQUEST
----------------------
Project: ${data.projectName || 'Not specified'}
First Name: ${data.firstName}
Last Name: ${data.lastName}
Email: ${data.email}
Phone: ${data.phone}
Residential Address: ${data.residentialAddress || 'Not specified'}
Property Type: ${data.propertyType || 'Not specified'}
Target Location: ${data.propertyPlace || 'Not specified'}
Specific Requirements: ${data.specifications || 'None'}
        `.trim();
    } else {
        subject = `New Contact Enquiry from ${data.firstName} ${data.lastName}`;
        emailBody = `
NEW CONTACT ENQUIRY
-------------------
Name: ${data.firstName} ${data.lastName}
Email: ${data.email}
Phone: ${data.phone}
Address: ${data.address || 'Not specified'}
Looking for: ${data.propertyType || 'Not specified'}
Specific Project: ${data.projectName || 'Not specified'}
Message: ${data.query || 'No message provided'}
        `.trim();
    }

    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: process.env.RECIPIENT_EMAIL,
        subject: subject,
        text: emailBody
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log('Email sent successfully');
        res.status(200).json({ success: true, message: 'Email sent successfully' });
    } catch (error) {
        console.error('Error sending email:', error);
        res.status(500).json({ success: false, message: 'Failed to send email', error: error.message });
    }
});

module.exports = router;
