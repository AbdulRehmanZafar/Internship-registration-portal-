# Codiora – Internship Registration System
### MERN Stack | Week 1 Task

A full-stack Internship Registration Portal built with:
- **MongoDB** – Database
- **Express.js** – REST API backend
- **React.js** – Frontend UI
- **Node.js** – Server runtime

---

## Project Structure

```
internship-app/
├── backend/
│   ├── models/
│   │   └── Registration.js     # Mongoose schema
│   ├── routes/
│   │   └── registration.js     # API routes (GET, POST, DELETE)
│   ├── .env                    # Environment variables
│   ├── package.json
│   └── server.js               # Express server entry
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── RegistrationForm.js   # Registration form
│   │   │   ├── RegistrationForm.css
│   │   │   ├── RegistrationList.js   # Records table
│   │   │   └── RegistrationList.css
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
│
└── README.md
```

---

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (running locally on port 27017)
- npm

---

### Step 1: Start MongoDB
Make sure MongoDB is installed and running:
```bash
mongod
```

---

### Step 2: Setup & Run Backend

```bash
cd backend
npm install
npm run dev
```

Backend will run at: **http://localhost:5000**

---

### Step 3: Setup & Run Frontend

Open a new terminal:
```bash
cd frontend
npm install
npm start
```

Frontend will open at: **http://localhost:3000**

---

## API Endpoints

| Method | Endpoint               | Description              |
|--------|------------------------|--------------------------|
| GET    | /api/registrations     | Fetch all registrations  |
| POST   | /api/registrations     | Submit new registration  |
| DELETE | /api/registrations/:id | Delete a registration    |

---

## Required Fields

| Field       | Type   | Validation                     |
|-------------|--------|-------------------------------|
| name        | String | Required, min 2 characters     |
| email       | String | Required, valid email, unique  |
| technology  | String | Required, from allowed list    |

---

## Features
- Submit internship registration via form
- Client-side and server-side validation
- Duplicate email detection
- View all submitted registrations in a table
- Delete individual registrations
- Responsive, clean UI with Codiora branding

---

## Tech Stack

| Layer     | Technology        |
|-----------|-------------------|
| Frontend  | React.js 18       |
| Backend   | Node.js + Express |
| Database  | MongoDB + Mongoose|
| HTTP      | Axios             |
| Styling   | Plain CSS         |

---

**Codiora House (Private) Limited — Week 1 Task**
