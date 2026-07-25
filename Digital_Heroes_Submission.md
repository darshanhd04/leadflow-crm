# 🚀 LeadFlow CRM — Digital Heroes Training Task Final Submission Report

**Developer:** Darshan H D  
**Institution:** Siddaganga Institute of Technology  
**Project:** LeadFlow CRM (MERN Stack Lead Management Platform)  
**Task Brief:** Digital Heroes Training Task  

---

## 📌 Executive Summary

**LeadFlow CRM** is a complete, enterprise-grade Lead Management System built with the MERN stack (MongoDB Atlas, Express.js, React, Node.js). The application empowers sales and revenue teams to efficiently capture, assign, track, and convert leads through an automated pipeline. 

This project incorporates real-time analytics dashboards, JWT-based role-based access control (Admin vs. Member), automated activity auditing, follow-up scheduling, and a public-facing lead intake portal.

---

## 🌐 Live Production Links & Resources

- 💻 **Live Frontend Application (Vercel):** [https://leadflow-crm-swart.vercel.app/](https://leadflow-crm-swart.vercel.app/)
- ⚡ **Live Backend REST API (Render):** [https://leadflow-crm-mz1p.onrender.com/](https://leadflow-crm-mz1p.onrender.com/)
- 📂 **GitHub Source Code Repository:** [https://github.com/darshanhd04/leadflow-crm.git](https://github.com/darshanhd04/leadflow-crm.git)

---

## 🔑 Live Reviewer Credentials

The live deployment can be tested directly on Vercel using the credentials below, or by creating a new account via the **"Create Account"** tab on the sign-in portal:

| Email Address | Password | Role | Permissions |
| :--- | :--- | :--- | :--- |
| `darshan@example.com` | `123456` | `admin` | Full System Access (Manage Leads, Assign, Delete, Analytics) |
| `admin@gmail.com` | `123456` | `admin` | Full System Access |

---

## 🛠️ Key Technical Deliverables & Features

### 1. Authentication & Security
- **JWT Authentication:** Secure token generation and verification middleware.
- **Role-Based Access Control (RBAC):** `Admin` role (full system control, lead assignment, deletion) vs. `Member` role (assigned lead management, follow-ups).
- **Password Security:** Password hashing using `bcryptjs` with salt rounds.

### 2. Lead Management & Lifecycle Pipeline
- **Full Lead CRUD:** Create, read, edit, and delete client leads.
- **Search, Filter & Sort:** Filter leads by status (`New`, `Contacted`, `Qualified`, `Proposal Sent`, `Negotiation`, `Won`, `Lost`), acquisition source, and search terms.
- **Lead Assignment:** Assign leads to team members with assignment history tracking.

### 3. Follow-up Management & Task Scheduling
- **Task Categorization:** Automated breakdown into Today's Priority Follow-ups, Upcoming Scheduled Tasks, and Overdue Reminders.
- **Schedule Modal:** Interactive modal allowing team members to pick client leads, schedule exact `datetime-local` touchpoints, and enter task agendas.
- **1-Click Completion:** Inline "Done" completion action directly within task tables.

### 4. Real-time Analytics & Audit Log
- **Dashboard Metrics:** Summary cards for total leads, conversion rates, and revenue pipeline value.
- **Data Visualizations:** Interactive Recharts components (Status Donut Chart, Acquisition Source Bar Chart, and Monthly Acquisition Area Gradients).
- **Activity Audit Timeline:** Automated activity logging for lead creation, status changes, notes, and follow-up updates.

### 5. Public Intake Landing Page
- **Public Lead Portal (`/`):** High-converting intake form enabling external prospects to submit inquiries directly into the CRM database without requiring authentication.

---

## 🧪 Automated Testing Suite

The backend includes a Jest and Supertest automated test suite utilizing an in-memory database (`mongodb-memory-server`):

- **Authentication Suite:** Register and login tests.
- **Lead API Suite:** Lead creation, retrieval, and authorization tests.
- **Public Lead Suite:** Public submission endpoint validation.
- **Test Status:** 3 Test Suites Passed, 5/5 Tests Passed (100%).

---

## 🤖 AI Usage Statement

> **AI Disclosure:** Antigravity AI was utilized as an agentic pair-programming assistant throughout this project to accelerate development efficiency. It assisted in structuring the initial MERN repository boilerplate, configuring the `mongodb-memory-server` Jest testing environment, refining the Tailwind CSS design system tokens (`Plus Jakarta Sans` typography, glassmorphism, and color scales), and setting up deployment scripts for Render and Vercel.

---

## 📄 Submission Verification

- **Instagram Account Followed:** [@realshreyanshsingh](https://instagram.com/realshreyanshsingh)
- **Repository:** [https://github.com/darshanhd04/leadflow-crm.git](https://github.com/darshanhd04/leadflow-crm.git)
- **Live Vercel URL:** [https://leadflow-crm-swart.vercel.app/](https://leadflow-crm-swart.vercel.app/)
- **Live Render URL:** [https://leadflow-crm-mz1p.onrender.com/](https://leadflow-crm-mz1p.onrender.com/)

---
*Built for Digital Heroes Training Task • LeadFlow CRM © 2026*
