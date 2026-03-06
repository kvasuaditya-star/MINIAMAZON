const path = require('path');
const admin = require('firebase-admin');
const fs = require('fs');

const serviceAccountPath = path.join(__dirname, 'serviceAccountKey.json');

if (!fs.existsSync(serviceAccountPath)) {
    console.error('❌ ERROR: Firebase serviceAccountKey.json NOT FOUND!');
    process.exit(1);
}

const serviceAccount = require(serviceAccountPath);

if (admin.apps.length === 0) {
    admin.initializeApp({
        credential: admin.credential.cert(serviceAccount)
    });
    console.log('✅ Firebase initialized (first time)');
} else {
    console.log('✅ Firebase already initialized');
}

const db = admin.firestore();
const User = require('./models/User');

async function runTest() {
    try {
        console.log('Testing User.findByEmail with test@example.com...');
        const user = await User.findByEmail('test@example.com');
        console.log('Result:', user);
        console.log('✅ User.findByEmail executed successfully');
        process.exit(0);
    } catch (error) {
        console.error('❌ Firestore query failed!');
        console.error('Error Name:', error.name);
        console.error('Error Message:', error.message);
        console.error('Error Code:', error.code);
        if (error.stack) console.error('Stack Trace:', error.stack);
        process.exit(1);
    }
}

runTest();
