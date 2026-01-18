const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();
const productRoutes = require('./routes/product.route');
const orderRoutes = require('./routes/order.route');
const path = require('path');

const app = express();

// 1. Tentukan opsi CORS
const corsOptions = {
  origin: process.env.NODE_ENV === 'production' 
    ? 'https://fyep.labirin.co'
    : ['http://localhost:3000', 'http://localhost:3001'],
  optionsSuccessStatus: 200
};

// 2. Terapkan CORS ke API routes
app.use(cors(corsOptions));

// 3. Terapkan CORS yang sama ke file statis
app.use(express.static(path.join(__dirname, '../public'), corsOptions));


// Middleware
app.use(helmet()); // Security headers
app.use(cors()); // Enable CORS for all routes
app.use(morgan('combined')); // HTTP request logger
app.use(express.json()); // Parse JSON bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies

app.use(express.static(path.join(__dirname, '../public')));

// Routes
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

// 404 handler - PERBAIKAN DI SINI
// Hapus tanda bintang (*)
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

module.exports = app;