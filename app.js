const express = require('express');

// Create Express application
const app = express();

// Middleware to parse JSON requests
app.use(express.json());

// GET /health endpoint - returns status ok
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok' });
});

// POST /echo endpoint - returns the same JSON payload that was sent
app.post('/echo', (req, res) => {
    // Return the exact same JSON that was received
    res.status(200).json(req.body);
});

// Export the app so we can test it
module.exports = app;
