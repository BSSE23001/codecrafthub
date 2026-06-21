# 📚 CodeCraftHub

## 🧾 Project Overview

**CodeCraftHub** is a simple Node.js + Express REST API that helps developers track their learning goals and courses.
It uses a **JSON file instead of a database**, making it perfect for beginners learning backend development, REST APIs, and file handling in Node.js.

---

## ✨ Features

- Create, read, update, and delete courses (CRUD)
- File-based storage using `courses.json`
- Auto-generated course IDs
- Input validation (required fields, date format, status check)
- Automatic file creation if it doesn't exist
- Simple REST API (no authentication or database required)

---

## 📦 Installation

### 1. Clone the project

```bash
git clone https://github.com/your-username/codecrafthub.git
cd codecrafthub
```

### 2. Install dependencies

```bash
npm install
```

---

## ▶️ How to Run the Application

Start the server using:

```bash
npm start
```

Server will run on:

```text
http://localhost:5000
```

---

## 📡 API Endpoints Documentation

Base URL:

```text
http://localhost:5000/api/courses
```

---

## 📌 1. Get All Courses

### Request

```http
GET /api/courses
```

### Example

```bash
curl http://localhost:5000/api/courses
```

---

## 📌 2. Get Course by ID

### Request

```http
GET /api/courses/:id
```

### Example

```bash
curl http://localhost:5000/api/courses/1
```

---

## 📌 3. Create a New Course

### Request

```http
POST /api/courses
```

### Body

```json
{
  "name": "Node.js Basics",
  "description": "Learn Express and REST APIs",
  "target_date": "2026-09-01",
  "status": "Not Started"
}
```

### Example

```bash
curl -X POST http://localhost:5000/api/courses \
-H "Content-Type: application/json" \
-d '{
  "name": "Node.js Basics",
  "description": "Learn Express and REST APIs",
  "target_date": "2026-09-01",
  "status": "Not Started"
}'
```

---

## 📌 4. Update a Course (Full Update)

### Request

```http
PUT /api/courses/:id
```

### Example

```bash
curl -X PUT http://localhost:5000/api/courses/1 \
-H "Content-Type: application/json" \
-d '{
  "name": "Advanced Node.js",
  "description": "Deep dive into backend development",
  "target_date": "2026-10-01",
  "status": "In Progress"
}'
```

---

## 📌 5. Delete a Course

### Request

```http
DELETE /api/courses/:id
```

### Example

```bash
curl -X DELETE http://localhost:5000/api/courses/1
```

---

## ⚠️ Data Rules

Each course must include:

- `name` → required
- `description` → required
- `target_date` → required (format: YYYY-MM-DD)
- `status` → required
  - Allowed values:
    - "Not Started"
    - "In Progress"
    - "Completed"

---

## 🧠 Troubleshooting

### ❌ Server not starting

- Make sure Node.js is installed:

```bash
node -v
```

---

### ❌ Port already in use

Change port in `app.js`:

```javascript
const PORT = 5001;
```

---

### ❌ courses.json errors

If file breaks, delete it and restart server. It will auto-recreate.

---

### ❌ Invalid JSON request error

Make sure headers are correct:

```http
Content-Type: application/json
```

---

## 🚀 Future Improvements

- Add PATCH endpoint (update only status)
- Add pagination and search
- Add database (MongoDB)
- Add authentication (JWT)
- Add frontend dashboard

---
