# Docker Mentoring 2025

A sample project for learning Docker concepts and best practices. This project demonstrates a FastAPI backend application.

## 📋 Project Description

This is a learning-focused project that showcases how to containerize and deploy a Python-based REST API. The backend is built with FastAPI and uses a simple in-memory data structure to store items. The project structure is designed to make it easy to understand Docker concepts while working with a real application, starting simple and growing in complexity throughout the course.

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 with TypeScript and Tailwind CSS
- **Backend**: FastAPI (Python 3.13+)
- **Database**: PostgreSQL 16
- **Containerization**: Docker with custom networking

## 📦 Prerequisites

Before running this project, make sure you have the following installed:

- [Docker](https://docs.docker.com/get-docker/) (recommended for running the application)

## 🚀 Running the Project

### Option 1: Docker Compose (Recommended - Easiest!)

The easiest way to build and run the full stack.

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd docker-mentoring-2025
   ```

2. **Configure Environment Variables**

   Copy the example environment files to create your local configuration:

   ```bash
   cp Database/env.example Database/.env
   cp Backend/env.example Backend/.env
   cp Frontend/env.example Frontend/.env
   ```

   Or manually create them with the following content:

   **Database** (`Database/.env`):
   ```env
   POSTGRES_USER=postgres
   POSTGRES_PASSWORD=postgres
   POSTGRES_DB=postgres
   APP_DB_USER=app_user
   APP_DB_PASSWORD=app_password
   APP_DB_NAME=mentoring_db
   ```

   **Backend** (`Backend/.env`):
   ```env
   DB_HOST=mentoring-db
   DB_PORT=5432
   DB_USER=app_user
   DB_PASSWORD=app_password
   DB_NAME=mentoring_db
   ```

   **Frontend** (`Frontend/.env`):
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:8000
   ```

3. **Build and Start all services**
   ```bash
   docker-compose up -d --build
   ```
   
   This will:
   - Build the Docker images for Database, Backend, and Frontend
   - Create the necessary networks and volumes
   - Start everything in the correct order

4. **Access the application**
   - 🌐 **Frontend**: http://localhost:3000 (Start here!)
   - 📚 **Backend API Docs**: http://localhost:8000/docs

5. **View logs**
   ```bash
   docker-compose logs -f
   ```

6. **Stop all services**
   ```bash
   docker-compose down
   ```

**Multi-environment setup (optional):**
- Development (with hot reload): `docker-compose -f docker-compose.yml -f docker-compose.dev.yml up -d`
- Production (optimized): `docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d`

### Option 2: VS Code Dev Container (Best for Development!)

For the ultimate development experience with hot reload and debugging:

1. **Open in VS Code**
   ```bash
   code .
   ```

2. **Reopen in Container**
   - Press `F1` or `Cmd+Shift+P`
   - Type: "Dev Containers: Reopen in Container"
   - Wait for the environment to build

3. **Start coding!**
   - Backend auto-reloads on changes
   - Full IntelliSense and debugging
   - All tools pre-installed

📚 **See [.devcontainer/README.md](.devcontainer/README.md) for dev container guide**

## 📚 API Endpoints

The API is versioned and follows RESTful conventions:

- **Base URL**: `http://localhost:8000/api/v1`
- **Items Endpoints**: `/api/v1/items/`

For complete API documentation, visit the Swagger UI at http://localhost:8000/docs after starting the application.

## 🏗️ Project Structure

```
docker-mentoring-2025/
├── Frontend/
│   ├── app/                    # Next.js app router
│   ├── components/             # React components
│   ├── lib/                    # API client
│   ├── types/                  # TypeScript types
│   ├── Dockerfile              # Frontend container definition
│   ├── .dockerignore           # Frontend Docker ignore file
│   ├── package.json            # Node dependencies
│   └── README.md               # Frontend documentation
├── Backend/
│   ├── app/
│   │   ├── api/v1/             # API endpoints
│   │   ├── core/               # Configuration and logging
│   │   ├── db/                 # Database schema
│   │   ├── models/             # Data models
│   │   ├── services/           # Business logic
│   │   └── main.py             # Application entry point
│   ├── Dockerfile              # Backend container definition
│   ├── .dockerignore           # Backend Docker ignore file
│   ├── pyproject.toml          # Python dependencies
│   └── README.md               # Backend documentation
├── Database/
│   ├── init/                   # Database initialization scripts
│   │   └── 01-init-db.sh       # Auto-create DB and user
│   ├── Dockerfile              # Database container definition
│   ├── .dockerignore           # Database Docker ignore file
│   └── README.md               # Database documentation
├── docker-compose.yml          # Base compose configuration
└── README.md                   # This file
```
