// Express server entrypoint
// Author: Reagan Otema
// Assignment 4 — Adding New Classifications and Vehicles
require('dotenv').config();
const express = require('express');
const session = require('express-session');
const flash = require('connect-flash');
const path = require('path');
const helmet = require('helmet');
const morgan = require('morgan');
const methodOverride = require('method-override');

const invRoutes = require('./routes/invRoutes');

const app = express();

// Security & logging
app.use(helmet());
app.use(morgan('dev'));

// Views & static
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

// Body parsing
app.use(express.urlencoded({ extended: true }));

// Method override for forms
app.use(methodOverride('_method'));

// Sessions & flash
app.use(session({ secret: process.env.SESSION_SECRET || 'dev-secret', resave: false, saveUninitialized: true }));
app.use(flash());

// Expose flash messages & site title to all views
app.use((req, res, next) => {
  res.locals.title = 'Reagan Otema - Inventory';
  res.locals.errors = req.flash('errors') || [];
  res.locals.message = req.flash('message') || '';
  next();
});

// Routes
app.use('/inv', invRoutes);

// Generic 404
app.use((req,res) => {
  res.status(404).render('error', { error: 'Not Found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).render('error', { error: err.message || 'Server Error' });
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server listening on port ${port}`));
