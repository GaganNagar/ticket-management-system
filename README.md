# Support Ticket Management System

A full-stack MERN (MongoDB, Express.js, React.js, Node.js) Support Ticket Management System with JWT authentication (stored in an `HttpOnly` cookie and supported via `Authorization` header) and protected ticket CRUD operations.

## Features

- **Authentication**: Login and logout for a single default support user (no public registration).
- **Protected Dashboard**: Unauthenticated users are redirected to `/login`, and all `/api/tickets` endpoints are protected by JWT middleware.
- **Ticket Summary Cards**: Live counts for Total, Open, In Progress, and Resolved tickets.
- **Create Ticket**: Form with validation for customer name, customer email, subject, description, and priority (`Low`, `Medium`, `High`). New tickets default to `Open`.
- **Ticket Listing & Filtering**: Table view with Ticket ID, Customer Name, Subject, Priority, Status, Created Date, Actions, and status filter (`All`, `Open`, `In Progress`, `Resolved`).
- **Ticket Details, Status Update & Delete**: View full ticket details, update status (`Open`, `In Progress`, `Resolved`), and delete tickets.

## Technologies Used

- **Frontend (`cleint/`)**: React 19, Vite, React Router DOM, Axios
- **Backend (`server/`)**: Node.js, Express 5, Mongoose 9, MongoDB Atlas, `jsonwebtoken`, `bcryptjs`, `cookie-parser`, `cors`, `dotenv`

## Project Structure

```text
Ticket-management-system/
├── server/
│   ├── config/
│   │   ├── config.js          # Loads and validates MONGO_URI from .env
│   │   └── db.js              # Connects Mongoose to MongoDB
│   ├── controllers/
│   │   ├── authController.js  # Login (JWT + HttpOnly cookie) and logout handlers
│   │   └── ticketController.js# Ticket CRUD handlers
│   ├── middleware/
│   │   └── authMiddleware.js  # Verifies JWT from HttpOnly cookie or Bearer header
│   ├── models/
│   │   ├── User.js            # User schema (email, hashed password)
│   │   └── Ticket.js          # Ticket schema (customer info, subject, description, priority, status, userId)
│   ├── routes/
│   │   ├── authRoutes.js      # /api/auth/login, /api/auth/logout
│   │   └── ticketRoutes.js    # Protected /api/tickets routes
│   ├── seed/
│   │   └── seedUser.js        # Seeds the default user with a bcrypt-hashed password
│   ├── .env.example           # Backend environment variable template
│   ├── app.js                 # Express app, CORS (credentials: true), cookie-parser, routes
│   ├── server.js              # Server entry point (DB connect, seed check, listen)
│   └── package.json
└── cleint/
    ├── src/
    │   ├── components/        # ProtectedRoute, SummaryCards, TicketForm, TicketTable, TicketDetails
    │   ├── hooks/             # useAuth, useDashboard
    │   ├── lib/apiClient.js   # Axios instance with baseURL and withCredentials: true
    │   ├── pages/             # LoginPage, DashboardPage
    │   ├── services/api.js    # Auth and ticket API wrapper functions
    │   ├── App.jsx            # Route definitions
    │   └── index.css          # Application styles
    ├── .env.example           # Frontend environment variable template
    └── package.json
```

## Prerequisites

- Node.js (v18+ recommended) and npm
- A MongoDB Atlas cluster (or local MongoDB instance)

## Environment Variables & MongoDB Setup

### Backend (`server/.env`)

Create `server/.env` from `server/.env.example` and fill in your own values (never commit `server/.env` to GitHub):

```env
PORT=5000
MONGO_URI="mongodb+srv://<username>:<password>@<cluster-url>/ticket-management-system?retryWrites=true&w=majority"
JWT_SECRET_KEY="your_jwt_secret_key_here"
DEFAULT_USER_EMAIL="admin@support.com"
DEFAULT_USER_PASSWORD="your_default_password_here"
CLIENT_URL="http://localhost:5173"
```

- `MONGO_URI`: Your MongoDB Atlas connection string (read by `server/config/config.js` and used by `server/config/db.js`).
- `JWT_SECRET_KEY`: Secret key used to sign and verify JWTs.
- `DEFAULT_USER_EMAIL` / `DEFAULT_USER_PASSWORD`: Credentials used by `server/seed/seedUser.js` to create the default user.
- `CLIENT_URL`: Allowed frontend origin for CORS with credentials.

### Frontend (`cleint/.env` - optional)

If your backend runs on a URL other than `http://localhost:5000/api`, create `cleint/.env` from `cleint/.env.example`:

```env
VITE_API_URL=http://localhost:5000/api
```

## Installation & Running the Project

### 1. Backend Setup

```bash
cd server
npm install
```

Seed the default user in MongoDB (also runs automatically when the server starts):

```bash
npm run seed
```

Start the backend server:

```bash
npm start
```

The backend runs on `http://localhost:5000`.

### 2. Frontend Setup

Open a second terminal:

```bash
cd cleint
npm install
npm run dev
```

The frontend runs on `http://localhost:5173`.

Other frontend scripts:

```bash
npm run lint    # Run ESLint
npm run build   # Build production bundle
```

## Default Login Credentials

From the seed configuration (`server/.env`):

- **Email:** `admin@support.com`
- **Password:** `Password123!`

*(If you change `DEFAULT_USER_EMAIL` or `DEFAULT_USER_PASSWORD` in `server/.env`, re-run `npm run seed` before logging in.)*

## API Endpoints

| Method | Endpoint | Auth Required | Description |
| --- | --- | --- | --- |
| `GET` | `/api/health` | No | Server health check |
| `POST` | `/api/auth/login` | No | Authenticate user, set `HttpOnly` JWT cookie, and return user/token |
| `POST` | `/api/auth/logout` | No | Clear the `HttpOnly` JWT cookie |
| `POST` | `/api/tickets` | Yes | Create a new ticket (default status: `Open`) |
| `GET` | `/api/tickets` | Yes | Get all tickets (optional `?status=Open\|In Progress\|Resolved`) |
| `GET` | `/api/tickets/:id` | Yes | Get a single ticket by ID |
| `PUT` | `/api/tickets/:id` | Yes | Update ticket fields or status |
| `DELETE` | `/api/tickets/:id` | Yes | Delete a ticket |

## Accessing & Testing the Application

1. Start both `server` (`npm start`) and `cleint` (`npm run dev`).
2. Open `http://localhost:5173` in your browser (unauthenticated visits redirect to `/login`).
3. Log in with the default credentials (`admin@support.com` / `Password123!`).
4. Verify:
   - Invalid credentials display an error message.
   - Summary cards update as tickets are created, updated, or deleted.
   - **Create Ticket** validates required fields and email format, and saves new tickets in MongoDB.
   - **Filter by Status** filters between `All`, `Open`, `In Progress`, and `Resolved`.
   - **View**, inline **Status** dropdown, and **Delete** work and persist in MongoDB.
   - **Logout** clears the session cookie/token and redirects back to `/login`.
