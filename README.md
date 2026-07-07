# 🛒 E-Commerce Inventory System

A full-stack E-Commerce Inventory Management System built using **Spring Boot**, **React**, **MySQL**, **JWT Authentication**, and **Material UI**.

This project provides secure inventory management with role-based authentication, category management, product management, pagination, sorting, and a modern React dashboard.

---

# 🚀 Tech Stack

## Backend
- Java 21
- Spring Boot 3
- Spring Security
- Spring Data JPA
- Hibernate
- JWT Authentication
- Maven
- MySQL

## Frontend
- React 18
- Vite
- Material UI
- Axios
- React Router DOM
- React Hook Form
- React Toastify

---

# 📂 Project Structure

```
E-Commerce Inventory System
│
├── src/                    # Spring Boot Backend
│
├── frontend/               # React Frontend
│
├── pom.xml
│
├── application.properties
│
└── README.md
```

---

# 💻 Software Requirements

Install the following software before running the project.

| Software | Version |
|----------|----------|
| Java | 21 |
| IntelliJ IDEA | Latest |
| MySQL Server | 8.0+ |
| MySQL Workbench | Latest |
| Node.js | 24+ |
| Maven | Included with IntelliJ |
| Git | Latest |

---

# ⚙️ Backend Setup

## Step 1

Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/E-Commerce-Inventory-System.git
```

---

## Step 2

Open the project in IntelliJ IDEA.

Wait until Maven downloads all dependencies.

---

## Step 3

Create MySQL Database

Open MySQL Workbench.

Execute

```sql
CREATE DATABASE inventory_db;
```

---

## Step 4

Open

```
src/main/resources/application.properties
```

Configure your MySQL credentials.

Example

```properties
server.port=8080

spring.datasource.url=jdbc:mysql://localhost:3306/inventory_db?createDatabaseIfNotExist=true

spring.datasource.username=root

spring.datasource.password=root

spring.jpa.hibernate.ddl-auto=update

spring.jpa.show-sql=true

jwt.secret=YOUR_SECRET_KEY

jwt.expiration=86400000
```

Replace

```
root
```

and

```
password
```

according to your MySQL installation.

---

## Step 5

Run

```
InventoryApplication.java
```

If successful you should see

```
Started InventoryApplication
```

Backend runs on

```
http://localhost:8080
```

---

# 🌐 Swagger API Documentation

Open

```
http://localhost:8080/swagger-ui/index.html
```

Available APIs

- Register
- Login
- Categories
- Products

---

# 👤 Create First User

Using Swagger

Execute

```
POST /api/auth/register
```

Example

```json
{
  "firstName": "Kiran",
  "lastName": "Rewatkar",
  "email": "admin@gmail.com",
  "password": "Admin@123"
}
```

---

# 🔐 Login API

Execute

```
POST /api/auth/login
```

Example

```json
{
  "email": "admin@gmail.com",
  "password": "Admin@123"
}
```

---

# ⚛️ Frontend Setup

Open terminal

```bash
cd frontend
```

Install dependencies

```bash
npm install
```

Start React

```bash
npm run dev
```

Frontend runs on

```
http://localhost:3000
```

---

# 🛠 Features

### Authentication

- User Registration
- JWT Login
- Protected Routes
- Logout

### Dashboard

- Responsive Dashboard
- Sidebar Navigation
- Material UI Design

### Category Management

- Add Category
- Edit Category
- Delete Category
- View Categories

### Product Management

- Add Product
- Edit Product
- Delete Product
- Search
- Pagination
- Sorting

---

# 📊 Database

Main Tables

```
users
categories
products
```

Hibernate automatically creates tables.

---

# 🔒 Security

- Spring Security
- JWT Authentication
- Password Encryption
- Role Based Authorization

---

# 🧪 Testing

Backend

```
http://localhost:8080/swagger-ui/index.html
```

Frontend

```
http://localhost:3000
```

---

# 📸 Screenshots

Add screenshots here.

Example

```
Login Page

Dashboard

Category Module

Product Module

Swagger UI
```

---

# 👨‍💻 Author

**Kiran Rewatkar**

MCA (AI/ML)

Ramdeobaba University, Nagpur

GitHub:
https://github.com/kiranrewatkar

LinkedIn:
https://linkedin.com/in/kiran-rewatkar-249814319

---

# ⭐ Future Enhancements

- Image Upload
- Product Stock Alerts
- Order Management
- Reports & Analytics
- Email Notifications
- Docker Deployment
- Cloud Deployment
- Unit Testing
- CI/CD Pipeline

---

# 📄 License

This project is developed for educational purposes.
