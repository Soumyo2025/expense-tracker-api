# 💰 Expense Tracker

A full-stack Expense Tracker application built using **Java, Spring Boot, Spring Data JPA, MySQL, HTML, CSS, and JavaScript**.

The application allows users to add, view, update, delete, and filter expenses through a RESTful backend API and a web-based frontend.

---

## 🚀 Features

### Expense Management

- Add a new expense
- View all expenses
- View an expense by ID
- Update an existing expense
- Delete an expense
- Filter expenses by category

### Expense Analytics

- Calculate total expenses
- Calculate monthly expenses
- Select a specific month and year for monthly expense calculation

### Frontend

- Responsive dashboard-style interface
- Add Expense form
- Expense listing
- Category filtering
- Edit and Delete actions
- Total expense display
- Monthly expense calculation
- Responsive design

---

## 🛠️ Technologies Used

### Backend

- Java
- Spring Boot
- Spring Data JPA
- Hibernate
- REST API
- Maven

### Database

- MySQL

### Frontend

- HTML5
- CSS3
- JavaScript
- Fetch API

### Tools

- IntelliJ IDEA
- VS Code
- Postman
- Git
- GitHub

---

## 🏗️ Project Architecture

The project follows a layered architecture:

```text
Frontend
   │
   │ HTTP Requests
   ▼
JavaScript Fetch API
   │
   ▼
Spring Boot REST API
   │
   ▼
Controller Layer
   │
   ▼
Service Layer
   │
   ▼
Repository Layer
   │
   ▼
MySQL Database

## 📁 Project Structure

```text
expense-tracker-api/
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/example/expense_tracker/
│   │   │       ├── controller/
│   │   │       │   └── ExpenseController.java
│   │   │       │
│   │   │       ├── entity/
│   │   │       │   └── Expense.java
│   │   │       │
│   │   │       ├── repository/
│   │   │       │   └── ExpenseRepository.java
│   │   │       │
│   │   │       ├── service/
│   │   │       │   └── ExpenseService.java
│   │   │       │
│   │   │       └── ExpenseTrackerApplication.java
│   │   │
│   │   └── resources/
│   │       ├── application.properties
│   │       └── application-example.properties
│   │
│   └── test/
│
├── .gitignore
├── README.md
├── pom.xml
├── mvnw
└── mvnw.cmd