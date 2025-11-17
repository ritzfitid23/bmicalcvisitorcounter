# Visitor Counter Backend

Simple Node.js backend API for counting visitors.  
Each time the frontend calls the `/api/visit` endpoint, the backend increments a counter stored in **Firebase Realtime Database** and returns the updated value.

- Portfolio React app (misalnya BMI Calculator)
- Simple landing page visitor analytics
- Demo fullstack (React + Node + Firebase)

---

## ✨ Features

- `GET /api/visit` → increments global visitor count and returns latest value
- Uses **Firebase Admin SDK** (secure, server-side only)
- Built with **Express.js**
- Ready to run:
  - locally (development)
  - on a VPS / VM (e.g., Google Compute Engine)
  - or Cloud Run / Railway (containerized)

---

## 🧱 Tech Stack

- **Node.js** (>= 18 recommended)
- **Express.js**
- **firebase-admin**
- **Firebase Realtime Database**

---

## 📁 Project Structure (Backend)

```txt
backend/
  ├── app.js
  ├── package.json
  ├── package-lock.json
  ├── serviceAccountKey.json   # DO NOT COMMIT
  └── README.md
```
