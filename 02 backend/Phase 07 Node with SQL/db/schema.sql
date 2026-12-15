-- Phase 07 Node with SQL
-- Table "user", PK column "userId". scripts/init-db.js is file ko run karke database+table banata hai,
-- aur purani tables me missing columns (fullName/phone) bhi add kar deta hai.

CREATE DATABASE IF NOT EXISTS mysql2;
USE mysql2;

CREATE TABLE IF NOT EXISTS user (
    userId VARCHAR(50) PRIMARY KEY,
    username VARCHAR(50),
    fullName VARCHAR(100),
    email VARCHAR(255) UNIQUE,
    password VARCHAR(50),
    avatar VARCHAR(255),
    phone VARCHAR(30),
    birthdate DATE,
    registeredAt DATETIME DEFAULT CURRENT_TIMESTAMP
);
