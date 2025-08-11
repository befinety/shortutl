const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

const urlRoutes = require('./src/routes/urls');
const { getOriginalUrl } = require('./src/controllers/urlController');

// Middleware to parse JSON bodies. This is needed to read `req.body`.
app.use(express.json());

// Serve static files (HTML, CSS, JS) from the 'public' directory
app.use(express.static('public'));

// All routes for handling URL operations will be prefixed with /api/urls
app.use('/api/urls', urlRoutes);

// The redirect handler must be one of the last routes defined.
app.get('/:shortCode', getOriginalUrl);

// Start the server only if this file is run directly (e.g., `node index.js`)
// This prevents the server from starting during tests
if (require.main === module) {
  app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
  });
}

module.exports = app;
