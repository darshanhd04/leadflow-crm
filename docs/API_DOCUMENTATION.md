# LeadFlow CRM API Documentation

## Base URL

### Local Development

```
http://localhost:5000/api
```

### Production

```
https://your-render-app.onrender.com/api
```

---

# Authentication

All protected endpoints require a JWT token.

Header

```
Authorization: Bearer <JWT_TOKEN>
```

---

# Authentication APIs

## Register User

### POST

```
/auth/register
```

### Request

```json
{
  "fullName": "Darshan H D",
  "email": "darshan@gmail.com",
  "password": "123456"
}
```

### Success Response

Status Code

```
201 Created
```

```json
{
  "success": true,
  "token": "JWT_TOKEN",
  "user": {
    "_id": "65abc123",
    "fullName": "Darshan H D",
    "email": "darshan@gmail.com",
    "role": "member"
  }
}
```

---

## Login

### POST

```
/auth/login
```

### Request

```json
{
  "email": "darshan@gmail.com",
  "password": "123456"
}
```

### Success Response

```
200 OK
```

```json
{
  "success": true,
  "token": "JWT_TOKEN",
  "user": {
    "_id": "65abc123",
    "fullName": "Darshan H D",
    "email": "darshan@gmail.com",
    "role": "admin"
  }
}
```

---

## Get Logged In User

### GET

```
/auth/me
```

Authentication Required

Response

```
200 OK
```

---

# Lead APIs

---

## Create Lead

### POST

```
/leads
```

Authentication Required

### Request

```json
{
  "name": "John Doe",
  "email": "john@gmail.com",
  "phone": "9876543210",
  "company": "ABC Pvt Ltd",
  "source": "Website",
  "status": "New",
  "priority": "High"
}
```

Response

```
201 Created
```

---

## Get All Leads

### GET

```
/leads
```

Supports

```
?page=1

?limit=10

?search=john

?status=Qualified

?priority=High

?sort=createdAt
```

Response

```
200 OK
```

---

## Get Single Lead

### GET

```
/leads/:id
```

Response

```
200 OK
```

---

## Update Lead

### PUT

```
/leads/:id
```

Response

```
200 OK
```

---

## Delete Lead

### DELETE

```
/leads/:id
```

Admin Only

Response

```
200 OK
```

---

# Notes

## Add Note

### POST

```
/leads/:id/notes
```

Request

```json
{
  "text": "Customer requested callback tomorrow."
}
```

Response

```
201 Created
```

---

## Get Notes

### GET

```
/leads/:id/notes
```

---

# Follow-Up APIs

## Create Follow-Up

### POST

```
/followups
```

Request

```json
{
  "leadId": "65abc123",
  "date": "2026-08-01",
  "note": "Demo meeting"
}
```

---

## Get All Follow-Ups

### GET

```
/followups
```

---

## Update Follow-Up

### PUT

```
/followups/:id
```

---

## Delete Follow-Up

### DELETE

```
/followups/:id
```

---

# Analytics APIs

## Dashboard Statistics

### GET

```
/dashboard/stats
```

Response

```
200 OK
```

Returns

- Total Leads
- Converted Leads
- Lost Leads
- Active Leads

---

## Monthly Analytics

### GET

```
/analytics/monthly
```

---

## Lead Source Analytics

### GET

```
/analytics/source
```

---

## Status Analytics

### GET

```
/analytics/status
```

---

## Summary Analytics

### GET

```
/analytics/summary
```

---

# Public Lead Capture

## Submit Public Lead

### POST

```
/public/leads
```

Authentication

```
No
```

Request

```json
{
  "name": "John",
  "email": "john@gmail.com",
  "phone": "9999999999",
  "company": "XYZ Pvt Ltd",
  "message": "Need CRM Demo"
}
```

Response

```
201 Created
```

---

# Pagination

Example

```
GET /api/leads?page=2&limit=10
```

---

# Filtering

```
GET /api/leads?status=Qualified
```

```
GET /api/leads?priority=High
```

```
GET /api/leads?assignedTo=USER_ID
```

---

# Searching

```
GET /api/leads?search=John
```

---

# Sorting

```
GET /api/leads?sort=createdAt
```

```
GET /api/leads?sort=name
```

---

# HTTP Status Codes

| Code | Meaning |
|------|----------|
|200|OK|
|201|Created|
|400|Bad Request|
|401|Unauthorized|
|403|Forbidden|
|404|Not Found|
|409|Conflict|
|500|Internal Server Error|

---

# Error Response

```json
{
    "success": false,
    "message": "Unauthorized"
}
```

---

# Authorization Matrix

| API | Admin | Member |
|------|--------|---------|
|Create Lead|✅|✅|
|Update Lead|✅|✅|
|Delete Lead|✅|❌|
|Assign Lead|✅|❌|
|View Dashboard|✅|✅|
|Analytics|✅|✅|
|Public Lead Form|✅|✅|

---

# API Version

Current Version

```
v1
```

---

# Built For

Digital Heroes Training Task

https://digitalheroesco.com