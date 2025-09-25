🏨 Hotel Reservation Web Application

A full-stack MERN (MongoDB, Express.js, React.js, Node.js) based hotel reservation system.
The application allows users to search for hotels, check room availability, make bookings, and manage reservations.
Admins can manage hotels, rooms, users, and bookings through a secure Admin Dashboard.

🚀 Features
User Side

🔍 Search hotels by location & view details

📅 Check room availability in real-time

🛏️ Book rooms with simple UI

🔐 User authentication (JWT-based login/signup)

📍 Google Maps integration for hotel locations

Admin Side

🏨 Add, edit, or remove hotels

🛏️ Manage room details & availability

📊 View and manage reservations

👤 Manage users (roles & access control)

📈 Dashboard with booking statistics

🛠️ Tech Stack

Frontend: React.js, Tailwind CSS (or Bootstrap/Material UI)

Backend: Node.js, Express.js

Database: MongoDB (Mongoose ORM)

Authentication: JWT (JSON Web Token)

Hosting: Vercel / Netlify (Frontend), Render / Railway / Heroku (Backend)

⚙️ Installation & Setup
Prerequisites

Node.js & npm installed

MongoDB running locally or via Atlas

Steps

Clone the repo

git clone https://github.com/saran9843/Hotel-Reservation-Web-Application-Using-Mern-Stac.git
cd hotel-reservation-app


Install dependencies

# For backend
cd backend
npm install

# For frontend
cd ../frontend
npm install


Configure environment variables
Run the app

# Start backend
cd backend
npm run dev

# Start frontend
cd ../frontend
npm start

📂 Project Structure
hotel-reservation-app/
│
├── backend/           # Express + MongoDB API
│   ├── models/        # Mongoose models
│   ├── route/        # Express routes
│   ├── controllers/   # Business logic
│   └── server.js      # Entry point
│
├── frontend/          # React.js frontend
│   ├── src/components # Reusable components
│   ├── src/pages      # User & Admin pages
│   └── src/App.js     # Main React app
│
└── README.md

👨‍💻 Admin Page Highlights

Secure JWT login for admins

Manage hotels & rooms (CRUD)

Booking management system

User roles (Admin / Customer)

Dashboard with analytics
