
const express = require('express');
const path = require('path');
const createError = require('http-errors');

const { dbMiddleware } = require('./bin/db');
const indexRouter = require('./routes/index');

const app = express();

// Pug template configuration
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');

// Request parsing
app.use(express.json({ limit: '20kb' }));
app.use(express.urlencoded({
  extended: false,
  limit: '20kb'
}));

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Database middleware
app.use(dbMiddleware);

// Main website routes
app.use('/', indexRouter);

// 404 handler
app.use(function (req, res, next) {
  next(createError(404));
});

// General error handler
app.use(function (err, req, res, next) {
  console.error(err);

  res.locals.message = err.status === 404
    ? 'Page not found'
    : 'Something went wrong. Please try again later.';

  res.locals.error = app.get('env') === 'development'
    ? err
    : {};

  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;