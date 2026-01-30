🔄 Google Sheet ↔ MySQL Live Sync System

A production-style application that provides real-time, two-way synchronization between a Google Sheet and a MySQL database, along with a React + TypeScript frontend to visualize synced data.

This project focuses on reliability, security, scalability, and real-world engineering practices, rather than a simple demo.

📌 Problem Statement

Build a system that creates a live 2-way data sync between a Google Sheet and a MySQL database such that:

Any update in Google Sheets reflects in MySQL

Data remains consistent during concurrent edits

The system handles different table structures safely

A simple interface allows testing the sync in real time

🧠 Solution Summary

This solution uses an event-driven architecture:

Google Sheet edits trigger an installable Apps Script

Data is sent to a backend via HTTP webhook

Backend performs idempotent upserts into MySQL

Frontend fetches data from backend and displays it live

🏗️ Architecture Diagram
Google Sheet
   │
   │ (Installable onEdit Trigger)
   ▼
Google Apps Script
   │
   │ (Webhook via ngrok)
   ▼
Node.js + Express Backend
   │
   ├── Upsert data into MySQL
   └── Expose REST API
           │
           ▼
     React + TypeScript Frontend

🛠 Tech Stack
Backend

Node.js

Express.js

MySQL

mysql2

dotenv

Frontend

React

TypeScript

Vite

Others

Google Apps Script

ngrok (for local webhook exposure)

📄 Google Sheet Structure
| row_id | name | salary | department |
|--------|------|--------|------------|
|        | Ravi | 60000  | IT         |


row_id is auto-generated (UUID)

Users never manually edit row_id

UUID ensures safe updates and deduplication

🔁 How Synchronization Works
1️⃣ Sheet → Database

Editing any cell triggers an installable Apps Script

If row_id is missing, a UUID is generated

Row data is sent to backend as JSON

Backend performs UPSERT into MySQL

2️⃣ Database → Frontend

Backend exposes GET /sync/data

Frontend fetches and displays MySQL data in a table

🔐 Security Practices

No secrets committed to GitHub

Database credentials stored in .env

.env excluded via .gitignore

.env.example included for setup

Dedicated DB user instead of root access

🧪 Local Setup Instructions
1️⃣ Clone Repository
git clone https://github.com/<your-username>/sheet-mysql-sync.git
cd sheet-mysql-sync

2️⃣ Database Setup
CREATE DATABASE syncdb;
USE syncdb;

CREATE TABLE sheet_data (
  row_id VARCHAR(36) PRIMARY KEY,
  name VARCHAR(100),
  salary INT,
  department VARCHAR(100),
  _source VARCHAR(20),
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ON UPDATE CURRENT_TIMESTAMP
);

3️⃣ Backend Setup
cd backend
npm install


Create .env:

DB_HOST=localhost
DB_USER=syncuser
DB_PASSWORD=your_password
DB_NAME=syncdb
PORT=4000


Start backend:

node src/server.js

4️⃣ Frontend Setup
cd frontend
npm install
npm run dev


Open:

http://localhost:5173

5️⃣ Google Apps Script Setup

Open Google Sheet

Go to Extensions → Apps Script

Paste the provided script

Create an installable trigger (On Edit)

🎥 Demo Video

The demo video is recorded without narration and visually demonstrates:

Editing data in Google Sheet

Backend receiving updates

MySQL table updating

Frontend displaying synced data

(Video link included in submission email)

⚠️ Edge Cases Considered

Partial row edits (cell-based triggers)

Multiple users editing simultaneously

Duplicate updates avoided via UUID

Secure secret handling

Manual cleanup of orphan DB rows

📈 Scalability & Future Improvements

Full MySQL → Sheet bi-directional sync

Delete reconciliation automation

Conflict resolution using versioning

Message queues for high-volume sync

WebSockets for real-time frontend updates

👨‍💻 Author

Subhadip Mahanty
B.Tech (CSE), MMMUT Gorakhpur

