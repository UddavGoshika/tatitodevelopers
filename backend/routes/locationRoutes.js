const express = require('express');
const router = express.Router();
const pincode = require('@devzoy/indian-pincode');

/**
 * @route GET /api/location/pincode/:code
 * @desc Get details for a pincode
 */
router.get('/pincode/:code', async (req, res) => {
    try {
        const { code } = req.params;
        const details = await pincode.lookup(code);
        if (details.length > 0) {
            res.json({ success: true, data: details[0] });
        } else {
            res.json({ success: false, message: 'Pincode not found' });
        }
    } catch (error) {
        console.error('Pincode lookup error:', error);
        res.status(500).json({ success: false, message: 'Error looking up pincode' });
    }
});

/**
 * @route GET /api/location/pincode/search/:query
 * @desc Search pincodes (optional)
 */
// This library doesn't easily support search across all pincodes efficiently without reading all files.
// But we can support lookup.

module.exports = router;
