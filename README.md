# Employee Management System

A full-stack Employee Management System built using:

- HTML
- CSS
- JavaScript
- Node.js
- Express.js
- PostgreSQL

---

# 🚀 Features

- Add Employee
- View Employees
- Delete Employee
- Update Employee
- PostgreSQL Database Integration
- REST API Backend
- Responsive UI

---

# 🛠 Technologies Used

## Frontend
- HTML
- CSS
- JavaScript

## Backend
- Node.js
- Express.js

## Database
- PostgreSQL

---

# 📁 Project Structure

```text
employee-management/
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── server.js
├── package.json
├── employee.sql
└── README.md
```

---

# ⚙️ Installation

## 1 Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/employee-management-portal.git
```

---

## 2 Move Into Project Folder

```bash
cd employee-management-portal
```

---

## 3 Install Dependencies

```bash
npm install
```

---

# 🗄 Database Setup

Create PostgreSQL database:

```sql
CREATE DATABASE employee_db;
```

Create employees table:

```sql
CREATE TABLE employees (

    id SERIAL PRIMARY KEY,

    name VARCHAR(100),

    email VARCHAR(100),

    department VARCHAR(100),

    salary INTEGER
);
```

Insert sample data:

```sql
INSERT INTO employees
(name, email, department, salary)

VALUES

('Rahul Sharma', 'rahul@gmail.com', 'HR', 35000),

('Priya Verma', 'priya@gmail.com', 'Finance', 42000),

('Amit Kumar', 'amit@gmail.com', 'IT', 50000);
```

---

# 🔧 Configure PostgreSQL

Open:

```text
server.js
```

Update PostgreSQL password:

```javascript
password: 'YOUR_PASSWORD'
```

---

# ▶️ Run Project

Start server:

```bash
node server.js
```

Server runs on:

```text
http://localhost:5000
```

---

# 📌 API Endpoints

## GET Employees

```http
GET /employees
```

## ADD Employee

```http
POST /employees
```

## UPDATE Employee

```http
PUT /employees/:id
```

## DELETE Employee

```http
DELETE /employees/:id
```

---

# 📸 Project Output

- Employee records displayed in table
- Add/Delete functionality
- PostgreSQL database storage

---

# 📚 Learning Outcomes

- CRUD Operations
- REST APIs
- PostgreSQL Integration
- Backend Development
- Full Stack Development

---

# 👨‍💻 Author

Raj Verma

---

# ⭐ Future Improvements

- Login Authentication
- Search Feature
- Dashboard
- Attendance System
- JWT Authentication
- Export Reports
