# 🚀 LeadFlow CRM Deployment Guide

This guide explains how to deploy the LeadFlow CRM application using free hosting services.

---

# Deployment Architecture

```
Frontend (React + Vite)
        │
        ▼
     Vercel
        │
        ▼
Backend (Express API)
        │
        ▼
      Render
        │
        ▼
 MongoDB Atlas
```

---

# Prerequisites

Before deployment, make sure you have:

- GitHub Account
- MongoDB Atlas Account
- Render Account
- Vercel Account

---

# 1. Push Project to GitHub

Initialize Git (if not already done):

```bash
git init
git add .
git commit -m "Initial commit"
```

Create a repository on GitHub and push:

```bash
git remote add origin https://github.com/<your-username>/LeadFlowCRM.git
git branch -M main
git push -u origin main
```

---

# 2. MongoDB Atlas Setup

1. Create a free cluster.
2. Create a database user.
3. Allow your IP or use `0.0.0.0/0` during development.
4. Copy the MongoDB connection string.

Example:

```
mongodb+srv://username:password@cluster.mongodb.net/leadflowcrm
```

---

# 3. Backend Deployment (Render)

1. Login to Render.
2. Click **New + → Web Service**.
3. Connect your GitHub repository.
4. Select the **backend** folder.
5. Configure:

Build Command

```bash
npm install
```

Start Command

```bash
npm start
```

Runtime

```
Node.js
```

---

## Environment Variables

Add the following in Render:

```env
PORT=5000
NODE_ENV=production
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_secret
CLIENT_URL=https://your-vercel-app.vercel.app
```

---

# 4. Frontend Deployment (Vercel)

1. Login to Vercel.
2. Import your GitHub repository.
3. Select the **frontend** folder.
4. Configure:

Framework Preset

```
Vite
```

Build Command

```bash
npm run build
```

Output Directory

```
dist
```

---

## Frontend Environment Variable

```env
VITE_API_URL=https://your-render-app.onrender.com/api
```

---

# 5. Enable CORS

Backend:

```javascript
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
);
```

---

# 6. Verify Deployment

Check:

- Register a new user
- Login
- Create Lead
- Update Lead
- Delete Lead (Admin)
- Public Lead Form
- Dashboard
- Analytics
- Follow-ups

---

# 7. Live URLs

Frontend

```
https://your-project.vercel.app
```

Backend

```
https://your-project.onrender.com
```

API Base URL

```
https://your-project.onrender.com/api
```

---

# 8. Performance Tips

- Enable Gzip compression
- Use MongoDB indexes
- Optimize images
- Lazy load React routes
- Cache static assets
- Enable HTTP Keep-Alive

---

# 9. Security Checklist

- Store secrets in environment variables
- Never commit `.env`
- Use HTTPS
- Hash passwords with bcrypt
- Validate all input
- Verify JWT on protected routes
- Restrict CORS origin
- Sanitize request data

---

# 10. Troubleshooting

### CORS Error

Verify `CLIENT_URL` matches your Vercel domain.

### MongoDB Connection Failed

Check:

- Connection string
- Username/password
- Network access

### JWT Error

Verify `JWT_SECRET` is configured correctly.

### Build Failed

Delete `node_modules` and reinstall:

```bash
npm install
```

---

# Deployment Checklist

- [ ] MongoDB Atlas configured
- [ ] Backend deployed on Render
- [ ] Frontend deployed on Vercel
- [ ] Environment variables configured
- [ ] HTTPS enabled
- [ ] Public Lead Form tested
- [ ] Admin login tested
- [ ] Member login tested
- [ ] CRUD operations verified
- [ ] Analytics verified

---

# Live Build Requirement

Add the following footer to every page:

```
Built for Digital Heroes Training Task
```

Link:

https://digitalheroesco.com

---

# Final Submission

Include:

- GitHub Repository URL
- Frontend Live URL
- Backend Live URL
- Admin Credentials
- Member Credentials

---

**Built for Digital Heroes Training Task**

https://digitalheroesco.com