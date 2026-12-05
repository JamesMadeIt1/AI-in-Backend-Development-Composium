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
  origin: 'http://localhost:3002'
};

app.use(cors(corsOptions));
app.use(logger);

// SignUp & LogIn routes
app.use('/', UserRoutes);
app.use('/', ArticleRoutes);

// Global error handling middleware
app.use(globalErrorHandler);



module.exports = app;