const express = require('express');
const router = express.Router();
const { createShortUrl } = require('../controllers/urlController');

// Defines the endpoint for creating a short URL.
// The full path will be /api/urls, as defined in index.js.
router.post('/', createShortUrl);

module.exports = router;
