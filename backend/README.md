# Student Management System

## Project Description

A RESTful Student Management System built using Node.js, Express.js, and MongoDB. It allows users to perform CRUD operations on student records with search, sorting, pagination, validation, and error handling.

## Features

- Create Student
- Get All Students
- Get Student By ID
- Update Student
- Delete Student
- Search Students
- Sort Students
- Pagination
- Input Validation
- Duplicate Email Validation
- Global Error Handling
- Request Logger Middleware
- Request Timestamp Middleware
- 404 Route Handling

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- Express Validator
- express-async-handler
- dotenv
- Nodemon

## Project Structure

```text
backend
│
├── src
│   ├── controller
│   ├── middleware
│   ├── model
│   ├── routes
│   ├── services
│   └── validator
│
├── server.js
├── package.json
└── README.md
```

## Installation

```bash
git clone <repository-url>

cd backend

npm install

npm run dev
```

## Environment Variables

Create a `.env` file and add:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/students | Create Student |
| GET | /api/students | Get All Students |
| GET | /api/students/:id | Get Student By ID |
| PUT | /api/students/:id | Update Student |
| DELETE | /api/students/:id | Delete Student |


