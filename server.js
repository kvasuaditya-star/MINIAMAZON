const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');

const app = express();
const PORT = process.env.PORT || 3000;

const admin = require('firebase-admin');
const fs = require('fs');

// Initialize Firebase
const serviceAccountPath = path.join(__dirname, 'serviceAccountKey.json');

if (!fs.existsSync(serviceAccountPath)) {
    console.error('❌ ERROR: Firebase serviceAccountKey.json NOT FOUND!');
    console.error('Please download your service account key from Firebase Console and save it as "serviceAccountKey.json" in the root directory.');
    console.log('\nSteps to fix:');
    console.log('1. Go to Firebase Console > Project Settings > Service Accounts');
    console.log('2. Click "Generate new private key"');
    console.log('3. Rename the downloaded file to "serviceAccountKey.json"');
    console.log('4. Place it in: ' + __dirname);
    process.exit(1);
}

const serviceAccount = require(serviceAccountPath);

admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
});

console.log('✅ Connected to Firebase Successfully');

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({
    secret: process.env.SESSION_SECRET || 'amazon_fallback_secret_key',
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false } // Set to true if using HTTPS
}));

// Set View Engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Routes
const authRoutes = require('./routes/auth');
app.use('/', authRoutes);

app.get('/', (req, res) => {
    if (req.session.user) {
        return res.redirect('/dashboard');
    }
    res.render('login', { error: null });
});

app.listen(PORT, () => {
    console.log(`--- [${new Date().toLocaleTimeString()}] ---`);
    console.log(`Server is running on http://localhost:${PORT}`);
});
