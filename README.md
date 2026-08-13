# 💰 LakshmiTrack — Personal Finance Tracker

> A modern, full-stack personal finance management application built with the MERN stack to track income, expenses, and overall financial health — with secure authentication, interactive dashboards, Excel exports, and a fully deployed cloud backend.

<p align="center">
  <a href="https://expense-tracker-one-mu-72.vercel.app/">
    <img src="https://img.shields.io/badge/🚀_Live_Demo-Visit_App-black?style=for-the-badge" alt="Live Demo"/>
  </a>
</p>

---

## 🌐 Live Application

🚀 **Live Demo:**
https://expense-tracker-one-mu-72.vercel.app/

The application is deployed using:

* **Frontend:** Vercel
* **Backend:** Render
* **Database:** MongoDB Atlas

---

## 📸 Overview

LakshmiTrack is a full-stack expense and income tracking application designed to make personal financial management simple and intuitive.

Users can securely create an account, record their income and expenses, monitor their financial activity through a dashboard, and export transaction data for further analysis.

The application uses a RESTful backend architecture with persistent cloud-based data storage, allowing users to access their financial data from the deployed application.

---

## ✨ Features

### 🔐 Authentication

* User registration and login
* JWT-based authentication
* Password hashing using bcrypt
* Protected API routes
* Persistent user sessions

### 💸 Expense Management

* Add new expenses
* View all expenses
* Delete expenses
* Categorize transactions
* Track expense history
* Export expense data to Excel

### 💰 Income Management

* Add income sources
* View income history
* Delete income records
* Track different income sources
* Export income data to Excel

### 📊 Financial Dashboard

* Overview of income and expenses
* Financial activity summary
* Dashboard-based data visualization
* Quick access to recent transactions
* Centralized financial insights

### 🖼️ Profile & Image Upload

* User profile image upload
* Image storage and serving through the backend
* Personalized user experience

### ☁️ Cloud Deployment

The project is fully deployed and connected to cloud services:

```text
Vercel
   ↓
React Frontend
   ↓
Render
   ↓
Node.js + Express API
   ↓
MongoDB Atlas
```

All application data is stored persistently in MongoDB Atlas.

---

## 🛠️ Tech Stack

### Frontend

* React.js
* JavaScript
* HTML5
* CSS3
* Axios

### Backend

* Node.js
* Express.js
* REST APIs
* JWT
* bcryptjs
* Multer

### Database

* MongoDB
* Mongoose

### Deployment

* Vercel — Frontend
* Render — Backend
* MongoDB Atlas — Database

### Other Tools

* Git
* GitHub
* VS Code
* XLSX

---

## 🏗️ Architecture

```text
                         ┌─────────────────────┐
                         │      User           │
                         │   Web Browser       │
                         └──────────┬──────────┘
                                    │
                                    ▼
                         ┌─────────────────────┐
                         │       Vercel        │
                         │   React Frontend    │
                         └──────────┬──────────┘
                                    │
                              REST API Calls
                                    │
                                    ▼
                         ┌─────────────────────┐
                         │       Render        │
                         │ Node.js + Express   │
                         │      Backend        │
                         └──────────┬──────────┘
                                    │
                         Mongoose / MongoDB API
                                    │
                                    ▼
                         ┌─────────────────────┐
                         │    MongoDB Atlas    │
                         │  Persistent Data    │
                         └─────────────────────┘
```

---

## 📂 Project Structure

```text
LakshmiTrack/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │
│   ├── middleware/
│   │
│   ├── models/
│   │
│   ├── Routes/
│   │   ├── authRoutes.js
│   │   ├── incomeRoutes.js
│   │   ├── expenseRoutes.js
│   │   └── dashboardRoutes.js
│   │
│   ├── uploads/
│   │
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   └── lakshmitrack/
│       ├── src/
│       │   ├── components/
│       │   ├── pages/
│       │   ├── utils/
│       │   └── ...
│       ├── package.json
│       └── ...
│
└── README.md
```

---

## 🔌 API Endpoints

### Authentication

| Method | Endpoint                    | Description            |
| ------ | --------------------------- | ---------------------- |
| `POST` | `/api/v1/auth/register`     | Register a new user    |
| `POST` | `/api/v1/auth/login`        | Authenticate user      |
| `GET`  | `/api/v1/auth/getUser`      | Get authenticated user |
| `POST` | `/api/v1/auth/upload-image` | Upload profile image   |

### Income

| Method   | Endpoint                       | Description        |
| -------- | ------------------------------ | ------------------ |
| `POST`   | `/api/v1/income/add`           | Add income         |
| `GET`    | `/api/v1/income/get`           | Get all income     |
| `DELETE` | `/api/v1/income/:incomeID`     | Delete income      |
| `GET`    | `/api/v1/income/downloadexcel` | Export income data |

### Expense

| Method   | Endpoint                        | Description         |
| -------- | ------------------------------- | ------------------- |
| `POST`   | `/api/v1/expense/add`           | Add expense         |
| `GET`    | `/api/v1/expense/get`           | Get all expenses    |
| `DELETE` | `/api/v1/expense/:expenseID`    | Delete expense      |
| `GET`    | `/api/v1/expense/downloadexcel` | Export expense data |

### Dashboard

| Method | Endpoint            | Description          |
| ------ | ------------------- | -------------------- |
| `GET`  | `/api/v1/dashboard` | Fetch dashboard data |

---

## ⚙️ Environment Variables

### Backend

Create a `.env` file inside the `backend` directory:

```env
MONGO_URI=your_mongodb_atlas_connection_string
CLIENT_URL=http://localhost:5173
PORT=5000
JWT_SECRET=your_jwt_secret
```

> Never commit your `.env` file or expose database credentials in the repository.

### Frontend

The frontend uses the deployed backend URL as its API base URL:

```text
https://expense-tracker-backend-ys1h.onrender.com
```

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/adarsh-07-18/ExpenseTracker.git
cd ExpenseTracker
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file:

```env
MONGO_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
JWT_SECRET=your_secret
```

Start the backend:

```bash
npm start
```

For development:

```bash
npm run dev
```

The backend will run on:

```text
http://localhost:5000
```

---

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend/lakshmitrack
npm install
npm run dev
```

The frontend will be available at the local development URL shown by Vite.

---

## 🔒 Security

LakshmiTrack implements several security practices:

* JWT authentication
* Password hashing with bcrypt
* Protected backend routes
* Environment variables for secrets
* CORS configuration
* Database credentials kept outside source code

Sensitive configuration such as MongoDB credentials and JWT secrets should never be committed to GitHub.

---

## 📈 Future Improvements

Some planned improvements include:

* 📱 Fully responsive mobile-first interface
* 📊 Advanced financial analytics
* 📅 Monthly/yearly spending reports
* 🔔 Budget alerts and notifications
* 🎯 Custom spending limits
* 📈 More detailed charts and insights
* 🌙 Dark mode
* 📄 PDF financial reports
* ☁️ Automated database backups
* 🤖 AI-powered spending insights

---

## 🎯 Learning Outcomes

This project helped explore and implement:

* Full-stack MERN development
* REST API design
* JWT authentication
* MongoDB data modeling
* CRUD operations
* Middleware and CORS
* File uploads
* Excel file generation
* Environment-based configuration
* Git & GitHub workflows
* Cloud deployment
* Frontend-backend integration
* Persistent cloud database architecture

---

## 🌍 Deployment

### Frontend

**Vercel**

https://expense-tracker-one-mu-72.vercel.app/

### Backend

**Render**

https://expense-tracker-backend-ys1h.onrender.com

### Database

**MongoDB Atlas**

The database is hosted remotely and stores application data persistently.

---

## 👨‍💻 Author

**Adarsh Singh**

B.E. Information Technology

GitHub:
https://github.com/adarsh-07-18

---

## ⭐ Support

If you found this project useful or interesting, consider giving the repository a ⭐ on GitHub.

---

<p align="center">
  Built with ❤️ using the MERN Stack
</p>
