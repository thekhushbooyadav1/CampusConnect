
# CampusConnect 🎓

CampusConnect is a MERN-stack platform designed to help college students discover internships, hackathons, competitions, and other career opportunities based on their academic profiles and skills.

## 🌐 Live Demo

[Visit CampusConnect](https://campus-connect-blond-nine.vercel.app)

## ✨ Features

- Student Signup and Login
- Secure Authentication using JWT
- Student Profile Management
- Personalized Eligible Opportunities
- Browse All Opportunities
- Search and Filter Opportunities
- Save Opportunities
- Apply and Track Applications
- Admin Dashboard
- Admin Opportunity Management (Create, Update, Delete)
- Eligibility-based Opportunity Recommendations

## 🛠️ Tech Stack

**Frontend**
- React.js
- Tailwind CSS
- React Router

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt

## 📁 Project Structure

```text
CampusConnect/
├── client/
│   └── src/
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
└── README.md
```

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone  https://github.com/thekhushbooyadav1/CampusConnect.git
```

### 2. Setup Backend

```bash
cd server
npm install
npm run dev
```

### 3. Setup Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

## 🔐 Environment Variables

Create a `.env` file inside the server folder.

Add your MongoDB connection string, JWT secret, and required environment variables.

Never upload your `.env` file or expose secret keys publicly.

## 🎯 Project Goal

To make opportunity discovery easier for students by connecting their academic qualifications, skills, and interests with relevant career opportunities.

## 👩‍💻 Author

Khushboo Yadav
