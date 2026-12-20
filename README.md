# HelpDesk – IT Support Ticket Management System

A web-based IT support ticket management system built with Angular and Spring Boot. It allows employees to raise support tickets, support agents to manage assigned tickets, and administrators to oversee ticket assignments and the overall workflow.

## Features

### Employee
- Register and log in securely.
- Create IT support tickets.
- View personal tickets.
- Track ticket status and priority.
- Search and filter tickets.

### Support Agent
- View assigned support tickets.
- Search and filter assigned tickets.
- Update ticket status.
- Track assigned ticket statistics.

### Administrator
- View all support tickets.
- Assign tickets to support agents.
- Manage ticket assignments.
- Search and filter tickets.
- View ticket statistics and charts.
- Delete tickets when required.

## Technology Stack

**Frontend**
- Angular 19
- TypeScript
- HTML5
- SCSS
- Chart.js
- Angular Material CDK

**Backend**
- Java 17
- Spring Boot 4
- Spring Security
- Spring Data JPA
- JWT Authentication
- Maven

**Database**
- MySQL

**Development Tools**
- Visual Studio Code
- IntelliJ IDEA
- MySQL Workbench
- Postman
- Git and GitHub

## Application Architecture

The application follows a layered backend architecture.

```text
Angular Frontend
       |
       | HTTP Requests / REST APIs
       |
Spring Boot Backend
       |
       |-- Controller
       |-- Service
       |-- Repository
       |
     MySQL Database
```

JWT-based authentication is used to secure API requests. Access to application features and APIs is controlled based on user roles.

## User Roles

| Role | Permissions |
|---|---|
| EMPLOYEE | Create and view personal tickets |
| SUPPORT_AGENT | View assigned tickets and update their status |
| ADMIN | View all tickets, assign agents and manage tickets |

## Ticket Status

- OPEN
- IN_PROGRESS
- RESOLVED
- CLOSED

## Project Structure

```text
HelpDesk-Project/
│
├── helpdesk-frontend/
│   └── helpdesk-ui/
│       ├── public/
│       ├── src/
│       │   └── app/
│       │       ├── components/
│       │       │   ├── admin-dashboard/
│       │       │   ├── dashboard/
│       │       │   ├── login/
│       │       │   ├── signup/
│       │       │   ├── support-dashboard/
│       │       │   ├── create-ticket/
│       │       │   ├── ticket-list/
│       │       │   └── ticket-details/
│       │       ├── guards/
│       │       ├── models/
│       │       └── services/
│       └── package.json
│
├── helpdesk-backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/helpdesk/
│   │   │   │   ├── config/
│   │   │   │   ├── controller/
│   │   │   │   ├── dto/
│   │   │   │   ├── entity/
│   │   │   │   ├── repository/
│   │   │   │   └── service/
│   │   │   └── resources/
│   │   └── test/
│   ├── pom.xml
│   └── .env.example
│
├── .gitignore
└── README.md
```

## Prerequisites

Make sure the following software is installed:

- Java 17
- Node.js and npm
- Angular CLI
- MySQL Server
- Maven
- Git

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/HAMEEDH007/helpdesk-ticket-management-system.git
cd helpdesk-ticket-management-system
```

### 2. Database Setup

1. Start your MySQL server.
2. Open MySQL Workbench or a MySQL terminal.
3. Create the database:

```sql
CREATE DATABASE helpdesk_db;
```

### 3. Backend Configuration

Navigate to the backend folder:

```bash
cd helpdesk-backend
```

Configure the following environment variables:

```env
DB_URL=jdbc:mysql://localhost:3306/helpdesk_db
DB_USERNAME=your_mysql_username
DB_PASSWORD=your_mysql_password
JWT_SECRET=your_secure_jwt_secret
```

Use the `.env.example` file as a reference.

**Important:** Spring Boot does not automatically load `.env` files. Configure these variables in your IntelliJ IDEA Run Configuration or your system environment before starting the backend.

Start the backend using IntelliJ IDEA by running the `HelpdeskBackendApplication` class.

Alternatively, use Maven:

```bash
./mvnw spring-boot:run
```

Backend URL:

```text
http://localhost:8080
```

### 4. Frontend Setup

Open another terminal and navigate to the Angular project:

```bash
cd helpdesk-frontend/helpdesk-ui
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
ng serve
```

Frontend URL:

```text
http://localhost:4200
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register an employee |
| POST | `/api/auth/login` | Authenticate user |
| POST | `/api/tickets` | Create a ticket |
| GET | `/api/tickets` | Get all tickets (Admin) |
| GET | `/api/tickets/my-tickets` | Get employee's tickets |
| GET | `/api/tickets/assigned-tickets` | Get assigned tickets (Support Agent) |
| GET | `/api/tickets/my-tickets/{id}` | Get an employee's ticket |
| PUT | `/api/tickets/{id}/assign` | Assign a support agent |
| PUT | `/api/tickets/{id}/status` | Update ticket status |
| GET | `/api/users/support-agents` | Get support agents |

All protected endpoints require a valid JWT access token.

## Testing

API endpoints were tested using Postman, including:

- User registration and login.
- JWT authentication.
- Role-based authorization.
- Ticket creation and retrieval.
- Ticket assignment.
- Ticket status updates.
- Access restrictions for different user roles.

The frontend was also tested for login, role-based navigation, ticket operations, search, filters, pagination, and dashboard functionality.

## Security

- Passwords are encrypted using BCrypt.
- JWT is used for authentication.
- Role-based access control is implemented.
- Employees can access only their own tickets.
- Support agents can manage only tickets assigned to them.
- Administrative operations are restricted to administrators.
- Sensitive credentials are kept outside the Git repository.

## Author

**Hameed Hussain**

GitHub: [@HAMEEDH007](https://github.com/HAMEEDH007)

---

*HelpDesk – IT Support Ticket Management System*