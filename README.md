# SDLC Task Management Utility

A full-stack project management application designed to visualize and track software development tasks through different SDLC stages. Built with the MERN stack (MongoDB, Express.js, React, Node.js), this utility provides task creation, user management, and a Kanban-style dashboard with complete, immutable task history tracking.

## Project Overview

This application enables teams to manage tasks throughout the software development lifecycle. Users can create tasks, assign them to team members, and move them across predefined stages (Backlog, In Progress, Review, Done). Every stage transition is recorded in an append-only history log, ensuring complete traceability and audit capability.

The system provides:
- A visual dashboard showing task distribution across SDLC stages
- Real-time task stage transitions
- Complete, immutable history of every task movement
- User management with role assignment
- A simple, API key–based security layer

## Tech Stack

**Frontend:**
- React 19
- React Router DOM (client-side routing)
- Vite (build tool and dev server)

**Backend:**
- Node.js
- Express.js 5
- Mongoose (MongoDB ODM)

**Database:**
- MongoDB (NoSQL document database)

**Security:**
- API key–based authentication middleware

## Features

### User Management
- Create new users with name, email, and role
- View list of all registered users
- Role assignment (Admin/Member)

### Task Management
- Create tasks with title, description, and user assignment
- View all tasks organized by current stage
- Update task stages via dropdown selection
- Delete tasks (with confirmation)

### SDLC Dashboard
- Kanban-style board with four columns: Backlog, In Progress, Review, Done
- Real-time task organization by current stage
- Task cards displaying title, description, and assigned user

### Task History Tracking
- Append-only history log for every stage transition
- Records: from stage, to stage, changed by, timestamp, and optional comment
- Complete audit trail for compliance and debugging

### API Security
- Simple API key validation middleware
- Protects backend endpoints from unauthorized access
- Configurable via environment variables

## Folder Structure

```
├── backend/                    # Backend Node.js application
│   ├── src/
│   │   ├── app.js             # Express app configuration
│   │   ├── server.js          # Server entry point
│   │   ├── config/
│   │   │   └── db.js          # MongoDB connection setup
│   │   ├── controllers/       # Request handlers (business logic)
│   │   │   ├── task.controller.js
│   │   │   └── user.controller.js
│   │   ├── middlewares/       # Custom middleware (API key validation)
│   │   │   └── apiKey.middleware.js
│   │   ├── models/            # Mongoose schemas and models
│   │   │   ├── task.model.js
│   │   │   └── user.model.js
│   │   └── routes/            # API route definitions
│   │       ├── task.routes.js
│   │       └── user.routes.js
│   └── package.json
│
├── frontend/                  # Frontend React application
│   ├── src/
│   │   ├── main.jsx          # React entry point
│   │   ├── App.jsx           # Root component with routing
│   │   ├── components/       # Reusable UI components
│   │   ├── pages/            # Page-level components
│   │   │   ├── Home.jsx      # Task creation page
│   │   │   ├── Dashboard.jsx # Kanban board view
│   │   │   └── Users.jsx     # User management page
│   │   ├── services/         # API integration layer
│   │   │   └── api.js
│   │   ├── hooks/            # Custom React hooks
│   │   └── layouts/          # Layout components (header, navigation)
│   │       └── MainLayout.jsx
│   └── package.json
│
├── start-backend.bat         # Windows script to start backend
├── start-frontend.bat        # Windows script to start frontend
└── README.md                 # This file
```

### Key Architectural Decisions

**Backend:**
- **Controllers:** Handle request/response logic and validation
- **Models:** Define data schemas and database interactions
- **Routes:** Map HTTP endpoints to controller functions
- **Middlewares:** Reusable functions for cross-cutting concerns (security, logging)

**Frontend:**
- **Services:** Centralized API communication logic
- **Pages:** Top-level route components
- **Layouts:** Shared UI structure (navigation, headers)
- **Components:** Reusable UI elements (future use)

## Setup Instructions

### Prerequisites

Before running this application, ensure you have the following installed:
- **Node.js** (v18 or higher recommended)
- **MongoDB** (Community Edition or MongoDB Atlas)
- **npm** (comes with Node.js)

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the `backend` directory with the following variables:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/sdlc-task-manager
   API_KEY=your-secret-api-key-here
   ```

   **Note:** If using MongoDB Atlas, replace `MONGODB_URI` with your Atlas connection string.

4. Start the backend server:
   ```bash
   npm start
   ```
   Or use the provided batch script:
   ```bash
   ..\start-backend.bat
   ```

   The backend will run on `http://localhost:5000`.

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the `frontend` directory with the following variables:
   ```env
   VITE_API_URL=http://localhost:5000/api
   VITE_API_KEY=your-secret-api-key-here
   ```

   **Important:** The `VITE_API_KEY` must match the `API_KEY` set in the backend `.env` file.

4. Start the development server:
   ```bash
   npm run dev
   ```
   Or use the provided batch script:
   ```bash
   ..\start-frontend.bat
   ```

   The frontend will run on `http://localhost:5173`.

### Verification

- Visit `http://localhost:5173` in your browser
- Navigate to the **Users** page and create at least one user
- Navigate to the **Home** page and create a task
- Visit the **Dashboard** to see your task and move it across stages

## API Security

This application implements a simplified API key–based security mechanism:

- **How it works:** Every API request from the frontend includes an `x-api-key` header
- **Validation:** A middleware on the backend checks if the provided key matches the server's configured key
- **Protection:** Unauthorized requests (missing or incorrect API key) receive a 401 error

**Important:** This is a simplified security model suitable for learning purposes and internal tools. It does not provide user-level authentication or session management. For production applications, consider implementing JWT-based authentication with proper user sessions.

## Design Decisions

### Why MongoDB?

MongoDB was chosen for its flexibility in handling evolving schemas and its native support for embedded documents. The task history feature benefits significantly from MongoDB's ability to store arrays of history entries directly within each task document, avoiding complex JOIN operations and providing fast, atomic updates.

### Immutable Task History

Task history is designed as append-only. Once a stage transition is recorded, it cannot be modified or deleted. This design ensures:
- **Auditability:** Complete trail of who changed what and when
- **Data integrity:** Historical records remain trustworthy
- **Compliance:** Supports regulatory requirements for change tracking

### Separation of Concerns

The application follows a layered architecture:
- **Routes** define endpoints and map them to controllers
- **Controllers** handle business logic and orchestrate data flow
- **Models** encapsulate data structure and database operations
- **Services** (frontend) isolate API communication from UI components

This separation improves testability, maintainability, and allows individual layers to evolve independently.

## What Could Be Improved With More Time

Given more development time, the following enhancements would add significant value:

### Authentication & Authorization
- Implement JWT-based authentication for secure user sessions
- Add role-based access control (RBAC) to restrict actions by user role
- Implement password hashing and secure credential management

### User Experience
- Drag-and-drop functionality for moving tasks between stages
- Real-time updates using WebSockets or Server-Sent Events
- Pagination and filtering for large task lists
- Advanced search and sorting capabilities
- Improved UI/UX with a modern design system (Material-UI, Tailwind CSS)

### Data Management
- Task filtering by assignee, date, or priority
- Task priority levels (High, Medium, Low)
- Due dates and deadline tracking
- Task comments and collaboration features

### Code Quality & Testing
- Unit tests for controllers and models (Jest, Mocha)
- Integration tests for API endpoints (Supertest)
- Frontend component tests (React Testing Library)
- End-to-end tests (Cypress, Playwright)
- Code coverage reporting

### DevOps & Deployment
- Docker containerization for consistent environments
- CI/CD pipeline (GitHub Actions, Jenkins)
- Production deployment (AWS, Azure, Heroku)
- Environment-specific configurations
- Logging and monitoring (Winston, Morgan, Application Insights)

## Future Scope & Adaptability

This project's architecture is designed to be extensible and adaptable to various technology stacks:

### Frontend Evolution

**Next.js Migration:**
- Server-side rendering for improved SEO and performance
- API routes for lightweight backend operations
- Static site generation for marketing pages

**Flutter Mobile App:**
- Consume the same REST APIs for cross-platform mobile experience
- Native mobile features (push notifications, offline mode)
- Shared business logic with web application

### Backend Modernization

**Microservices Architecture:**
- Split user service and task service into independent microservices
- Implement API gateway for unified entry point
- Service-to-service communication via message queues (RabbitMQ, Kafka)

**Alternative Languages:**
- Migrate to **Golang** for better concurrency and performance
- Rewrite in **Python** with FastAPI for rapid development and ML integration
- Use **TypeScript** with NestJS for type safety and enterprise features

### Database Evolution

- **PostgreSQL:** For complex relational queries and ACID compliance
- **Redis:** For caching and session management
- **Elasticsearch:** For advanced search and analytics

### Integration Capabilities

- **Third-party integrations:** Slack, Microsoft Teams, Jira
- **Webhooks:** Notify external systems of task changes
- **REST API expansion:** Public API with rate limiting and documentation (Swagger/OpenAPI)
- **GraphQL:** For flexible, client-driven queries

## Conclusion

This SDLC Task Management Utility demonstrates fundamental full-stack development skills including RESTful API design, database modeling, state management, and user interface implementation. While built as an internship assignment, the architecture supports extensibility and real-world use cases.

The project emphasizes clean code organization, separation of concerns, and maintainability—principles that scale from small prototypes to enterprise applications. Given more time, this foundation could evolve into a production-ready project management platform with authentication, real-time collaboration, and advanced workflow automation.

**Key Learnings:**
- Designing schemas for historical data tracking
- Implementing RESTful APIs with Express.js
- Building reactive user interfaces with React
- Connecting frontend and backend in a full-stack application
- Understanding the importance of security, even in simplified forms

This project serves as a solid foundation for continued learning and enhancement in modern web development.

---

**License:** ISC  
**Version:** 1.0.0
