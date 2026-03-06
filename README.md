# Mini Amazon (Capstone Project)

A modern, responsive e-commerce web application built with Node.js and Firebase. This project focuses on user authentication, secure data storage, and a premium user experience inspired by Amazon.

## 🚀 Key Features

- **User Authentication**: Secure signup and login flow using Firebase Firestore.
- **Password Security**: Uses `bcryptjs` for industry-standard password hashing before storage.
- **Session Management**: Implements `express-session` to maintain user state across routes.
- **Protected Routes**: Dashboard, Profile, Orders, and Cart are restricted to logged-in users.
- **Modern UI**: A premium split-screen design for authentication pages with Amazon's navy and orange branding.
- **Responsive Views**: Built with EJS templates and vanilla CSS for a fast, dynamic experience.

## 🛠️ Technology Stack

- **Backend**: Node.js, Express.js
- **Database**: Firebase Firestore (NoSQL)
- **Templating**: EJS (Embedded JavaScript)
- **Styling**: Vanilla CSS (Custom Responsive Grid)
- **Security**: Bcryptjs, Express-Session, Dotenv

## 📂 Project Structure

- `server.js`: The main entry point that initializes Express and Firebase.
- `routes/auth.js`: Handles all authentication and navigation logic.
- `models/User.js`: Contains the logic for interacting with the Firebase Firestore database.
- `views/`: EJS templates for the UI (Login, Signup, Dashboard, Profile, etc.).
- `public/css/style.css`: Custom CSS for the entire application.
- `serviceAccountKey.json`: (Required) Firebase configuration for database access.

## ⚙️ Setup Instructions

1. **Clone the project** and run `npm install` to install dependencies.
2. **Add Service Account Key**: Place your `serviceAccountKey.json` from the Firebase Console in the root directory.
3. **Configure Environment**: Ensure `.env` contains your `SESSION_SECRET`.
4. **Run the server**: Use `node server.js` to start the application at `http://localhost:3000`.
