require('dotenv').config();
const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    // Vite takes 5174 when 5173 is busy — allow both so CORS doesn't bite
    origin: ['http://localhost:5173', 'http://localhost:5174'],
    credentials: true,
  })
);

// express-breeze routes
app.use('/api/auth', require('./routes/authRoutes'));

app.get('/api/health', (req, res) => res.json({ success: true, status: 'up' }));

const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => app.listen(PORT, () => console.log(`Server running on port ${PORT}`)))
  .catch((err) => {
    console.error('Failed to start:', err.message);
    process.exit(1);
  });
