# 🌊 NeeRakshak

## Water Issue Reporting and Management System

NeeRakshak is a full-stack web application that allows citizens to report water-related issues and helps administrators monitor, manage, and update complaints efficiently.

## ✨ Features

### 👤 Citizen
- Citizen registration and login
- Secure password hashing using bcrypt
- Report water-related issues
- Location-based complaint reporting
- Add complaint image
- View submitted complaints
- Track complaint status
- Weather information
- Emergency access
- Profile management
- Settings
- Feedback submission

### 🛠️ Administrator
- Admin login
- View all complaints
- Search complaints
- Filter complaints by status
- View complaint details
- View complaint location and description
- Update complaint status
- Dashboard statistics
- Refresh complaint data

## 🧑‍💻 Tech Stack

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Vite
- React Router DOM
- Axios
- React Icons

### Backend
- Node.js
- Express.js
- REST APIs
- Nodemon
- bcryptjs

### Database
- MongoDB
- MongoDB Atlas
- Mongoose

### Tools
- Visual Studio Code
- Git
- GitHub

## 📁 Project Structure

    NeeRakshak/
    ├── backend/
    │   ├── controllers/
    │   ├── models/
    │   ├── routes/
    │   ├── server.js
    │   └── package.json
    │
    ├── src/
    │   ├── assets/
    │   ├── components/
    │   ├── pages/
    │   ├── styles/
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    │
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── README.md

## ⚙️ Installation and Setup

### 1. Clone the Repository

    git clone https://github.com/ramyakotra/Neerakshak.git
    cd Neerakshak

### 2. Install Frontend Dependencies

    npm install

### 3. Configure Backend

Open a new terminal and run:

    cd backend
    npm install

Create a `.env` file inside the `backend` folder:

    MONGO_URI=YOUR_MONGODB_ATLAS_CONNECTION_STRING
    PORT=5000

Do not upload your actual `.env` file or database credentials to GitHub.

### 4. Start Backend

    npm run dev

Backend:

    http://localhost:5000

### 5. Start Frontend

Open another terminal in the project root:

    npm run dev

Frontend:

    http://localhost:5173

## 🔄 Complaint Workflow

    Citizen Login
          ↓
    Report Water Issue
          ↓
    Enter Issue Details
          ↓
    Capture Location
          ↓
    Submit Complaint
          ↓
    Complaint Stored in MongoDB
          ↓
    Administrator Reviews Complaint
          ↓
    Status Updated
          ↓
    Citizen Tracks Complaint

## 📌 Complaint Status

- Pending
- In Progress
- Resolved

## 🌦️ Weather

NeeRakshak uses the Open-Meteo API to display current weather and precipitation-related information.

## 📍 Location Services

The application uses browser geolocation while reporting an issue and reverse geocoding to convert coordinates into a readable location.

## 🔐 Security

- Passwords are hashed using bcryptjs.
- Database credentials are stored using environment variables.
- `.env` is excluded from Git.
- Citizen complaints are retrieved using the user's ID.
- Passwords are not returned in login or registration responses.

> The current administrator authentication is designed for the academic/demo version. A production application should implement backend authentication and authorization for administrator APIs.

## 🎯 Objective

The main objective of NeeRakshak is to provide a simple digital platform for reporting and monitoring water-related issues.

It helps improve communication between citizens and administrators through:

- Faster complaint reporting
- Location-based issue identification
- Complaint status tracking
- Centralized complaint management
- Better visibility of reported water issues

## 🔮 Future Enhancements

- JWT-based authentication
- Role-based authorization
- Cloud image storage
- Push notifications
- Email/SMS complaint updates
- Interactive complaint map
- Advanced analytics dashboard
- Complaint priority classification
- Backend-based admin authentication
- Cloud deployment

## 👩‍💻 Author

**Ramya Nagasri**

B.Tech - Computer Science and Engineering

## 📄 License

This project is developed for educational and academic purposes.