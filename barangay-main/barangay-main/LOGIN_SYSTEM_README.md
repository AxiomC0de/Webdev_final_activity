# Login System Setup Instructions

## Overview
A complete authentication system has been added to the Barangay Information System with support for Admin and Staff roles.

## Database Setup

1. **Run the updated schema.sql in phpMyAdmin or MySQL Workbench:**
   - Open XAMPP and start Apache and MySQL
   - Go to `http://localhost/phpmyadmin`
   - Import or run the SQL file: `backend/src/migrations/schema.sql`
   - This will create a `users` table and add default users

## Default User Accounts

### Admin Account
- **Username:** admin
- **Password:** admin123
- **Email:** admin@barangay.com
- **Role:** admin
- **Permissions:** Full access including user management

### Staff Account
- **Username:** staff
- **Password:** admin123
- **Email:** staff@barangay.com
- **Role:** staff
- **Permissions:** Access to all pages except user management

## Backend Configuration

1. **Environment Variables (.env file in backend folder):**
   ```env
   PORT=4000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=
   DB_DATABASE=barangay_bis
   DB_PORT=3306
   JWT_SECRET=your-secret-key-change-in-production
   ```

2. **New Dependencies Installed:**
   - `bcryptjs` - Password hashing
   - `jsonwebtoken` - JWT token generation and verification

3. **New Backend Files:**
   - `backend/src/controllers/authController.js` - Authentication logic
   - `backend/src/middleware/authMiddleware.js` - Token verification middleware
   - `backend/src/routes/auth.js` - Authentication routes

## Frontend Changes

1. **New Files:**
   - `frontend/src/api/authApi.js` - Authentication API calls
   - `frontend/src/pages/LoginPage.jsx` - Login page component

2. **Updated Files:**
   - `frontend/src/App.jsx` - Added authentication logic and protected routes

## How to Run

### Start Backend:
```bash
cd backend
npm install
npm run dev
```

### Start Frontend:
```bash
cd frontend
npm install
npm run dev
```

## Features Implemented

### Authentication
- ✅ Login with username and password
- ✅ JWT token-based authentication
- ✅ Automatic token verification on app load
- ✅ Logout functionality
- ✅ Protected routes (requires login)
- ✅ Password hashing with bcrypt

### User Management (Admin Only)
- ✅ Register new users
- ✅ View all users
- ✅ Update user information
- ✅ Delete users
- ✅ Role-based access control

## API Endpoints

### Public Routes
- `POST /api/auth/login` - User login

### Protected Routes (Requires Authentication)
- `GET /api/auth/verify` - Verify JWT token

### Admin Only Routes
- `POST /api/auth/register` - Register new user
- `GET /api/auth/users` - Get all users
- `PUT /api/auth/users/:id` - Update user
- `DELETE /api/auth/users/:id` - Delete user

## Security Features

1. **Password Security:**
   - Passwords are hashed using bcryptjs (10 salt rounds)
   - Passwords are never stored or returned in plain text

2. **Token Security:**
   - JWT tokens expire after 8 hours
   - Tokens are verified on every protected route
   - Invalid/expired tokens automatically logout users

3. **Role-Based Access:**
   - Admin: Full access to all features
   - Staff: Access to main features (residents, households, incidents, documents)

## Testing the Login System

1. Start both backend and frontend servers
2. Navigate to `http://localhost:5173` (or your Vite port)
3. You'll be redirected to the login page
4. Login with default credentials:
   - **Admin:** username: `admin`, password: `admin123`
   - **Staff:** username: `staff`, password: `admin123`
5. After successful login, you'll see the user's name and role in the navbar
6. Click "Logout" to end the session

## Customization

### Change Default Passwords
To create a new password hash:
```javascript
const bcrypt = require('bcryptjs');
const password = 'your-new-password';
const hash = bcrypt.hashSync(password, 10);
console.log(hash);
```

Then update the hash in `schema.sql` or directly in the database.

### Add More Users
Login as admin and use the user management API endpoints to add new users programmatically, or insert directly into the database using SQL.

## Troubleshooting

### "Invalid credentials" error
- Check that the database is running (XAMPP MySQL)
- Verify the users table exists and has the default users
- Check the password hash matches

### "No token provided" error
- Clear browser localStorage
- Login again to get a new token

### CORS errors
- Ensure backend is running on port 4000
- Check that CORS is enabled in `backend/src/index.js`

### Database connection errors
- Verify XAMPP MySQL is running
- Check .env file database credentials
- Ensure database `barangay_bis` exists

## Next Steps

You can extend the authentication system by:
1. Adding password reset functionality
2. Implementing email verification
3. Adding more granular permissions
4. Creating a user management page in the frontend
5. Adding activity logging
6. Implementing session timeout warnings
