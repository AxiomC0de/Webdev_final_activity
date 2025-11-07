# 🚀 Quick Start Guide - Login System

## ⚡ Fast Setup (5 minutes)

### Step 1: Database Setup
1. Start XAMPP (Apache and MySQL)
2. Open phpMyAdmin: `http://localhost/phpmyadmin`
3. Click "Import" tab
4. Select file: `backend/src/migrations/setup_database.sql`
5. Click "Go"

✅ This creates the database with 2 default users:
- **Admin**: username=`admin`, password=`admin123`
- **Staff**: username=`staff`, password=`admin123`

### Step 2: Backend Setup
```powershell
cd backend
npm install
npm run dev
```

✅ Backend runs on: `http://localhost:4000`

### Step 3: Frontend Setup
```powershell
cd frontend
npm install
npm run dev
```

✅ Frontend runs on: `http://localhost:5173`

### Step 4: Test Login
1. Open browser: `http://localhost:5173`
2. You'll see the login page
3. Login with:
   - Username: `admin`
   - Password: `admin123`
4. You're in! 🎉

---

## 📋 Features Overview

### ✅ What's New
- **Login Page** - Beautiful Material-UI login form
- **Authentication** - JWT token-based security
- **Protected Routes** - Must login to access system
- **Role-Based Access** - Admin and Staff roles
- **User Management** - Admin can manage users
- **Auto Logout** - When token expires (8 hours)
- **Secure Passwords** - Bcrypt hashing

### 🔐 User Roles

#### Admin
- Full access to all features
- Can add/edit/delete users
- Can manage residents, households, incidents, documents
- Access to User Management page

#### Staff
- Can manage residents, households, incidents, documents
- Cannot access User Management

---

## 🎯 Key Files Created/Modified

### Backend
```
✅ backend/src/controllers/authController.js    (NEW)
✅ backend/src/middleware/authMiddleware.js     (NEW)
✅ backend/src/routes/auth.js                   (NEW)
✅ backend/src/migrations/schema.sql            (UPDATED)
✅ backend/src/migrations/setup_database.sql    (NEW)
✅ backend/src/index.js                         (UPDATED)
```

### Frontend
```
✅ frontend/src/api/authApi.js                  (NEW)
✅ frontend/src/pages/LoginPage.jsx             (NEW)
✅ frontend/src/pages/UsersPage.jsx             (NEW)
✅ frontend/src/App.jsx                         (UPDATED)
```

---

## 🔑 API Endpoints

### Public
- `POST /api/auth/login` - Login

### Authenticated
- `GET /api/auth/verify` - Verify token

### Admin Only
- `POST /api/auth/register` - Create user
- `GET /api/auth/users` - List all users
- `PUT /api/auth/users/:id` - Update user
- `DELETE /api/auth/users/:id` - Delete user

---

## 🧪 Testing

### Test Admin Login
1. Username: `admin`
2. Password: `admin123`
3. Should see "Users" menu (admin only)

### Test Staff Login
1. Username: `staff`
2. Password: `admin123`
3. Should NOT see "Users" menu

### Test Logout
1. Click "Logout" button in navbar
2. Should redirect to login page
3. Cannot access protected pages

---

## 🛠️ Troubleshooting

### ❌ "Invalid credentials"
- Check database is running (XAMPP)
- Run `setup_database.sql` again
- Verify users table exists

### ❌ CORS Error
- Backend must run on port 4000
- Frontend on port 5173 (default Vite)
- Check backend `index.js` has `cors()` enabled

### ❌ "No token provided"
- Clear browser localStorage
- Login again

### ❌ Database connection error
- Start XAMPP MySQL
- Check `.env` file in backend:
  ```env
  DB_HOST=localhost
  DB_USER=root
  DB_PASSWORD=
  DB_DATABASE=barangay_bis
  ```

---

## 🔒 Security Notes

✅ Passwords hashed with bcrypt (10 rounds)
✅ JWT tokens expire after 8 hours
✅ Tokens verified on every request
✅ Role-based access control
✅ Passwords never sent/stored in plain text

---

## 📝 Next Steps

Want to extend the system? Try:
- [ ] Add password reset
- [ ] Add email verification
- [ ] Add session timeout warning
- [ ] Add activity logs
- [ ] Add more granular permissions
- [ ] Add profile picture upload

---

## 🆘 Need Help?

Check these files for details:
- `LOGIN_SYSTEM_README.md` - Full documentation
- `backend/src/controllers/authController.js` - Backend logic
- `frontend/src/pages/LoginPage.jsx` - Login UI

---

**✨ You're all set! Happy coding!**
