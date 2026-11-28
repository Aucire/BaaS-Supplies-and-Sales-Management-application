# SupplyHub: B2B Supply & Inventory Management System

> One centralized platform for inventory, procurement, suppliers, sales and finance, with role-based access control.

![Status](https://img.shields.io/badge/status-in%20development-orange)
![Frontend](https://img.shields.io/badge/frontend-React%20%2B%20Vite-61dafb)
![Backend](https://img.shields.io/badge/backend-Flask%20%2B%20SQLAlchemy-000000)
![Database](https://img.shields.io/badge/database-PostgreSQL-336791)

---

## Table of Contents

1. [Overview](#1-overview)
2. [Problem, Uniqueness and Solution](#2-problem-uniqueness-and-solution)
3. [Key Features](#3-key-features)
4. [How It Works](#4-how-it-works)
5. [Roles and Permissions](#5-roles-and-permissions)
6. [Tech Stack](#6-tech-stack)
7. [System Architecture](#7-system-architecture)
8. [Project Structure](#8-project-structure)
9. [Database Design](#9-database-design)
10. [API Reference](#10-api-reference)
11. [Getting Started](#11-getting-started)
12. [Environment Variables](#12-environment-variables)
13. [Running Tests](#13-running-tests)
14. [Security Practices](#14-security-practices)
15. [Deployment](#15-deployment)
16. [CI/CD Pipelines](#16-cicd-pipelines)
17. [Roadmap](#17-roadmap)
18. [Contributing](#18-contributing)
19. [License](#19-license)
20. [Author](#20-author)

---

## 1. Overview

**SupplyHub** is a full-stack web application that helps businesses run their daily operations from one place. It brings together stock control, supplier management, purchase approvals, customer orders, invoicing, payments and audit trails, and gives every employee a dashboard that matches their job.

---

## 2. Problem, Uniqueness and Solution

| | |
|---|---|
| **Problem** | Many businesses struggle with fragmented inventory management, poor supply coordination, and limited visibility of daily operations. |
| **Uniqueness** | SupplyHub integrates inventory, procurement, supplier and sales management into one centralized platform with role-based access control. |
| **Solution** | A streamlined system that lets businesses monitor stock, manage suppliers, approve purchases and track customer orders efficiently. |

---

## 3. Key Features

- **Business dashboard:** at-a-glance statistics across the whole operation.
- **Employee administration:** admins create and view employees and assign roles.
- **Inventory management:** create and edit products, track quantities, total stock value and low-stock items.
- **Procurement:** manage suppliers, create supply orders and track their status.
- **Sales:** manage customers, create customer orders and view full order history.
- **Finance:** invoices for sales and supply orders, payments, and running totals.
- **Audit logs and reports:** every important action is logged and reports can be generated and reviewed.
- **Authentication:** JWT-based login with password recovery and two-factor authentication.
- **Role-based access control (RBAC):** each module is only reachable by the roles that need it.

---

## 4. How It Works

1. **Main dashboard** shows business statistics.
2. **Admin dashboard** is for creating and viewing employees.
3. **Operations manager** manages inventory (create a product, edit a product in the database).
4. **Procurement manager** manages supplies (create a supplier, create a supply order).
5. **Sales manager** manages customer sales (create a customer, create an order).
6. **Finance manager** handles invoices and payments.
7. **Audit logs and reports dashboard** shows activity history and generated reports.

---

## 5. Roles and Permissions

| Role | Responsibilities | Module access |
|---|---|---|
| **Admin** | Creates and views employees, oversees the system | Admin dashboard, employees, all dashboards (read) |
| **Operations Manager** | Maintains products and stock levels | Inventory |
| **Procurement Manager** | Manages suppliers and supply orders | Suppliers, supply orders |
| **Sales Manager** | Manages customers and customer orders | Customers, sales orders |
| **Finance Manager** | Handles invoices and payments | Invoices, payments, sales and supply totals |
| **Audit / Reports** | Reviews activity and generates reports | Audit logs, reports |

> The exact permission matrix is enforced on the backend. Hiding a button in the UI is never treated as security.

---

## 6. Tech Stack

**Frontend**
- React, Vite, npm
- Deployed on **Vercel**

**Backend**
- Flask with Flask-SQLAlchemy
- Flask-Migrate (Alembic) for schema migrations
- Flask-JWT-Extended for authentication
- Flask-Bcrypt for password hashing
- Flask-CORS for cross-origin requests
- Marshmallow for request validation and schemas
- Gunicorn as the production server
- Deployed on **Render**

**Database**
- PostgreSQL (driver: `psycopg`)

**Integrations (planned)**
- SendGrid for email
- Cloudinary for product images
- Redis for caching

**Tooling**
- Pytest, ESLint, Docker, Kubernetes, GitHub Actions

---

## 7. System Architecture

```text
┌──────────────────┐   HTTPS / JSON    ┌───────────────────────┐        ┌──────────────┐
│  React + Vite    │ ────────────────▶ │   Flask REST API      │ ─────▶ │  PostgreSQL  │
│  (Vercel)        │ ◀──────────────── │   (Render, Gunicorn)  │ ◀───── │              │
└──────────────────┘   JWT in header   └──────────┬────────────┘        └──────────────┘
                                                  │
                          ┌───────────────────────┼───────────────────────┐
                          ▼                       ▼                       ▼
                   SendGrid (email)       Cloudinary (images)       Redis (cache)
```

**Request flow**

1. The user logs in and receives a JWT.
2. The frontend sends the token in the `Authorization: Bearer <token>` header.
3. The backend validates the token, checks the user's role, validates the payload with Marshmallow, runs the business logic, writes an audit log entry and returns JSON.
4. If the token has expired, the frontend clears it and redirects to the login page.

---

## 8. Project Structure

```text
supplyhub/
├── .gitignore
├── README.md
├── client/                          # React + Vite frontend
│   ├── .env.development
│   ├── .env.production
│   ├── .env.example
│   ├── package.json
│   └── src/
│       ├── API/
│       │   ├── client.js            # base HTTP client (base URL, token, 401 handling)
│       │   ├── auth.js
│       │   ├── inventory.js
│       │   ├── supply.js
│       │   ├── sales.js
│       │   ├── finance.js
│       │   └── audit&reports.js
│       ├── ROUTES/
│       │   ├── main dashboard
│       │   ├── login page (2-factor auth)
│       │   ├── inventory
│       │   ├── supplies
│       │   ├── sales
│       │   ├── finance
│       │   ├── audit logs and reports
│       │   └── about
│       └── components/
└── server/                          # Flask backend
    ├── .env
    ├── .env.example
    ├── app.py                       # app factory (create_app)
    ├── wsgi.py                      # production entry point
    ├── config.py                    # environment-driven configuration
    ├── extensions.py                # db, migrate, bcrypt, jwt
    ├── requirements.txt
    ├── migrations/                  # Alembic migrations (commit these)
    ├── models/
    │   ├── employees                # employees table
    │   ├── operations_manager       # inventory table
    │   ├── procurement_manager      # suppliers, supplier orders tables
    │   ├── sales_manager            # customers, customer orders tables
    │   ├── finance_manager          # invoices, payments tables
    │   └── audit_logs               # logs, reports tables
    ├── controllers/
    │   ├── auth                     # register employee, list employees, login
    │   ├── warehouse_manager        # inventory routes
    │   ├── procurement_manager      # supplier and supply order routes
    │   ├── sales_manager            # customer and order routes
    │   ├── finance_manager          # invoices, payments, totals
    │   └── audit_logs               # logs and reports routes
    ├── schemas/                     # Marshmallow schemas
    ├── errors/
    │   └── errorhandler.py          # centralized error handlers
    ├── utils/                       # helpers (dates, validation, finance)
    └── testing/                     # Pytest test suite
```

---

## 9. Database Design

| Module | Tables |
|---|---|
| Employees | `employees` (plus `password_reset_tokens` for account recovery) |
| Operations | `inventory` |
| Procurement | `suppliers`, `supplier_orders` |
| Sales | `customers`, `customer_orders` |
| Finance | `invoices`, `payments` |
| Audit | `logs`, `reports` |

**Conventions**

- All timestamps are stored as timezone-aware UTC (`DateTime(timezone=True)`) and formatted for humans only when displayed.
- Emails and usernames are normalized to lowercase before saving.
- Passwords are stored only as bcrypt hashes.
- Password reset tokens are stored as SHA-256 hashes, expire, and are single-use.
- Money values are handled with exact decimal types, not floats.
- Foreign keys use `ON DELETE` rules chosen deliberately for each relationship.

---

## 10. API Reference

> The routes below follow the planned design. Paths are proposed and may change as the controllers are built. All routes except login and password recovery require a valid JWT.

### Auth (`/auth`)

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/auth/employees` | Create an employee | Admin |
| GET | `/auth/employees` | List employees | Admin |
| POST | `/auth/login` | Log in and receive a JWT | Public |
| POST | `/auth/forgot-password` | Request a reset link | Public (rate limited) |
| POST | `/auth/reset-password` | Set a new password with a valid token | Public |

### Inventory (`/inventory`)

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/inventory` | List products (paginated) | Operations |
| GET | `/inventory/summary` | Total stock value and low-stock items | Operations |
| POST | `/inventory` | Create a product | Operations |
| PATCH | `/inventory/<id>` | Update a product | Operations |

### Procurement (`/procurement`)

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/procurement/suppliers` | List suppliers | Procurement |
| POST | `/procurement/suppliers` | Create a supplier | Procurement |
| POST | `/procurement/orders` | Create a supply order | Procurement |
| GET | `/procurement/orders` | List supply orders | Procurement |

### Sales (`/sales`)

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/sales/customers` | Create a customer | Sales |
| GET | `/sales/customers` | List customers | Sales |
| POST | `/sales/orders` | Create a customer order | Sales |
| GET | `/sales/orders` | List all orders | Sales |

### Finance (`/finance`)

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/finance/sales` | Sales orders and their total | Finance |
| GET | `/finance/supplies` | Supply orders and their total | Finance |
| POST | `/finance/payments` | Create a payment | Finance |
| GET | `/finance/payments` | List payments | Finance |
| GET | `/finance/invoices` | List invoices | Finance |
| POST | `/finance/invoices` | Create an invoice | Finance |

### Audit and Reports (`/audit`)

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/audit/reports` | Generate a report | Admin, Finance |
| GET | `/audit/reports` | List reports | Admin, Finance |
| GET | `/audit/logs` | List audit logs | Admin |

### Health

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Liveness check |
| GET | `/health/ready` | Readiness check (verifies the database connection) |

### Error format

```json
{
  "error": "Validation failed",
  "details": { "email": ["Not a valid email address."] }
}
```

### Pagination format (planned)

```http
GET /inventory?page=2&per_page=20
```

```json
{
  "items": [ ... ],
  "page": 2,
  "per_page": 20,
  "total": 143,
  "pages": 8
}
```

---

## 11. Getting Started

### Prerequisites

- Python 3.12+
- Node.js 20+ and npm
- PostgreSQL 14+
- Git

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>
```

### 2. Set up the database

```bash
sudo -u postgres psql
```

```sql
CREATE USER supplyhub WITH PASSWORD 'choose-a-password';
CREATE DATABASE supplyhub_db OWNER supplyhub;
\q
```

### 3. Set up the backend

```bash
cd server
python -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env               # then fill in the values
```

Run the migrations:

```bash
flask --app app db upgrade
```

If you are starting from scratch with no `migrations/` folder:

```bash
flask --app app db init
flask --app app db migrate -m "initial schema"
flask --app app db upgrade
```

Start the API in development:

```bash
flask --app wsgi run --debug
```

The API runs at `http://localhost:5000`.

### 4. Set up the frontend

```bash
cd client
npm install
cp .env.example .env.development   # then fill in the values
npm run dev
```

The app runs at `http://localhost:5173`.

### 5. Generate secrets

```bash
python -c "import secrets; print(secrets.token_hex(32))"
```

Use a different value for each secret, and never reuse development secrets in production.

---

## 12. Environment Variables

### Backend (`server/.env`)

| Variable | Required | Description | Example |
|---|---|---|---|
| `SECRET_KEY` | Yes | Flask secret key | long random string |
| `JWT_SECRET_KEY` | Yes | Key used to sign JWTs | long random string |
| `JWT_EXPIRES_HOURS` | No | Token lifetime in hours (default 8) | `8` |
| `DATABASE_URL` | Yes | PostgreSQL connection string | `postgresql://supplyhub:pass@localhost:5432/supplyhub_db` |
| `CORS_ORIGINS` | No | Comma-separated allowed origins | `http://localhost:5173,http://127.0.0.1:5173` |
| `SENDGRID_API_KEY` | Planned | SendGrid API key | |
| `MAIL_FROM` | Planned | Verified sender address | |
| `CLOUDINARY_URL` | Planned | Cloudinary credentials | |
| `REDIS_URL` | Planned | Redis connection string | `redis://localhost:6379/0` |

### Frontend (`client/.env.development` and `client/.env.production`)

| Variable | Description | Example |
|---|---|---|
| `VITE_API_URL` | Base URL of the backend API | `http://localhost:5000` |

> Anything in the frontend `.env` files ends up in the browser bundle. Never put secrets there.

A `.env.example` file with the same keys and empty or fake values is committed in each folder. Real `.env` files are ignored by Git.

---

## 13. Running Tests

**Backend**

```bash
cd server
pytest -v
pytest --cov=. --cov-report=term-missing
```

Tests live in `server/testing/` and run against a separate test configuration, never the development database.

**Frontend (planned)**

```bash
cd client
npm run lint
npm test
npm run build
```

Planned frontend test coverage: authentication, inventory, orders and payment components.

---

## 14. Security Practices

- Passwords hashed with bcrypt, with a maximum length enforced before hashing.
- JWT authentication with expiry, and automatic logout and redirect on expiry.
- Role checks on every protected endpoint, enforced server-side.
- Input validated with Marshmallow; unknown fields are rejected.
- Password recovery uses long random single-use tokens that expire and are stored only as hashes. The forgot-password response never reveals whether an email exists.
- CORS limited to configured origins.
- Secrets live in environment variables and `.env` is never committed.
- Rate limiting on login and password recovery endpoints (planned).
- Audit logging of sensitive actions.
- If a secret is ever committed by mistake, rotate it immediately.

---

## 15. Deployment

### Frontend: Vercel

1. Import the repository and set the root directory to `client/`.
2. Build command: `npm run build`. Output directory: `dist`.
3. Set `VITE_API_URL` to the deployed backend URL.

### Backend: Render

1. Create a **PostgreSQL** instance and a **Web Service** with root directory `server/`.
2. Build command:
   ```bash
   pip install -r requirements.txt
   ```
3. Pre-deploy / release command:
   ```bash
   flask --app wsgi db upgrade
   ```
4. Start command:
   ```bash
   gunicorn wsgi:app --workers 3 --bind 0.0.0.0:$PORT
   ```
5. Set the environment variables from [section 12](#12-environment-variables) in the Render dashboard. Do not upload a `.env` file.
6. Set `CORS_ORIGINS` to the Vercel URL.
7. Point the health check path at `/health/ready`.

> Render may supply a `postgres://` URL. The backend config rewrites it to `postgresql://` automatically.

---

## 16. CI/CD Pipelines

### Backend (GitHub Actions to Render)

1. Install dependencies.
2. Run code quality checks (for example `ruff` or `flake8`).
3. Run `pytest` against a PostgreSQL service container.
4. On success on `main`, trigger the Render deployment.

### Frontend (GitHub Actions to Vercel)

1. Install dependencies.
2. Run ESLint.
3. Run tests.
4. Verify the production build.
5. On success on `main`, deploy to Vercel.

### Containers (planned)

- Docker images for the frontend and backend.
- Kubernetes manifests for orchestrated deployment.

---

## 17. Roadmap

- [ ] **Email integration (SendGrid):** recovery codes, low-stock alerts, invoices and supplier orders.
- [ ] **Image uploads (Cloudinary):** upload and display product images.
- [ ] **Backend pagination:** replace unrestricted queries with paginated endpoints.
- [ ] **Server-side pagination on the frontend:** connect existing pagination controls to backend metadata.
- [ ] **Authentication redirects:** automatically clear expired JWTs and redirect users to login.
- [ ] **Standardized dates:** consistent human-readable dates across all modules.
- [ ] **Backend CI/CD:** automate Pytest, code quality checks and Render deployment.
- [ ] **Frontend CI/CD:** automate ESLint, tests, build verification and Vercel deployment.
- [ ] **Frontend tests:** authentication, inventory, orders and payment components.
- [ ] **Redis caching:** cache frequently accessed requests.
- [ ] **Rate limiting** and **security headers** for production hardening.
- [ ] **Docker and Kubernetes** deployment setup.

---

## 18. Contributing

1. Fork the repository and create a branch from `main`:
   ```bash
   git checkout -b feature/short-description
   ```
2. Make your changes and add tests.
3. Make sure tests and linters pass.
4. Commit with a clear message, for example `feat(inventory): add low-stock summary endpoint`.
5. Push the branch and open a pull request describing what changed and why.

**Guidelines**

- Never commit `.env` files, virtual environments or `node_modules/`.
- Schema changes go through migrations only. Do not edit tables by hand.
- Keep controllers thin and put reusable logic in `utils/`.

---

## 19. License

MIT License

---

## 20. Author

**James Osire**: Full stack Software engineer and engineering student.

- GitHub: `https://github.com/Aucire`
- LinkedIn: `https://linkedin.com/Aucire`
- Email: `jamesandaro0@gmail.com`