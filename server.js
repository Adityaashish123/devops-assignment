const app = require('./app');

// Set the port (use environment variable if available, otherwise default to 3000)
const PORT = process.env.PORT || 3000;

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`Health check: http://localhost:${PORT}/health`);
    console.log(`Echo endpoint: http://localhost:${PORT}/echo`);
});
