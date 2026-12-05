const express = require('express');
const app = express();

const logger = require('./Middlewares/logger');
const globalErrorHandler = require('./Middlewares/global_error_handler');
const cors = require('cors');

const UserRoutes = require('./Routes/User.routes');
const ArticleRoutes = require('./Routes/article.routes');

// Parse incoming JSON request
app.use(express.json());

// Middleware
const corsOptions = {
  origin: (origin, callback) => {
    const allowedOrigins = (process.env.CORS_ORIGIN || '')
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);

    if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes('*') || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    return callback(new Error('Origin not allowed by CORS'));
  }
};

app.use(cors(corsOptions));
app.use(logger);

// Lightweight health check for deployment platforms.
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'Blog Post API'
  });
});

// SignUp & LogIn routes
app.use('/', UserRoutes);
app.use('/', ArticleRoutes);

// Global error handling middleware
app.use(globalErrorHandler);



module.exports = app;