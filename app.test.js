const request = require('supertest');
const app = require('./index');
const db = require('./src/models/db');

// Mock the entire db module to control its behavior in tests
jest.mock('./src/models/db', () => ({
  query: jest.fn(),
}));

describe('URL Shortener API', () => {
  // Clear all mocks after each test to ensure a clean slate
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('POST /api/urls', () => {
    it('should create a short URL and return it on success', async () => {
      const originalUrl = 'https://www.example.com/a-very-long-url';
      const mockDbResponse = {
        id: 1,
        original_url: originalUrl,
        short_code: 'abcde1',
      };
      // Simulate a successful database insertion
      db.query.mockResolvedValue({ rows: [mockDbResponse] });

      const response = await request(app)
        .post('/api/urls')
        .send({ originalUrl: originalUrl });

      expect(response.statusCode).toBe(201);
      expect(response.body).toHaveProperty('shortUrl');
      expect(response.body.originalUrl).toBe(originalUrl);
      // Verify that the database was called correctly
      expect(db.query).toHaveBeenCalledTimes(1);
    });

    it('should return a 400 error if originalUrl is not provided', async () => {
      const response = await request(app)
        .post('/api/urls')
        .send({}); // Send an empty body

      expect(response.statusCode).toBe(400);
      expect(response.body).toHaveProperty('error', 'originalUrl is required');
      // Ensure the database was not called
      expect(db.query).not.toHaveBeenCalled();
    });
  });

  describe('GET /:shortCode', () => {
    it('should redirect to the original URL for a valid short code', async () => {
      const shortCode = 'valid123';
      const originalUrl = 'https://www.another-example.com';
      const mockDbResponse = { original_url: originalUrl };
      // Simulate finding the URL in the database
      db.query.mockResolvedValue({ rows: [mockDbResponse] });

      const response = await request(app).get(`/${shortCode}`);

      // Expect a 301 permanent redirect
      expect(response.statusCode).toBe(301);
      expect(response.headers.location).toBe(originalUrl);
      // Verify the correct database query was made
      expect(db.query).toHaveBeenCalledWith('SELECT original_url FROM urls WHERE short_code = $1', [shortCode]);
    });

    it('should return a 404 error if the short code is not found', async () => {
      const shortCode = 'invalid-code';
      // Simulate the database returning no results
      db.query.mockResolvedValue({ rows: [] });

      const response = await request(app).get(`/${shortCode}`);

      expect(response.statusCode).toBe(404);
      expect(response.text).toBe('Short URL not found.');
    });

    it('should return a 500 error on database failure', async () => {
      const shortCode = 'any-code';
      // Simulate a database error
      db.query.mockRejectedValue(new Error('Database connection failed'));

      const response = await request(app).get(`/${shortCode}`);

      expect(response.statusCode).toBe(500);
      expect(response.body).toHaveProperty('error', 'Internal server error');
    });
  });
});
