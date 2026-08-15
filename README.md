# Expense Tracker API

A RESTful Expense Tracker API built using Spring Boot, Spring Data JPA, and MySQL.

## Features

- Create an expense
- View all expenses
- View expense by ID
- Update an expense
- Delete an expense
- Filter expenses by category
- Calculate total expenses
- Calculate monthly expenses

## Tech Stack

- Java
- Spring Boot
- Spring Data JPA
- Hibernate
- MySQL
- Maven
- Postman

## Project Architecture

Controller → Service → Repository → MySQL

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/expenses` | Create expense |
| GET | `/api/expenses` | Get all expenses |
| GET | `/api/expenses/{id}` | Get expense by ID |
| PUT | `/api/expenses/{id}` | Update expense |
| DELETE | `/api/expenses/{id}` | Delete expense |
| GET | `/api/expenses/category/{category}` | Get expenses by category |
| GET | `/api/expenses/total` | Calculate total expenses |
| GET | `/api/expenses/monthly-total?year=2026&month=8` | Calculate monthly expenses |

## Database

Database name:

`expense_tracker`

Table:

`expenses`

## How to Run

1. Clone the repository.
2. Create a MySQL database named `expense_tracker`.
3. Configure MySQL username and password in `application.properties`.
4. Run the Spring Boot application.
5. Test the APIs using Postman.

## Example Request

```json
{
    "title": "Lunch",
    "amount": 250,
    "category": "FOOD",
    "date": "2026-08-15",
    "description": "Lunch at college"
}