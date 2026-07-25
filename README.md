# 🚀 LeadFlow CRM

> A modern Lead Management System built with the MERN Stack for managing sales leads, tracking customer interactions, assigning leads, scheduling follow-ups, and analyzing sales performance.

---

## 📌 Built For

This project was developed as part of the **Digital Heroes Training Task**.

**Live Demo:** (Add after deployment)

**Frontend:** https://your-frontend-url.vercel.app

**Backend:** https://your-backend-url.onrender.com

---

## 🔗 Digital Heroes

Built for **Digital Heroes Training Task**

https://digitalheroesco.com

---

# 📖 Project Overview

LeadFlow CRM is a complete Lead Management System that enables sales teams to efficiently manage customer leads from capture to conversion.

The application provides authentication, role-based authorization, lead assignment, follow-up scheduling, activity tracking, analytics dashboards, and public lead capture.

---

# ✨ Features

## Authentication

- JWT Authentication
- Secure Login
- Register
- Logout
- Protected Routes

---

## Role Based Access

### Admin

- Manage Users
- Manage Leads
- Assign Leads
- View Analytics
- Delete Leads

### Member

- View Assigned Leads
- Update Lead Status
- Add Notes
- Manage Follow-ups

---

## Lead Management

- Create Lead
- Update Lead
- Delete Lead
- Search Leads
- Filter Leads
- Sort Leads
- Pagination

---

## Lead Lifecycle

Lead Status Pipeline

- New
- Contacted
- Qualified
- Proposal Sent
- Negotiation
- Won
- Lost

---

## Lead Assignment

- Assign Leads to Members
- Change Owner
- Track Assignment History

---

## Notes

- Add Notes
- Timestamped Notes
- User Information

---

## Activity Timeline

Tracks

- Lead Created
- Lead Updated
- Assignment Changed
- Notes Added
- Status Changed

---

## Follow-ups

- Schedule Follow-ups
- Upcoming Follow-ups
- Completed Follow-ups
- Missed Follow-ups

---

## Dashboard

- Total Leads
- Won Leads
- Lost Leads
- Monthly Statistics
- Source Analytics
- Status Analytics
- Recent Activities

---

## Public Lead Form

Anyone can submit a lead using the public lead capture form.

POST

```
/api/public/leads
```

---

# 🛠 Tech Stack

## Frontend

- React
- Vite
- Tailwind CSS
- React Router
- Axios
- React Toastify
- Recharts

---

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt

---

## Database

MongoDB Atlas

---

# 📂 Project Structure

```
LeadFlowCRM
│
├── backend
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── services
│   ├── utils
│   └── server.js
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── hooks
│   │   ├── context
│   │   └── utils
│
├── tests
│
├── docs
│
└── README.md
```

---

# 🔒 Authentication

Uses JWT Authentication.

Authorization Header

```
Authorization: Bearer <token>
```

---

# 👥 User Roles

| Role | Permission |
|-------|------------|
| Admin | Full Access |
| Member | Assigned Leads Only |

---

# 📊 API Features

- REST API
- JSON Responses
- Pagination
- Filtering
- Sorting
- Search
- Validation
- Proper HTTP Status Codes

---

# ⚙ Environment Variables

Backend

```
PORT=5000

MONGO_URI=your_mongodb_uri

JWT_SECRET=your_secret

CLIENT_URL=http://localhost:5173
```

Frontend

```
VITE_API_URL=http://localhost:5000/api
```

---

# 🚀 Installation

## Clone Repository

```bash
git clone https://github.com/yourusername/LeadFlowCRM.git
```

---

## Backend

```bash
cd backend

npm install

npm run dev
```

---

## Frontend

```bash
cd frontend

npm install

npm run dev
```

---

# 🧪 Testing

Run

```bash
npm test
```

Includes

- Authentication Tests
- Authorization Tests
- Lead CRUD Tests
- Public Lead Tests

---

# 📖 API Documentation

See

```
docs/API_DOCUMENTATION.md
```

---

# 📦 Deployment

Frontend

Vercel

Backend

Render

Database

MongoDB Atlas

---

# 📸 Screenshots

Add screenshots after deployment.

Dashboard

Login

Lead List

Lead Details

Analytics

Settings

Public Lead Form

---

# 🔮 Future Enhancements

- Email Notifications
- SMS Integration
- File Uploads
- Team Chat
- AI Lead Scoring
- CSV Import
- Export Reports
- Dark Mode
- Mobile App

---

# 🤝 Contributing

Contributions are welcome.

Fork the repository.

Create a feature branch.

Commit your changes.

Open a Pull Request.

---

# 📄 License

This project is licensed under the MIT License.

---

# 👨‍💻 Developer

Darshan H D

MCA Student

Siddaganga Institute of Technology

GitHub:
https://github.com/darshanhd04

LinkedIn:
https://linkedin.com/in/darshan-h-d-919277349

---

# ❤️ Acknowledgement

Built for **Digital Heroes Training Task**

https://digitalheroesco.com