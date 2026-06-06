# 🌍 YatraGuru – AI Tour Planner

YatraGuru is an AI-powered travel planning web application that helps users create personalized travel itineraries based on their destination, budget, trip duration, and interests. The system uses AI to generate smart travel plans and provides an interactive user experience for managing trips.

## 🚀 Features

- User Registration and Login
- JWT Authentication & Authorization
- AI-Powered Trip Itinerary Generation
- Personalized Travel Recommendations
- Budget-Based Travel Planning
- Interactive Dashboard
- Save and Manage Trips
- Favorite Trips Functionality
- Admin Dashboard
- Responsive User Interface
- Secure Data Management

## 🛠️ Tech Stack

### Frontend
- React.js
- React Router
- Axios
- Tailwind CSS
- Leaflet Maps

### Backend
- Node.js
- Express.js

### Database
- MongoDB Atlas
- Mongoose

### Authentication
- JWT (JSON Web Token)
- bcrypt.js

### AI Integration
- Groq API (LLaMA Model)

## 📂 Project Structure

```text
YatraGuru/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── components/
│   ├── pages/
│   └── package.json
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── config/
│   └── package.json
│
├── README.md
└── .gitignore
```

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/yourusername/YatraGuru.git
```

```bash
cd YatraGuru
```

---

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GROQ_API_KEY=your_groq_api_key
```

Run Backend:

```bash
npm start
```

or

```bash
npm run dev
```

---

### Frontend Setup

```bash
cd frontend
npm install
```

Run Frontend:

```bash
npm run dev
```

---

## 🔑 Environment Variables

| Variable | Description |
|-----------|-------------|
| PORT | Server Port |
| MONGO_URI | MongoDB Atlas Connection String |
| JWT_SECRET | JWT Secret Key |
| GROQ_API_KEY | Groq API Key |

## 📸 Screenshots

### Home Page
Add screenshot here

### Smart Planner
Add screenshot here

### Generated Itinerary
Add screenshot here

### Dashboard
Add screenshot here

### Admin Panel
Add screenshot here

## 🎯 Future Enhancements

- Hotel Recommendations
- Flight Recommendations
- Real-Time Weather Information
- Multi-Language Support
- AI Chat Travel Assistant
- Social Sharing Features
- Mobile Application

## 👩‍💻 Author

**Sakshi Arun Havaldar**

- MCA Student
- Pune Cambridge Institute of Management and Application
- Skills: Java, MERN Stack, MySQL, MongoDB, React.js, Node.js

## 📜 License

This project is developed for educational and learning purposes.
