CREATE DATABASE syncdb;
USE syncdb;

CREATE TABLE sheet_data (
  row_id VARCHAR(36) PRIMARY KEY,
  name VARCHAR(255),
  salary INT,
  department VARCHAR(100),
  _version INT DEFAULT 1,
  _source ENUM('sheet','db'),
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP 
    ON UPDATE CURRENT_TIMESTAMP
);
