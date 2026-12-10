# NexTask — Full-Stack Task Management & Team Collaboration

A full-stack task management and team collaboration platform built using the **MERN stack**, featuring secure authentication, task management, an interactive dashboard, deadline calendar, and real-time global group chat.

NexTask is designed to help teams organize their work, manage responsibilities, track progress, and communicate through a centralized workspace.

**Live Demo :** [https://nex-task-liard.vercel.app/]  
**Backend   :** [https://nextask-api-aekp.onrender.com]  
**Repo:** [https://github.com/Srikarchaganti-01/NexTask]

---

## Demo Credentials

Use the following credentials to explore the application:

| Account | Email | Password |
|---|---|---|
| Admin | `admin@gmail.com` | `test123` |
| User | `user1@gmail.com` | `test123` |

> These are demonstration accounts only. Do not use these credentials for real accounts or sensitive information.

---

## Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React 19, Vite, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcrypt, HTTP-only Cookies |
| Real-Time Communication | Socket.IO, socket.io-client |
| Email Services | Nodemailer, Resend |
| API Testing | Postman |
| Deployment | Vercel, Render |
| Version Control | Git, GitHub |

---

## Features

### 1. Authentication & Security
- User registration and login.
- JWT-based authentication.
- Secure password hashing using bcrypt.
- HTTP-only cookie-based authentication.
- Protected routes using authentication middleware.
- Authenticated user identification.
- User-specific authorization.
- Secure logout functionality.

### 2. Task Management
- Create, view, update, and delete tasks.
- View individual task details.
- Mark tasks as completed or reopen them.
- Assign task priority levels.
- Organize tasks using categories.
- Set task deadlines.
- Associate tasks with their respective owners.

### 3. Task Organization
- Search tasks.
- Filter tasks by priority.
- Filter tasks by completion status.
- Sort tasks.
- Organize tasks based on deadlines and priority.

### 4. Dashboard
- Total tasks overview.
- Completed tasks.
- Pending tasks.
- Overdue tasks.
- Recently added tasks.

### 5. Deadline Calendar
- Monthly calendar view.
- Visual deadline indicators.
- Task completion indicators.
- Quick overview of upcoming deadlines.

**Calendar Indicators:**
- Red dot — Task deadline.
- Green dot — Task completed.
- No dot — No task activity.

### 6. Real-Time Global Group Chat

NexTask includes a centralized group chat that allows authenticated organization members to communicate in real time.

**Features:**
- Single global group chat for all registered and verified members.
- Real-time messaging powered by Socket.IO.
- Persistent message history stored in MongoDB.
- Previous conversations loaded when users open the chat.
- Live message delivery to connected members.
- Real-time typing indicators.
- Message timestamps.
- Authenticated socket connections using JWT cookies.

**How it works:**

1. A user connects to the group chat after authentication.
2. The backend verifies the user's JWT cookie.
3. The authenticated user joins the global chat room.
4. Messages are saved permanently in MongoDB.
5. Socket.IO broadcasts new messages to connected members.
6. Previous messages are retrieved from MongoDB whenever the chat history is requested.

The group chat provides a shared communication space without requiring users to leave the task management workspace.

---

## API Documentation

All REST endpoints use the `/api` base path.

### Authentication

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/auth/register` | Register a new user | Public |
| POST | `/api/auth/login` | Login user | Public |
| GET | `/api/auth/me` | Get authenticated user | Protected |

### Task Management

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/tasks` | Create a task | Protected |
| GET | `/api/tasks` | Get user's tasks | Protected |
| GET | `/api/tasks/:id` | Get a specific task | Protected |
| PATCH | `/api/tasks/:id` | Update a task | Protected |
| DELETE | `/api/tasks/:id` | Delete a task | Protected |

### Task Query Parameters

| Parameter | Example | Purpose |
|---|---|---|
| search | `?search=project` | Search tasks |
| priority | `?priority=high` | Filter by priority |
| completed | `?completed=false` | Filter by completion status |
| sort | `?sort=deadline` | Sort tasks |
| page | `?page=2` | Page number |
| limit | `?limit=10` | Results per page |

Example:

```http
GET /api/tasks?priority=high&completed=false
```

### Real-Time Chat Events

Group chat communication is handled through Socket.IO rather than conventional REST endpoints.

| Event | Direction | Description |
|---|---|---|
| `chat:connected` | Server → Client | Confirms chat connection and authenticated user |
| `chat:history` | Client → Server | Requests previous messages |
| `chat:send-message` | Client → Server | Sends a new message |
| `chat:new-message` | Server → Client | Broadcasts a newly saved message |
| `chat:typing` | Both directions | Communicates typing activity |

---

## Project Architecture

The backend follows the **Model-View-Controller (MVC)** architectural pattern, with Socket.IO handling real-time communication.

### REST API Request Flow

```text
React Frontend
      |
      v
  API Request
      |
      v
 Express Routes
      |
      v
 Authentication Middleware
      |
      v
   Controllers
      |
      v
  Mongoose Models
      |
      v
    MongoDB
      |
      v
  API Response
      |
      v
 React Frontend
```

### Real-Time Chat Flow

```text
React Chat Interface
        |
        v
 Socket.IO Client
        |
        v
 JWT Cookie Verification
        |
        v
  Socket.IO Server
        |
        v
   Global Chat Room
        |
        v
   Message Model
        |
        v
     MongoDB
        |
        v
 Broadcast to Connected Users
```

### Backend Components

- **Models:** Define database schemas and interact with MongoDB through Mongoose.
- **Controllers:** Handle application logic and API requests.
- **Routes:** Define API endpoints and connect them to controllers.
- **Middleware:** Handle authentication, authorization, and request processing.
- **Socket:** Manages real-time connections, message delivery, and typing indicators.

---

## Database Models

### User Model

| Field | Description |
|---|---|
| username | User's display name |
| email | Unique email address |
| password | Bcrypt-hashed password |
| role | User's assigned role |
| isVerified | Account verification status |
| createdAt | Account creation timestamp |
| updatedAt | Last update timestamp |

### Task Model

| Field | Description |
|---|---|
| title | Task title |
| description | Task description |
| priority | Low, Medium, or High |
| category | Task category |
| completed | Completion status |
| deadline | Task deadline |
| completedAt | Task completion timestamp |
| userId | Owner of the task |
| createdAt | Task creation timestamp |
| updatedAt | Last update timestamp |

### Message Model

| Field | Description |
|---|---|
| sender | Reference to the sending user |
| senderName | Sender's display name |
| content | Message content |
| createdAt | Message creation timestamp |
| updatedAt | Last update timestamp |

---

## Authentication & Authorization

### Authentication Flow

```text
User Login
    |
    v
Find User in MongoDB
    |
    v
Compare Password using bcrypt
    |
    v
Generate JWT
    |
    v
Set HTTP-only Cookie
    |
    v
Authenticated Session
```

### Protected Request Flow

```text
Client Request
    |
    v
HTTP-only JWT Cookie
    |
    v
Authentication Middleware
    |
    v
Verify JWT
    |
    v
Identify User
    |
    v
Execute Controller
    |
    v
Return Response
```

### User Authorization

Every task is associated with its owner through a user reference.

This ensures that users can only access, update, or delete their own tasks.

Protected operations are validated by the backend before execution.

---

## Project Structure

```text
NexTask/
|
|-- Client/
|   |-- src/
|   |   |-- components/
|   |   |-- pages/
|   |   |-- services/
|   |   |-- API/
|   |-- public/
|   |-- package.json
|   |-- vite.config.js
|
|-- Server/
|   |-- Models/
|   |   |-- User.js
|   |   |-- Task.js
|   |   |-- Message.js
|   |
|   |-- Controllers/
|   |-- MIddleware/
|   |-- Routes/
|   |-- Socket/
|   |   |-- chatSocket.js
|   |
|   |-- app.js
|   |-- package.json
|
|-- README.md
```

---

## Deployment

NexTask is deployed using:

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB

Environment variables are configured separately for the frontend and backend.

Sensitive configuration files such as `.env` are excluded from version control.

---

## Future Improvements

- Task assignment and team-level workflow improvements.
- Advanced task analytics and reporting.
- Enhanced chat experience and message organization.
- Additional collaboration features.
- Improved notification and reminder functionality.

---

## Project Objective

The objective of NexTask is to implement practical full-stack development concepts while building a functional team productivity platform.

The project demonstrates experience with:

- REST API development.
- MVC architecture.
- MongoDB database design.
- JWT authentication and authorization.
- CRUD operations.
- Real-time communication using WebSockets through Socket.IO.
- Persistent data storage.
- Frontend-backend integration.
- Deployment and production configuration.

**Development Approach:**

```text
BACKEND DEVELOPMENT
        |
        v
   REST API & MVC
        |
        v
  MongoDB Integration
        |
        v
 Authentication & Authorization
        |
        v
   Task Management
        |
        v
   Socket.IO Integration
        |
        v
 FRONTEND DEVELOPMENT
        |
        v
   React Interface
        |
        v
  Real-Time Group Chat
        |
        v
   Production Deployment
```

---

**NexTask — Organize Work. Track Progress. Collaborate in Real Time.**
