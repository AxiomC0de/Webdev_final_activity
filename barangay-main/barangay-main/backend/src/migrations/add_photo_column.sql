-- ====================================
-- ADD PHOTO COLUMN TO EXISTING DATABASE
-- Run this if you already have data in your residents table
-- ====================================

USE barangay_bis;

-- Add photo column if it doesn't exist
ALTER TABLE residents 
ADD COLUMN IF NOT EXISTS photo VARCHAR(255) AFTER email;

-- Verify the column was added
DESCRIBE residents;

SELECT 'Photo column added successfully!' as Message;
