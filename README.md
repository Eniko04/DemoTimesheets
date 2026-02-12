# 🕒 Demo Timesheets Project

Full-stack web application for time tracking and user management built with **React (TypeScript)** and **NestJS**.  
The project implements secure authentication, role-based authorization, and a fully dockerized development environment.

---

## 🚀 Features

- 🔐 JWT Authentication
- 🛡️ Role-Based Access Control (RBAC)
- 👤 User Management
- 🧩 CRUD Operations
- 📡 RESTful API
- ✅ DTO Validation
- 🔒 Password Hashing (bcrypt)
- 🗄️ Database Integration with TypeORM
- 🐳 Dockerized Environment
- 🌍 Environment-based Configuration

---

## 🏗️ Architecture

- Modular backend architecture (NestJS modules)
- Repository pattern with TypeORM
- Separation of concerns
- Protected routes using Guards
- Global error handling

---

## 🧰 Tech Stack

### Backend
- NestJS
- TypeScript
- TypeORM
- PostgreSQL (or SQL database)
- JWT (Passport)
- bcrypt

### Frontend
- React
- TypeScript
- Material UI (MUI)
- Axios

### DevOps
- Docker
- Docker Compose

---

## 🔐 Authentication & Authorization

- Login returns a JWT access token
- Protected routes require:

