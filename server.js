/**
 * TenantLinkGlo Backend Server
 * Node.js + Express
 * Run: node server.js
 */

const express      = require('express');
const cors         = require('cors');
const helmet       = require('helmet');
const morgan       = require('morgan');
const path         = require('path');
const rateLimit    = require('express-rate-limit');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 4000;

// ─── MIDDLEWARE ───────────────────────────────────────────────────────────────
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: process.env.FRONTEND_URL || '*' }));
app.use(morgan('dev'));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Serve uploaded files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Serve frontend
app.use(express.static(path.join(__dirname, 'public')));

// ─── RATE LIMITING ────────────────────────────────────────────────────────────
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  message: { error: 'Too many requests. Please try again later.' }
});
const otpLimiter = rateLimit({
  windowMs: 60 * 1000,      // 1 minute
  max: 3,
  message: { error: 'Too many OTP requests. Wait 1 minute.' }
});
app.use('/api/', limiter);
app.use('/api/auth/send-otp', otpLimiter);

// ─── ROUTES ──────────────────────────────────────────────────────────────────
app.use('/api/auth',      require('./routes/auth'));
app.use('/api/listings',  require('./routes/listings'));
app.use('/api/admin',     require('./routes/admin'));
app.use('/api/jiji',      require('./routes/jiji'));
app.use('/api/upload',    require('./routes/upload'));
app.use('/api/notify',    require('./routes/notify'));

// ─── HEALTH CHECK ─────────────────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    platform: 'TenantLinkGlo API',
    version: '1.0.0',
    time: new Date().toISOString()
  });
});

// ─── CATCH-ALL (serve frontend) ───────────────────────────────────────────────
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ─── ERROR HANDLER ────────────────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error('❌ Error:', err.message);
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error'
  });
});

// ─── START ───────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🏠 TenantLinkGlo API running on http://localhost:${PORT}`);
  console.log(`📊 Admin panel: http://localhost:${PORT}/api/admin`);
  console.log(`📁 Environment: ${process.env.NODE_ENV || 'development'}\n`);
});

module.exports = app;
