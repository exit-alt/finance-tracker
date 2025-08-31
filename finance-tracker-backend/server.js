const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const transactionRoutes = require('./routes/transactionRoutes');

const app = express();

// Middleware
app.use(cors({ origin: 'http://localhost:3000' })); // allow CRA dev server
app.use(express.json()); // parse JSON bodies

// Health check
app.get('/', (req, res) => {
  res.send('Backend is running...');
});

// API routes
app.use('/api/transactions', transactionRoutes);

// Connect to MongoDB
const MONGO_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/finance_tracker';

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB connected');
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  });
