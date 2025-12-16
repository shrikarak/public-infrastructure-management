CREATE DATABASE IF NOT EXISTS infrastructure;

USE infrastructure;

CREATE TABLE roles (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE
);

CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    first_name VARCHAR(255),
    last_name VARCHAR(255)
);

CREATE TABLE user_roles (
    user_id BIGINT,
    role_id BIGINT,
    PRIMARY KEY (user_id, role_id),
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (role_id) REFERENCES roles(id)
);

CREATE TABLE projects (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    start_date DATE,
    end_date DATE,
    manager_id BIGINT,
    FOREIGN KEY (manager_id) REFERENCES users(id)
);

CREATE TABLE contracts (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    project_id BIGINT,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    status VARCHAR(255),
    content_id VARCHAR(255),
    content_length BIGINT,
    mime_type VARCHAR(255),
    FOREIGN KEY (project_id) REFERENCES projects(id)
);

CREATE TABLE documents (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    project_id BIGINT,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    content_id VARCHAR(255),
    content_length BIGINT,
    mime_type VARCHAR(255),
    FOREIGN KEY (project_id) REFERENCES projects(id)
);

CREATE TABLE tasks (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    project_id BIGINT,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    start_date DATE,
    end_date DATE,
    status VARCHAR(255),
    assignee_id BIGINT,
    parent_id BIGINT,
    FOREIGN KEY (project_id) REFERENCES projects(id),
    FOREIGN KEY (assignee_id) REFERENCES users(id)
);

INSERT INTO roles (name) VALUES
('ROLE_ADMIN'),
('ROLE_PROJECT_MANAGER'),
('ROLE_ENGINEER'),
('ROLE_SUBCONTRACTOR');

INSERT INTO users (username, password, email, first_name, last_name) VALUES
('admin', '$2a$10$N.yP6p3gM0g2/s.Yn5/L/OfsJDRaA0jG1x.K.OQ7.t5uA9vG2.z6q', 'admin@example.com', 'Admin', 'User'),
('manager', '$2a$10$N.yP6p3gM0g2/s.Yn5/L/OfsJDRaA0jG1x.K.OQ7.t5uA9vG2.z6q', 'manager@example.com', 'Manager', 'User'),
('engineer', '$2a$10$N.yP6p3gM0g2/s.Yn5/L/OfsJDRaA0jG1x.K.OQ7.t5uA9vG2.z6q', 'engineer@example.com', 'Engineer', 'User');

INSERT INTO user_roles (user_id, role_id) VALUES
(1, 1),
(2, 2),
(3, 3);

INSERT INTO projects (name, description, start_date, end_date, manager_id) VALUES
('Highway 401 Expansion', 'Expansion of a major highway to reduce congestion.', '2024-01-01', '2026-12-31', 2),
('New Subway Line', 'Construction of a new subway line to connect downtown with the suburbs.', '2025-06-01', '2030-12-31', 2);

INSERT INTO tasks (project_id, name, description, start_date, end_date, status, assignee_id, parent_id) VALUES
(1, 'Environmental Assessment', 'Conduct an environmental assessment of the project area.', '2024-01-15', '2024-04-30', 'Completed', 3, NULL),
(1, 'Detailed Design', 'Create a detailed design of the new highway lanes.', '2024-05-01', '2024-12-31', 'In Progress', 3, NULL),
(2, 'Tunnel Boring', 'Bore the main tunnel for the new subway line.', '2026-01-01', '2028-12-31', 'Not Started', 3, NULL);

