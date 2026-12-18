-- Phase 07 Node with SQL
-- index.js ke hisaab se: table ka naam "user" aur column "userId" hai.
-- INSERT INTO user (userId, username, email, password) VALUES (?, ?, ?, ?)

CREATE DATABASE IF NOT EXISTS mysql2;
USE mysql2;

CREATE TABLE IF NOT EXISTS user (
    userId VARCHAR(50) PRIMARY KEY,
    username VARCHAR(50) UNIQUE,
    email VARCHAR(50) UNIQUE,
    password VARCHAR(50) NOT NULL,
    avatar VARCHAR(255),
    birthdate DATE,
    registeredAt DATETIME
);
