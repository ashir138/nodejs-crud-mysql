# Node.js CRUD with MySQL

A simple and modular RESTful CRUD API built with **Node.js**, **Express**, and **MySQL**. This project connects to a MySQL database (via **MAMP/phpMyAdmin**) and allows basic operations like creating, reading, updating, and deleting student records.

## 🔧 Technologies Used

- Node.js
- Express.js
- MySQL (with MAMP & phpMyAdmin)
- dotenv
- morgan
- colors

---

## 📁 Project Structure

```

nodejs-crud-mysql/
│
├── config/
│   └── db.js              # MySQL connection using promises
│
├── controllers/
│   └── studentController.js   # Controller functions (CRUD logic)
│
├── routes/
│   └── studentRoutes.js       # API routes
│
├── server.js              # Main server file
├── .env                   # Environment variables
└── package.json

````

---

## 🚀 Features

- ✅ Create new student records
- 📖 Get all student records
- 🔍 Get a student by ID
- 📝 Update student data *(can be added)*
- ❌ Delete student records *(can be added)*
- 📦 JSON-based request/response
- 🛠 Easy to extend

---

## 📦 Installation & Setup

### Prerequisites:

- Node.js installed
- MAMP (or any MySQL server) running locally
- MySQL Database named `school` with a table `students`

### 1. Clone the Repo

```bash
git clone https://github.com/your-username/nodejs-crud-mysql.git
cd nodejs-crud-mysql
````

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure `.env`

Create a `.env` file in the root:

```
PORT=8080
DB_HOST=localhost
DB_PORT=8889
DB_USER=root
DB_PASSWORD=root
DB_NAME=school
```

> ⚠️ Adjust `DB_PORT`, `DB_USER`, and `DB_PASSWORD` as per your **MAMP/phpMyAdmin** configuration.

### 4. Setup Database

Run this SQL in your MAMP MySQL/phpMyAdmin:

```sql
CREATE DATABASE IF NOT EXISTS school;

USE school;

CREATE TABLE students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  roll_no VARCHAR(50),
  fees DECIMAL(10,2),
  classs VARCHAR(50),
  medium VARCHAR(50)
);
```

---

## 🚦 Start the Server

```bash
npm start
```

The server will run at: `http://localhost:8080`

---

## 📬 API Endpoints

### Base URL:

```
/api/v1/student
```

| Method | Route     | Description          |
| ------ | --------- | -------------------- |
| GET    | /getall   | Get all students     |
| GET    | /get/\:id | Get a student by ID  |
| POST   | /create   | Create a new student |

---

## 🧪 Example Request (POST /create)

```json
{
  "name": "Ali Ashir",
  "roll_no": "CS-101",
  "fees": 4500,
  "classs": "10th",
  "medium": "English"
}
```

---

## 📂 Future Improvements

* Add `PUT` and `DELETE` routes
* Add request validation (e.g. using Joi)
* Connect to frontend (React/Vue)
* Dockerize the app

---

## 🤝 Contributing

Feel free to fork this repository and submit pull requests!

---

## 📝 License

This project is open-source and available under the [MIT License](LICENSE).

```

