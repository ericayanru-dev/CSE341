'use strict';

const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");

// Load model first so schema is registered
require('./api/models/todolist-models');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('✅ MongoDB Atlas Connected Successfully'))
    .catch(err => {
        console.error('❌ MongoDB Connection Error:', err);
        process.exit(1);
    });

// Routes
const routes = require('./api/routes/todolist-routes');
routes(app);

// 404 Middleware - Must be after routes
app.use(function(req, res) {
    res.status(404).json({ 
        error: true, 
        message: '404 - Route Not Found', 
        url: req.originalUrl 
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Todo List API Server running on http://localhost:${PORT}`);
});