const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Signup - GET
router.get('/signup', (req, res) => {
    res.render('signup', { error: null });
});

// Signup - POST
router.post('/signup', async (req, res) => {
    const { name, email, password } = req.body;
    console.log(`Signup attempt: ${email}`);

    try {
        // Check if user already exists
        const existingUser = await User.findByEmail(email);
        if (existingUser) {
            return res.render('signup', { error: 'Email already exists. Please login.' });
        }

        const newUser = await User.create({ name, email, password });
        console.log(`Signup successful: ${newUser.email}`);

        req.session.user = { id: newUser.id, name: newUser.name };
        res.redirect('/dashboard');
    } catch (err) {
        console.error(err);
        res.render('signup', { error: 'Something went wrong. Try again.' });
    }
});

// Login - GET
router.get('/login', (req, res) => {
    res.render('login', { error: null });
});

// Login - POST
router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    console.log(`Login attempt: ${email}`);

    try {
        const user = await User.findByEmail(email);
        if (!user) {
            return res.render('login', { error: 'Invalid email or password.' });
        }

        const isMatch = await User.comparePassword(password, user.password);
        if (!isMatch) {
            return res.render('login', { error: 'Invalid email or password.' });
        }

        req.session.user = { id: user.id, name: user.name };
        console.log(`Login successful: ${user.email}`);
        res.redirect('/dashboard');
    } catch (err) {
        const errorMsg = err.message || 'Unknown error occurred';
        console.error('--- LOGIN ERROR REPRODUCED ---');
        console.error('Message:', errorMsg);
        if (err.stack) console.error('Stack:', err.stack);
        console.error('-----------------------------');
        res.render('login', { error: 'Internal Server Error: ' + errorMsg });
    }
});

// Logout
router.get('/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/login');
});

// Dashboard Route (Protected)
router.get('/dashboard', (req, res) => {
    console.log('Dashboard access attempt. Session user:', req.session.user);
    if (!req.session.user) {
        console.log('No session user found, redirecting to /login');
        return res.redirect('/login');
    }
    res.render('dashboard', { user: req.session.user });
});

// Profile Route (Protected)
router.get('/profile', async (req, res) => {
    if (!req.session.user) return res.redirect('/login');
    try {
        const user = await User.findById(req.session.user.id);
        res.render('profile', { user });
    } catch (err) {
        console.error(err);
        res.redirect('/dashboard');
    }
});

// Orders Route (Protected)
router.get('/orders', (req, res) => {
    if (!req.session.user) return res.redirect('/login');
    res.render('orders', { user: req.session.user });
});

// Cart Route (Protected)
router.get('/cart', (req, res) => {
    if (!req.session.user) return res.redirect('/login');
    res.render('cart', { user: req.session.user });
});

// Products Route (Protected)
router.get('/products', (req, res) => {
    if (!req.session.user) return res.redirect('/login');
    res.render('products', { user: req.session.user });
});

module.exports = router;
