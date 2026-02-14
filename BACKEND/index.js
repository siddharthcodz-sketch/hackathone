// backend/index.js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();

// Middleware
app.use(cors());                        // Allow frontend to call backend
app.use(express.json());                // Parse JSON bodies
app.use(express.urlencoded({ extended: true }));

// Serve uploaded images publicly (e.g. http://localhost:5000/uploads/filename.jpg)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Use the API routes we created
app.use('/api/entries', require('./routes/entries'));

// Optional: Serve your frontend files directly from here (hackathon convenience)
// Adjust the path if your frontend folder is named differently or located elsewhere
const frontendPath = path.join(__dirname, '../FRONTEND'); // assuming frontend is sibling folder
app.use(express.static(frontendPath));

// Catch-all: send index.html for any other route (helps with direct links like /details.html)
app.get('*', (req, res) => {
  res.sendFile(path.join(frontendPath, 'index.html'));
});

// Connect to local MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB connected successfully (local)');
  })
  .catch((err) => {
    console.error('❌ MongoDB connection failed:', err.message);
    process.exit(1); // stop server if DB fails
  });

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
  console.log(`Images available at: http://localhost:${PORT}/uploads/`);
  console.log(`API base: http://localhost:${PORT}/api/entries`);
});