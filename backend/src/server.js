const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();
const { connectDB } = require('./config/database');
const photoRoutes = require('./routes/photos');
const authRoutes = require('./routes/auth');
const adminRoutes = require('./routes/admin');
const engagementRoutes = require('./routes/engagement');
const albumRoutes = require('./routes/albums');
const socialRoutes = require('./routes/social');

const app = express();

// Connect to database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Static files for uploads
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Serve frontend static files from the project root
app.use(express.static(path.join(__dirname, '../../')));
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../../login.html'));
});

// Routes
app.use('/api/photos', photoRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/engagement', engagementRoutes);
app.use('/api/albums', albumRoutes);
app.use('/api/social', socialRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'Backend is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error', message: err.message });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`PhotoBooth Backend running on port ${PORT}`);
});
