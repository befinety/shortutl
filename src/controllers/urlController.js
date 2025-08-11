const db = require('../models/db');

// A simple function to generate a random 6-character string for the short URL.
// In a production system, you'd want a more robust unique ID generator.
const generateShortCode = () => {
  return Math.random().toString(36).substring(2, 8);
};

const createShortUrl = async (req, res) => {
  const { originalUrl } = req.body;

  // Basic validation
  if (!originalUrl) {
    return res.status(400).json({ error: 'originalUrl is required' });
  }

  const shortCode = generateShortCode();

  try {
    // The database interaction assumes a table named 'urls' with the following schema:
    // CREATE TABLE urls (
    //   id SERIAL PRIMARY KEY,
    //   original_url TEXT NOT NULL,
    //   short_code VARCHAR(10) UNIQUE NOT NULL,
    //   created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    // );
    const result = await db.query(
      'INSERT INTO urls (original_url, short_code) VALUES ($1, $2) RETURNING *',
      [originalUrl, shortCode]
    );

    const newUrl = result.rows[0];

    // The base URL should ideally come from configuration or environment variables.
    const baseUrl = process.env.BASE_URL || `http://localhost:3000`;
    const shortUrl = `${baseUrl}/${newUrl.short_code}`;

    res.status(201).json({
      id: newUrl.id,
      originalUrl: newUrl.original_url,
      shortUrl: shortUrl,
      shortCode: newUrl.short_code
    });
  } catch (error) {
    console.error('Error creating short URL:', error);
    // This could fail if the generated shortCode is not unique. A real implementation
    // should have a retry mechanism to handle this collision.
    res.status(500).json({ error: 'Failed to create short URL. Please try again.' });
  }
};

const getOriginalUrl = async (req, res) => {
  const { shortCode } = req.params;

  try {
    // Query the database for the original URL using the provided short code.
    const result = await db.query('SELECT original_url FROM urls WHERE short_code = $1', [shortCode]);

    if (result.rows.length > 0) {
      const { original_url } = result.rows[0];
      // Perform a 301 redirect to the original URL.
      return res.redirect(301, original_url);
    } else {
      // If the short code doesn't exist in the database, return a 404 Not Found error.
      return res.status(404).send('Short URL not found.');
    }
  } catch (error) {
    console.error('Error retrieving URL for redirection:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = {
  createShortUrl,
  getOriginalUrl,
};
