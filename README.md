# MERN Examination System

A full-stack Online Examination Management System developed using the MERN stack (MongoDB, Express.js, React.js and Node.js).

The application provides three different user roles: Admin, Teacher and Student, each with dedicated dashboards and functionality.

## Features

### Admin Dashboard
- Manage students and teachers.
- Manage subjects.
- Manage examinations.
- View examination results.
- Search and monitor examination records.
- Dynamic dashboard statistics.

### Teacher Dashboard
- Create, edit and publish examinations.
- Set examination duration.
- Configure examination start and end dates and times.
- Add, edit and delete questions.
- View examination results.
- Search results by student, subject and examination.

### Student Dashboard
- View available examinations.
- Check examination schedules.
- Attempt published examinations.
- Automatic answer evaluation.
- View examination scores and results.
- Track examination history.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js, Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | JWT |
| API Requests | Axios |
| Routing | React Router |

## Project Setup

### 1. Clone Repository

```bash
git clone https://github.com/DEvIL-coderr/MERN_Examination_System.git
cd MERN_Examination_System
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory.

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/examinationSystem
JWT_SECRET=your_secret_key
```

Use the exact MongoDB environment variable expected by your database configuration.

Start backend:

```bash
npm run dev
```

Alternatively:

```bash
node server.js
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the Vite URL shown in your terminal, normally:

`http://localhost:5173`

## Login System

The application supports three roles:

**Administrator**
- Complete system management.
- Student and teacher management.
- Subject and examination management.
- Overall result monitoring.

**Teacher**
- Examination creation and management.
- Question management.
- Student performance monitoring.

**Student**
- Examination participation.
- Result monitoring.
- Personal dashboard.

### Admin Login Guide

1. Start the backend and frontend.
2. Open the application login page.
3. Enter the administrator email and password configured in the project's MongoDB database.
4. Log in to access the Admin Dashboard.

Note: Administrator credentials depend on the local database setup. No default administrator password is published here. Never publish real passwords or production credentials in a public repository.

## Examination Workflow

1. Teacher creates an examination.
2. Teacher configures duration and examination schedule.
3. Teacher adds questions and correct answers.
4. Teacher publishes the examination.
5. Students access the examination during its scheduled availability.
6. Students submit their answers.
7. Backend evaluates answers automatically.
8. Results are stored in MongoDB.
9. Teachers and administrators can monitor results according to their permissions.

## Security

- JWT-based authentication.
- Role-based route authorization.
- Protected backend APIs.
- Server-side examination availability validation.
- Environment-based configuration.

## Developer

**GitHub:** https://github.com/DEvIL-coderr

## License

No license has been specified yet.