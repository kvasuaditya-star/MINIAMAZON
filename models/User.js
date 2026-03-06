const admin = require('firebase-admin');
const bcrypt = require('bcryptjs');

// Initialize Firestore safely
const db = admin.apps.length ? admin.firestore() : null;
const getUsersTable = () => {
    if (!db) {
        throw new Error('Firebase Admin not initialized. Call admin.initializeApp() before using the User model.');
    }
    return db.collection('users');
};

class User {
    static async create({ name, email, password }) {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const userRef = getUsersTable().doc();
        const userData = {
            id: userRef.id,
            name,
            email: email.toLowerCase(),
            password: hashedPassword,
            createdAt: admin.firestore.FieldValue.serverTimestamp()
        };

        await userRef.set(userData);
        return userData;
    }

    static async findByEmail(email) {
        const snapshot = await getUsersTable().where('email', '==', email.toLowerCase()).limit(1).get();
        if (snapshot.empty) return null;
        return snapshot.docs[0].data();
    }

    static async findById(id) {
        const doc = await getUsersTable().doc(id).get();
        if (!doc.exists) return null;
        return doc.data();
    }

    static async comparePassword(candidatePassword, hashedPassword) {
        return await bcrypt.compare(candidatePassword, hashedPassword);
    }
}

module.exports = User;
