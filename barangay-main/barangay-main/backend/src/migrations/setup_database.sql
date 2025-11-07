-- ====================================
-- BARANGAY INFORMATION SYSTEM DATABASE
-- WITH AUTHENTICATION SYSTEM
-- ====================================

-- Create database if it doesn't exist
CREATE DATABASE IF NOT EXISTS barangay_bis;
USE barangay_bis;

-- ====================================
-- USERS TABLE (Authentication)
-- ====================================
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  role ENUM('admin', 'staff') DEFAULT 'staff',
  full_name VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_username (username),
  INDEX idx_email (email)
);

-- ====================================
-- RESIDENTS TABLE
-- ====================================
CREATE TABLE IF NOT EXISTS residents (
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
  photo VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_name (last_name, first_name),
  INDEX idx_household (household_no)
);

-- ====================================
-- INSERT DEFAULT USERS
-- Password for both users: admin123
-- ====================================
INSERT INTO users (username, password, email, role, full_name) VALUES 
('admin', '$2b$10$Qm1b5nkzcbah6bOpeHtFmOOYwdEF0lR2biuJAzv4/nii7gsDmzjVO', 'admin@barangay.com', 'admin', 'System Administrator'),
('staff', '$2b$10$Qm1b5nkzcbah6bOpeHtFmOOYwdEF0lR2biuJAzv4/nii7gsDmzjVO', 'staff@barangay.com', 'staff', 'Staff User')
ON DUPLICATE KEY UPDATE username=username;

-- ====================================
-- VERIFY DATA
-- ====================================
SELECT 'Users created successfully!' as Message;
SELECT id, username, email, role, full_name, created_at FROM users;
