const express = require('express');
// const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const authRoute = require('./routes/auth');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(cors());

// Database Connection (Skipped - Using Local JSON)
// mongoose.connect(process.env.MONGO_URI, ...)

// Routes
app.use('/api/auth', authRoute);

app.get('/api', (req, res) => {
  res.send('Netflix Clone API is running');
});

// Serve static assets in production
if (process.env.NODE_ENV === 'production' || true) { // Always serve for this local setup
  const path = require('path');
  app.use(express.static(path.join(__dirname, '../client/dist')));

  app.get('*', (req, res) => {
    res.sendFile(path.resolve(__dirname, '../client', 'dist', 'index.html'));
  });
}

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
