# 🔧 Fix: "Unknown column 'photo' in 'field list'" Error

## Problem
The database is missing the `photo` column that the application needs to store resident photos.

## Solution

### Option 1: Add Photo Column to Existing Database (Keeps Your Data)
If you already have residents in your database and want to keep them:

1. Open phpMyAdmin: `http://localhost/phpmyadmin`
2. Select database `barangay_bis`
3. Click "SQL" tab
4. Copy and paste this SQL:

```sql
ALTER TABLE residents 
ADD COLUMN photo VARCHAR(255) AFTER email;
```

5. Click "Go"
6. Done! Your data is safe and the photo column is added.

### Option 2: Recreate Database (Fresh Start)
If you don't mind starting fresh:

1. Open phpMyAdmin: `http://localhost/phpmyadmin`
2. Select database `barangay_bis`
3. Click "Import" tab
4. Choose file: `backend/src/migrations/setup_database.sql`
5. Click "Go"

OR run this SQL in phpMyAdmin:

```sql
DROP DATABASE IF EXISTS barangay_bis;
CREATE DATABASE barangay_bis;
USE barangay_bis;

-- Then import setup_database.sql
```

### Option 3: Quick SQL Fix (Run in phpMyAdmin SQL Tab)
```sql
USE barangay_bis;

ALTER TABLE residents 
ADD COLUMN IF NOT EXISTS photo VARCHAR(255) AFTER email;
```

## Verify the Fix

After running the SQL, verify the column exists:

```sql
DESCRIBE residents;
```

You should see the `photo` column in the table structure.

## Test Adding a Resident

1. Restart your backend server (if running):
   ```powershell
   # Press Ctrl+C to stop
   npm run dev
   ```

2. Try adding a resident again with a photo
3. The error should be gone! ✅

## What Changed

### Updated Files:
- ✅ `schema.sql` - Added `photo VARCHAR(255)` column
- ✅ `setup_database.sql` - Added `photo VARCHAR(255)` column
- ✅ `add_photo_column.sql` - NEW migration file to add column safely

### Database Schema Now Includes:
```sql
CREATE TABLE residents (
  id INT AUTO_INCREMENT PRIMARY KEY,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  middle_name VARCHAR(100),
  dob DATE,
  gender ENUM('Male','Female','Other'),
  civil_status VARCHAR(50),
  place_of_birth VARCHAR(200),
  address VARCHAR(255),
  household_no VARCHAR(50),
  phone VARCHAR(50),
  email VARCHAR(100),
  photo VARCHAR(255),  -- ← NEW COLUMN ADDED
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## That's It!

Now you can upload resident photos without any errors! 📸✅
