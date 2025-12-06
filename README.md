# Student Record Management System

A full-stack web application for managing student records with user authentication. Built with React (frontend), Node.js/Express (backend), and MySQL (database).

## Features

- **User Authentication**: Sign up and login functionality with secure password hashing
- **Student Records Management**: 
  - View all student records
  - Add new student records
  - Edit existing student records
  - Delete student records
- **Student Information Fields**:
  - Student ID
  - First Name
  - Last Name
  - Date of Birth
  - Email
  - Phone
  - Address
- **Protected Routes**: Only authenticated users can access the homepage
- **Logout Functionality**: Secure logout with session clearing

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **XAMPP** (for MySQL) - [Download](https://www.apachefriends.org/)
- **npm** (comes with Node.js)

## Setup Instructions

### 1. Start XAMPP and MySQL

1. Open XAMPP Control Panel
2. Start the **Apache** and **MySQL** services
3. Open phpMyAdmin (usually at `http://localhost/phpmyadmin`)
4. Create a new database named `student_records_db` (or use the name you prefer)

### 2. Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the `backend` directory:
   ```bash
   cp .env.example .env
   ```

4. Edit the `.env` file with your MySQL credentials:
   ```
   PORT=5000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=          (leave empty if no password, or enter your MySQL password)
   DB_NAME=student_records_db
   JWT_SECRET=your-secret-key-change-in-production
   ```

5. Start the backend server:
   ```bash
   npm start
   ```
   
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

   The backend server will run on `http://localhost:5000`

### 3. Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. (Optional) Create a `.env` file in the `frontend` directory if you need to change the API URL:
   ```
   REACT_APP_API_URL=http://localhost:5000/api
   ```

4. Start the React development server:
   ```bash
   npm start
   ```

   The frontend will run on `http://localhost:3000` and automatically open in your browser.

### 4. Database Tables

The application will automatically create the required database tables (`users` and `students`) when you first start the backend server. No manual SQL setup is required!

## Usage

1. **Sign Up**: 
   - Navigate to the signup page
   - Enter a username, email, and password (minimum 6 characters)
   - Click "Sign Up"

2. **Login**:
   - Enter your username and password
   - Click "Login"

3. **View Student Records**:
   - After logging in, you'll see the homepage with all student records
   - If no records exist, you'll see a button to add the first student

4. **Add Student Record**:
   - Click the "Add Student" button
   - Fill in all required fields
   - Click "Add Student" to save

5. **Edit Student Record**:
   - Click the "Edit" button on any student card
   - Modify the information
   - Click "Update Student" to save changes

6. **Delete Student Record**:
   - Click the "Delete" button on any student card
   - Confirm the deletion

7. **Logout**:
   - Click the "Logout" button in the header

## Project Structure

```
SA-bryle/
├── backend/
│   ├── server.js          # Express server and API routes
│   ├── package.json       # Backend dependencies
│   └── .env              # Environment variables (create this)
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── context/       # Auth context
│   │   ├── services/      # API service
│   │   ├── App.js
│   │   └── index.js
│   └── package.json       # Frontend dependencies
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Create a new user account
- `POST /api/auth/login` - Login user

### Students (Protected - requires authentication)
- `GET /api/students` - Get all students
- `GET /api/students/:id` - Get a single student
- `POST /api/students` - Create a new student
- `PUT /api/students/:id` - Update a student
- `DELETE /api/students/:id` - Delete a student

## Troubleshooting

### Backend won't start
- Make sure MySQL is running in XAMPP
- Check that the database name in `.env` matches the one you created
- Verify MySQL credentials in `.env` file

### Frontend can't connect to backend
- Ensure the backend server is running on port 5000
- Check that `REACT_APP_API_URL` in frontend `.env` matches your backend URL
- Check browser console for CORS errors

### Database connection errors
- Verify MySQL is running in XAMPP
- Check database name and credentials
- Ensure the database exists in phpMyAdmin

## Security Notes

- Change the `JWT_SECRET` in production to a strong, random string
- Never commit `.env` files to version control
- Use strong passwords for production databases
- Consider adding rate limiting and additional security measures for production use

## Technologies Used

- **Frontend**: React, React Router, Axios
- **Backend**: Node.js, Express.js
- **Database**: MySQL
- **Authentication**: JWT (JSON Web Tokens), bcryptjs
- **Styling**: CSS3 with modern design

## License

This project is open source and available for educational purposes.

